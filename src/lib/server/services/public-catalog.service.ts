import type { D1Database } from '@cloudflare/workers-types';
import { and, desc, eq } from 'drizzle-orm';
import { getDb, schema } from '$lib/server/db';
import {
	WOODPECKER_MATERIALS,
	WOODPECKER_SERVICES,
	type PricingMode
} from '$lib/shared/constants/catalog';

export interface CatalogServiceRow {
	id: string;
	slug: string;
	name: string;
	description: string | null;
	pricingMode: PricingMode;
	baseRatePaise: number;
}

export interface CatalogMaterialRow {
	id: string;
	name: string;
	sku: string;
	unit: string;
	defaultRatePerSqftPaise: number;
}

export interface PublicPortfolioCard {
	id: string;
	title: string;
	slug: string;
	description: string | null;
	isFeatured: boolean;
	coverR2Key: string | null;
}

export async function getPublicCatalog(d1?: D1Database): Promise<{
	services: CatalogServiceRow[];
	materials: CatalogMaterialRow[];
}> {
	if (!d1) {
		return {
			services: WOODPECKER_SERVICES.map((s) => ({
				id: s.id,
				slug: s.slug,
				name: s.name,
				description: s.shortDescription,
				pricingMode: s.pricingMode,
				baseRatePaise: s.baseRatePaise
			})),
			materials: WOODPECKER_MATERIALS.map((m) => ({
				id: m.id,
				name: m.name,
				sku: m.sku,
				unit: m.unit,
				defaultRatePerSqftPaise: m.defaultRatePerSqftPaise
			}))
		};
	}

	const db = getDb(d1);
	const [serviceRows, materialRows] = await Promise.all([
		db.select().from(schema.services).where(eq(schema.services.isActive, true)),
		db.select().from(schema.materials).where(eq(schema.materials.isActive, true))
	]);

	return {
		services:
			serviceRows.length > 0
				? serviceRows.map((s) => ({
						id: s.id,
						slug: s.slug,
						name: s.name,
						description: s.description,
						pricingMode: (s.pricingMode as PricingMode) || 'per_sqft',
						baseRatePaise: s.baseRatePaise
					}))
				: WOODPECKER_SERVICES.map((s) => ({
						id: s.id,
						slug: s.slug,
						name: s.name,
						description: s.shortDescription,
						pricingMode: s.pricingMode,
						baseRatePaise: s.baseRatePaise
					})),
		materials:
			materialRows.length > 0
				? materialRows.map((m) => ({
						id: m.id,
						name: m.name,
						sku: m.sku,
						unit: m.unit,
						defaultRatePerSqftPaise: m.defaultRatePerSqftPaise
					}))
				: WOODPECKER_MATERIALS.map((m) => ({
						id: m.id,
						name: m.name,
						sku: m.sku,
						unit: m.unit,
						defaultRatePerSqftPaise: m.defaultRatePerSqftPaise
					}))
	};
}

export async function getPublishedPortfolio(
	d1?: D1Database,
	options?: { featuredOnly?: boolean; limit?: number }
): Promise<PublicPortfolioCard[]> {
	if (!d1) return [];
	const db = getDb(d1);

	const conditions = [eq(schema.portfolioProjects.isPublished, true)];
	if (options?.featuredOnly) {
		conditions.push(eq(schema.portfolioProjects.isFeatured, true));
	}

	const rows = await db
		.select()
		.from(schema.portfolioProjects)
		.where(and(...conditions))
		.orderBy(desc(schema.portfolioProjects.createdAt))
		.limit(options?.limit ?? 24);

	if (rows.length === 0) return [];

	const images = await db.select().from(schema.portfolioImages);
	const coverByProject = new Map<string, string>();
	for (const img of images) {
		if (!coverByProject.has(img.portfolioProjectId)) {
			coverByProject.set(img.portfolioProjectId, img.r2Key);
		}
	}

	return rows.map((p) => ({
		id: p.id,
		title: p.title,
		slug: p.slug,
		description: p.description,
		isFeatured: p.isFeatured,
		coverR2Key: coverByProject.get(p.id) ?? null
	}));
}

export async function getPublishedPortfolioBySlug(d1: D1Database | undefined, slug: string) {
	if (!d1) return null;
	const db = getDb(d1);
	const project = await db
		.select()
		.from(schema.portfolioProjects)
		.where(and(eq(schema.portfolioProjects.slug, slug), eq(schema.portfolioProjects.isPublished, true)))
		.get();

	if (!project) return null;

	const images = await db
		.select()
		.from(schema.portfolioImages)
		.where(eq(schema.portfolioImages.portfolioProjectId, project.id));

	return { project, images };
}
