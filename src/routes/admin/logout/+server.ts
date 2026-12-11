import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { clearSessionCookie, deleteSession } from '$lib/server/auth/session';
import { logAudit } from '$lib/server/audit/audit.service';
import { adminHref } from '$lib/shared/constants/routing';

export const POST: RequestHandler = async ({ platform, locals, cookies, getClientAddress }) => {
	const d1 = platform?.env?.DB;
	if (d1 && locals.sessionId) {
		await deleteSession(d1, locals.sessionId);
		await logAudit(d1, {
			userId: locals.user?.id ?? null,
			action: 'auth.logout',
			entityType: 'session',
			entityId: locals.sessionId,
			ipAddress: getClientAddress()
		});
	}
	clearSessionCookie(cookies);
	throw redirect(303, adminHref('/login', locals.isAdminSubdomain));
};
