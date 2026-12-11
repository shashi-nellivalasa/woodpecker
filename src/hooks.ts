import type { Reroute } from '@sveltejs/kit';
import { isAdminHostname } from '$lib/shared/constants/routing';

export const reroute: Reroute = ({ url }) => {
	if (!isAdminHostname(url.hostname)) {
		return url.pathname;
	}

	const path = url.pathname;
	if (path.startsWith('/api/') || path.startsWith('/assets/') || path.startsWith('/admin')) {
		return path;
	}

	if (path === '/') {
		return '/admin/dashboard';
	}

	return `/admin${path}`;
};
