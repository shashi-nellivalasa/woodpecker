import type { PageServerLoad } from './$types';
import { getPublishedPortfolio } from '$lib/server/services/public-catalog.service';

export const load: PageServerLoad = async ({ platform }) => {
	const featuredPortfolio = await getPublishedPortfolio(platform?.env?.DB, {
		featuredOnly: true,
		limit: 6
	});
	return { featuredPortfolio };
};
