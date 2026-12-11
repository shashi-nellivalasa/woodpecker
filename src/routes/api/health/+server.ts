import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ platform }) => {
	const environment = platform?.env?.ENVIRONMENT ?? 'unknown';
	let database = 'unavailable';

	if (platform?.env?.DB) {
		try {
			await platform.env.DB.prepare('SELECT 1').first();
			database = 'ok';
		} catch {
			database = 'error';
		}
	}

	const r2 = platform?.env?.BUCKET ? 'bound' : 'unavailable';

	return json({
		status: 'ok',
		service: 'woodpecker-platform',
		environment,
		database,
		r2,
		timestamp: new Date().toISOString()
	});
};
