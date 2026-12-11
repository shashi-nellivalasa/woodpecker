import type { PageServerLoad } from './$types';
import { getPublishedPortfolio } from '$lib/server/services/public-catalog.service';

export const load: PageServerLoad = async ({ platform }) => {
	const projects = await getPublishedPortfolio(platform?.env?.DB, { limit: 48 });
	return { projects };
};
