import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, platform }) => {
	const rawKey = decodeURIComponent(params.key || '');
	// Only allow public portfolio keys; never expose private invoices/receipts
	if (!rawKey.startsWith('portfolio/') || rawKey.includes('..')) {
		throw error(404, 'Not found');
	}

	const bucket = platform?.env?.BUCKET;
	if (!bucket) {
		throw error(503, 'Media storage unavailable');
	}

	const object = await bucket.get(rawKey);
	if (!object) {
		throw error(404, 'Not found');
	}

	const headers = new Headers();
	if (object.httpMetadata?.contentType) {
		headers.set('Content-Type', object.httpMetadata.contentType);
	}
	headers.set('etag', object.httpEtag);
	headers.set('Cache-Control', 'public, max-age=31536000, immutable');

	return new Response(object.body as unknown as BodyInit, { headers });
};
