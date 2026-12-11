import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getPublishedPortfolioBySlug } from '$lib/server/services/public-catalog.service';

export const load: PageServerLoad = async ({ params, platform }) => {
	const result = await getPublishedPortfolioBySlug(platform?.env?.DB, params.slug);
	if (!result) {
		throw error(404, 'Project not found');
	}
	return result;
};
