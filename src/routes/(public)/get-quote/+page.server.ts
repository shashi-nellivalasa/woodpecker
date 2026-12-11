import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { getPublicCatalog } from '$lib/server/services/public-catalog.service';
import { createQuoteEnquiry } from '$lib/server/services/enquiry.service';
import { quoteRequestSchema } from '$lib/server/validation/public';

export const load: PageServerLoad = async ({ platform, url }) => {
	const catalog = await getPublicCatalog(platform?.env?.DB);
	return {
		services: catalog.services,
		materials: catalog.materials,
		preselectedService: url.searchParams.get('service') ?? '',
		preselectedMaterial: url.searchParams.get('material') ?? ''
	};
};

export const actions: Actions = {
	default: async ({ request, platform }) => {
		const d1 = platform?.env?.DB;
		if (!d1) {
			return fail(503, { error: 'Database is currently unavailable. Please call us directly.' });
		}

		const formData = await request.formData();
		let parsedItems: unknown = [];
		try {
			parsedItems = JSON.parse(String(formData.get('itemsJson') ?? '[]'));
		} catch {
			return fail(400, { error: 'Invalid quote items payload.' });
		}

		const parsed = quoteRequestSchema.safeParse({
			name: String(formData.get('name') ?? ''),
			phone: String(formData.get('phone') ?? ''),
			email: String(formData.get('email') ?? ''),
			notes: String(formData.get('notes') ?? ''),
			items: parsedItems
		});

		if (!parsed.success) {
			const firstIssue = parsed.error.issues[0];
			return fail(400, { error: firstIssue?.message ?? 'Please check your input.' });
		}

		try {
			const result = await createQuoteEnquiry(d1, parsed.data);
			return {
				success: true,
				enquiryId: result.enquiryId,
				estimatedTotalPaise: result.estimatedTotalPaise,
				items: result.items
			};
		} catch (err) {
			const message = err instanceof Error ? err.message : 'Unable to submit quotation request.';
			return fail(400, { error: message });
		}
	}
};
