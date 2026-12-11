export type DimensionUnit = 'ft' | 'in' | 'mm' | 'cm' | 'm';
export type PricingMode = 'per_sqft' | 'per_sqm' | 'per_piece' | 'fixed' | 'custom';

export interface PublicServiceInfo {
	id: string;
	slug: string;
	name: string;
	shortDescription: string;
	pricingMode: PricingMode;
	baseRatePaise: number;
	highlights: string[];
}

export interface PublicMaterialInfo {
	id: string;
	name: string;
	sku: string;
	unit: string;
	defaultRatePerSqftPaise: number;
	description: string;
	applications: string[];
}

export const WOODPECKER_SERVICES: PublicServiceInfo[] = [
	{
		id: 'srv-cnc-carving',
		slug: 'cnc-carving',
		name: 'CNC Carving',
		shortDescription:
			'Custom 2D and 3D CNC wood carving for pooja units, wall panels, headboards, and architectural accents.',
		pricingMode: 'per_sqft',
		baseRatePaise: 15000,
		highlights: [
			'2D & 3D relief carving',
			'Teak, MDF, WPC, and Plywood',
			'Smooth finish ready for polish or paint'
		]
	},
	{
		id: 'srv-jali-cutting',
		slug: 'jali-cutting',
		name: 'Jali Cutting',
		shortDescription:
			'Precision CNC jali cutting on MDF, WPC, Acrylic, ACP, and Plywood for partitions, ceilings, and facades.',
		pricingMode: 'per_sqft',
		baseRatePaise: 12000,
		highlights: [
			'Clean burr-free edges',
			'Custom geometric & traditional patterns',
			'Interior & exterior WPC/ACP options'
		]
	},
	{
		id: 'srv-door-carving',
		slug: 'door-carving',
		name: 'Door Carving',
		shortDescription:
			'Personalized main door and interior door carving crafted to match your home’s architectural style.',
		pricingMode: 'per_piece',
		baseRatePaise: 250000,
		highlights: [
			'Teak & flush door carving',
			'Custom dimensions & depth',
			'Traditional, floral & modern motifs'
		]
	}
];

export const WOODPECKER_MATERIALS: PublicMaterialInfo[] = [
	{
		id: 'mat-teak',
		name: 'Teak Wood',
		sku: 'MAT-TEAK',
		unit: 'sqft',
		defaultRatePerSqftPaise: 45000,
		description: 'Natural hardwood ideal for main doors, pooja mandirs, and heirloom 3D carvings.',
		applications: ['Main doors', 'Pooja panels', 'Deep 3D relief carving']
	},
	{
		id: 'mat-mdf',
		name: 'MDF',
		sku: 'MAT-MDF',
		unit: 'sheet',
		defaultRatePerSqftPaise: 12000,
		description: 'Smooth engineered board suited for crisp interior jali work and painted decorative panels.',
		applications: ['Interior jali partitions', 'False ceiling panels', 'Wall decor']
	},
	{
		id: 'mat-wpc',
		name: 'WPC',
		sku: 'MAT-WPC',
		unit: 'sheet',
		defaultRatePerSqftPaise: 16000,
		description: 'Moisture- and termite-resistant wood-polymer composite for bathrooms, balconies, and exteriors.',
		applications: ['Balcony screens', 'Exterior cladding', 'Damp-area partitions']
	},
	{
		id: 'mat-acrylic',
		name: 'Acrylic',
		sku: 'MAT-ACRYLIC',
		unit: 'sheet',
		defaultRatePerSqftPaise: 18000,
		description: 'Glossy or frosted polymer sheets for backlit signage, modern partitions, and accents.',
		applications: ['Backlit panels', 'Signage', 'Modern interior accents']
	},
	{
		id: 'mat-acp',
		name: 'ACP',
		sku: 'MAT-ACP',
		unit: 'sheet',
		defaultRatePerSqftPaise: 15000,
		description: 'Aluminium composite panels for durable exterior facades, elevation jalis, and commercial signage.',
		applications: ['Building elevations', 'Shopfronts', 'Exterior louvers']
	},
	{
		id: 'mat-plywood',
		name: 'Plywood',
		sku: 'MAT-PLYWOOD',
		unit: 'sheet',
		defaultRatePerSqftPaise: 14000,
		description: 'Structural multi-ply sheets for furniture fronts, wardrobe shutters, and heavy-duty panels.',
		applications: ['Wardrobe shutters', 'Furniture panels', 'Structural partitions']
	}
];

export const BUSINESS_CONTACT = {
	name: 'Woodpecker CNC & Interior Works',
	email: 'woodpecker1622@gmail.com',
	phone: '+91 9959412361',
	phoneHref: 'tel:+919959412361',
	location: 'Nagole, Hyderabad',
	mapsUrl: 'https://maps.app.goo.gl/eMhAHUX2TJFMyLby8',
	ratingText: '4.9/5 (22+ Reviews on Google Maps)'
} as const;
