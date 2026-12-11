export function isAdminHostname(hostname: string): boolean {
	const host = hostname.toLowerCase().split(':')[0];
	return (
		host === 'admin.woodpeckerhyd.in' ||
		host === 'admin.staging.woodpeckerhyd.in' ||
		host === 'admin.localhost' ||
		host.startsWith('admin.')
	);
}

export function isLocalHostname(hostname: string): boolean {
	const host = hostname.toLowerCase().split(':')[0];
	return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.localhost');
}

/**
 * Generates an admin link path:
 * - On admin.woodpeckerhyd.in -> "/dashboard", "/customers", etc.
 * - On localhost/path-based access -> "/admin/dashboard", "/admin/customers", etc.
 */
export function adminHref(path: string, isAdminSubdomain: boolean): string {
	const normalized = path.startsWith('/') ? path : `/${path}`;
	if (isAdminSubdomain) {
		return normalized === '/admin' ? '/' : normalized.replace(/^\/admin(?=\/|$)/, '') || '/';
	}
	return normalized.startsWith('/admin') ? normalized : `/admin${normalized}`;
}
