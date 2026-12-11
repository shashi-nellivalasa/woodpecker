import { fail, redirect } from '@sveltejs/kit';
import { eq, sql } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';
import { getDb, schema } from '$lib/server/db';
import { hashPassword, verifyPassword } from '$lib/server/auth/password';
import { createSession, setSessionCookie } from '$lib/server/auth/session';
import { isLoginRateLimited } from '$lib/server/auth/rate-limit';
import { logAudit } from '$lib/server/audit/audit.service';
import { adminHref, isLocalHostname } from '$lib/shared/constants/routing';

const loginSchema = z.object({
	email: z.string().trim().email('Valid email required'),
	password: z.string().min(1, 'Password is required')
});

const bootstrapSchema = z.object({
	name: z.string().trim().min(2, 'Name is required').max(100),
	email: z.string().trim().email('Valid email required'),
	password: z.string().min(8, 'Password must be at least 8 characters').max(128)
});

export const load: PageServerLoad = async ({ platform, locals }) => {
	const d1 = platform?.env?.DB;
	let needsBootstrap = false;
	if (d1) {
		const db = getDb(d1);
		const row = await db.select({ count: sql<number>`count(*)` }).from(schema.users).get();
		needsBootstrap = (row?.count ?? 0) === 0;
	}
	return {
		needsBootstrap,
		isAdminSubdomain: locals.isAdminSubdomain
	};
};

export const actions: Actions = {
	login: async ({ request, platform, cookies, getClientAddress, url, locals }) => {
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable.' });

		const ip = getClientAddress();
		if (await isLoginRateLimited(d1, ip)) {
			return fail(429, { error: 'Too many failed login attempts. Try again in 15 minutes.' });
		}

		const fd = await request.formData();
		const parsed = loginSchema.safeParse({
			email: String(fd.get('email') ?? ''),
			password: String(fd.get('password') ?? '')
		});
		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid credentials.' });
		}

		const db = getDb(d1);
		const emailLower = parsed.data.email.toLowerCase();
		const user = await db
			.select()
			.from(schema.users)
			.where(eq(schema.users.email, emailLower))
			.get();

		const valid = user ? await verifyPassword(parsed.data.password, user.passwordHash) : false;
		if (!user || !valid || !user.isActive) {
			await logAudit(d1, {
				userId: user?.id ?? null,
				action: 'auth.login_failed',
				entityType: 'user',
				entityId: user?.id ?? emailLower,
				ipAddress: ip
			});
			return fail(401, { error: 'Invalid email or password.' });
		}

		const session = await createSession(d1, user.id, {
			ipAddress: ip,
			userAgent: request.headers.get('user-agent'),
			secret: platform?.env?.SESSION_SECRET ?? ''
		});

		setSessionCookie(cookies, session.token, !isLocalHostname(url.hostname));
		await logAudit(d1, {
			userId: user.id,
			action: 'auth.login_success',
			entityType: 'session',
			entityId: session.sessionId,
			ipAddress: ip
		});

		throw redirect(303, adminHref('/dashboard', locals.isAdminSubdomain));
	},

	setupOwner: async ({ request, platform, cookies, getClientAddress, url, locals }) => {
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable.' });

		const db = getDb(d1);
		const existingCount = await db.select({ count: sql<number>`count(*)` }).from(schema.users).get();
		if ((existingCount?.count ?? 0) > 0) {
			return fail(403, { error: 'Owner account already exists.' });
		}

		const fd = await request.formData();
		const parsed = bootstrapSchema.safeParse({
			name: String(fd.get('name') ?? ''),
			email: String(fd.get('email') ?? ''),
			password: String(fd.get('password') ?? '')
		});
		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid input.' });
		}

		const userId = crypto.randomUUID();
		const emailLower = parsed.data.email.toLowerCase();
		const passwordHash = await hashPassword(parsed.data.password);

		await db.insert(schema.users).values({
			id: userId,
			name: parsed.data.name,
			email: emailLower,
			passwordHash,
			isActive: true
		});

		// Ensure Owner role exists and assign it
		await db
			.insert(schema.roles)
			.values({ id: 'role-owner', name: 'Owner', description: 'Full system access' })
			.onConflictDoNothing();

		await db.insert(schema.userRoles).values({ userId, roleId: 'role-owner' });

		const ip = getClientAddress();
		const session = await createSession(d1, userId, {
			ipAddress: ip,
			userAgent: request.headers.get('user-agent'),
			secret: platform?.env?.SESSION_SECRET ?? ''
		});
		setSessionCookie(cookies, session.token, !isLocalHostname(url.hostname));

		await logAudit(d1, {
			userId,
			action: 'auth.owner_bootstrap',
			entityType: 'user',
			entityId: userId,
			ipAddress: ip
		});

		throw redirect(303, adminHref('/dashboard', locals.isAdminSubdomain));
	}
};
