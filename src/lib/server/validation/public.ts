import { z } from 'zod';

export const dimensionUnitSchema = z.enum(['ft', 'in', 'mm', 'cm', 'm']);

export const quoteItemInputSchema = z.object({
	serviceId: z.string().min(1, 'Please select a service'),
	materialId: z.string().min(1, 'Please select a material'),
	width: z.coerce.number().positive('Width must be greater than 0').max(10000),
	height: z.coerce.number().positive('Height must be greater than 0').max(10000),
	thicknessMm: z.coerce.number().min(0).max(500).default(18),
	unit: dimensionUnitSchema.default('ft'),
	quantity: z.coerce.number().int().min(1).max(1000).default(1),
	complexity: z.enum(['standard', 'intricate', 'heavy_3d']).default('standard'),
	finishing: z.enum(['none', 'sanding', 'polish_ready']).default('none'),
	notes: z.string().max(500).optional().default('')
});

export const quoteRequestSchema = z.object({
	name: z.string().trim().min(2, 'Please enter your name').max(120),
	phone: z
		.string()
		.trim()
		.min(8, 'Please enter a valid phone number')
		.max(20),
	email: z
		.string()
		.trim()
		.email('Please enter a valid email address')
		.optional()
		.or(z.literal('')),
	notes: z.string().trim().max(1000).optional().default(''),
	items: z.array(quoteItemInputSchema).min(1, 'Add at least one item to your quote').max(20)
});

export const contactRequestSchema = z.object({
	name: z.string().trim().min(2, 'Please enter your name').max(120),
	phone: z
		.string()
		.trim()
		.min(8, 'Please enter a valid phone number')
		.max(20),
	email: z
		.string()
		.trim()
		.email('Please enter a valid email address')
		.optional()
		.or(z.literal('')),
	subject: z.string().trim().max(150).optional().default('General Enquiry'),
	message: z.string().trim().min(5, 'Please enter a brief message').max(2000)
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
