import { error, json, redirect, type Handle } from '@sveltejs/kit';
import {
	adminHref,
	isAdminHostname,
	isLocalHostname
} from '$lib/shared/constants/routing';
import {
	clearSessionCookie,
	getSessionUser,
	SESSION_COOKIE_NAME
} from '$lib/server/auth/session';

export const handle: Handle = async ({ event, resolve }) => {
	const { url, platform, cookies } = event;
	const isAdminSubdomain = isAdminHostname(url.hostname);
	const isLocal = isLocalHostname(url.hostname);

	// On public production/staging domain, hide /admin and /api/admin completely
	if (!isAdminSubdomain && !isLocal && (url.pathname.startsWith('/admin') || url.pathname.startsWith('/api/admin'))) {
		throw error(404, 'Not found');
	}

	event.locals.user = null;
	event.locals.sessionId = null;
	event.locals.isAdminSubdomain = isAdminSubdomain;

	const token = cookies.get(SESSION_COOKIE_NAME);
	const d1 = platform?.env?.DB;
	if (token && d1) {
		const sessionData = await getSessionUser(d1, token, platform?.env?.SESSION_SECRET ?? '');
		if (sessionData) {
			event.locals.user = sessionData.user;
			event.locals.sessionId = sessionData.sessionId;
		} else {
			clearSessionCookie(cookies);
		}
	}

	const isAdminRoute = url.pathname.startsWith('/admin');
	const isAdminApi = url.pathname.startsWith('/api/admin');
	const isLoginRoute = url.pathname === '/admin/login';

	if (isAdminApi && !event.locals.user) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	if (isAdminRoute && !isLoginRoute && !event.locals.user) {
		throw redirect(303, adminHref('/login', isAdminSubdomain));
	}

	if (isLoginRoute && event.locals.user) {
		throw redirect(303, adminHref('/dashboard', isAdminSubdomain));
	}

	const response = await resolve(event);
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return response;
};
