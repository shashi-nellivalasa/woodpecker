import type { RequestHandler } from './$types';
import { getPublishedPortfolio } from '$lib/server/services/public-catalog.service';

const STATIC_ROUTES = [
	'/',
	'/services',
	'/services/cnc-carving',
	'/services/jali-cutting',
	'/services/door-carving',
	'/materials',
	'/portfolio',
	'/get-quote',
	'/contact',
	'/privacy-policy',
	'/terms'
];

export const GET: RequestHandler = async ({ platform }) => {
	const base = (platform?.env?.PUBLIC_SITE_URL || 'https://woodpeckerhyd.in').replace(/\/$/, '');
	const portfolio = await getPublishedPortfolio(platform?.env?.DB, { limit: 100 });

	const urls = [
		...STATIC_ROUTES.map((path) => `${base}${path}`),
		...portfolio.map((p) => `${base}/portfolio/${p.slug}`)
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
