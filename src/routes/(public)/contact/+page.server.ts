import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { createContactEnquiry } from '$lib/server/services/enquiry.service';
import { contactRequestSchema } from '$lib/server/validation/public';

export const actions: Actions = {
	default: async ({ request, platform }) => {
		const d1 = platform?.env?.DB;
		if (!d1) {
			return fail(503, { error: 'Database is currently unavailable. Please call us directly.' });
		}

		const formData = await request.formData();
		const parsed = contactRequestSchema.safeParse({
			name: String(formData.get('name') ?? ''),
			phone: String(formData.get('phone') ?? ''),
			email: String(formData.get('email') ?? ''),
			subject: String(formData.get('subject') ?? 'General Enquiry'),
			message: String(formData.get('message') ?? '')
		});

		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid input.' });
		}

		const result = await createContactEnquiry(d1, parsed.data);
		return { success: true, enquiryId: result.enquiryId };
	}
};
