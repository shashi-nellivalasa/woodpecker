import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ platform }) => {
	const base = (platform?.env?.PUBLIC_SITE_URL || 'https://woodpeckerhyd.in').replace(/\/$/, '');
	const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin

Sitemap: ${base}/sitemap.xml
`;
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=86400'
		}
	});
};
