<script lang="ts">
	import { enhance } from '$app/forms';
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { calculateQuoteLine } from '$lib/shared/calculations/quotation';
	import type { DimensionUnit } from '$lib/shared/constants/catalog';
	import { formatPaise } from '$lib/shared/formatters/currency';
	import { Plus, Trash2 } from '@lucide/svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	interface DraftItem {
		serviceId: string;
		materialId: string;
		width: number;
		height: number;
		thicknessMm: number;
		unit: DimensionUnit;
		quantity: number;
		complexity: 'standard' | 'intricate' | 'heavy_3d';
		finishing: 'none' | 'sanding' | 'polish_ready';
		notes: string;
	}

	const COMPLEXITY_BPS = { standard: 10000, intricate: 12500, heavy_3d: 15000 } as const;
	const FINISHING_PAISE = { none: 0, sanding: 2500, polish_ready: 7500 } as const;

	const defaultServiceId = $derived(
		data.services.find((s) => s.id === data.preselectedService)?.id ?? data.services[0]?.id ?? ''
	);
	const defaultMaterialId = $derived(
		data.materials.find((m) => m.id === data.preselectedMaterial)?.id ?? data.materials[0]?.id ?? ''
	);

	let items = $state<DraftItem[]>([]);

	$effect(() => {
		if (items.length === 0 && defaultServiceId && defaultMaterialId) {
			items = [
				{
					serviceId: defaultServiceId,
					materialId: defaultMaterialId,
					width: 4,
					height: 7,
					thicknessMm: 18,
					unit: 'ft',
					quantity: 1,
					complexity: 'standard',
					finishing: 'none',
					notes: ''
				}
			];
		}
	});

	let submitting = $state(false);

	function addItem() {
		items = [
			...items,
			{
				serviceId: defaultServiceId,
				materialId: defaultMaterialId,
				width: 3,
				height: 6,
				thicknessMm: 18,
				unit: 'ft',
				quantity: 1,
				complexity: 'standard',
				finishing: 'none',
				notes: ''
			}
		];
	}

	function removeItem(idx: number) {
		if (items.length <= 1) return;
		items = items.filter((_, i) => i !== idx);
	}

	const computedLines = $derived(
		items.map((item) => {
			const service = data.services.find((s) => s.id === item.serviceId);
			const material = data.materials.find((m) => m.id === item.materialId);
			if (!service || !material) {
				return { areaSqFt: 0, lineTotalPaise: 0 };
			}
			return calculateQuoteLine({
				pricingMode: service.pricingMode,
				baseRatePaise: service.baseRatePaise,
				materialRatePerSqftPaise: material.defaultRatePerSqftPaise,
				width: item.width,
				height: item.height,
				thicknessMm: item.thicknessMm,
				unit: item.unit,
				quantity: item.quantity,
				complexityMultiplierBps: COMPLEXITY_BPS[item.complexity],
				finishingPaise: FINISHING_PAISE[item.finishing]
			});
		})
	);

	const estimatedTotalPaise = $derived(
		computedLines.reduce((sum, line) => sum + line.lineTotalPaise, 0)
	);
</script>

<SeoHead
	title="Quotation Calculator & Instant Estimate | Woodpecker"
	description="Calculate an instant CNC carving, jali cutting, or door carving estimate by material, dimensions, thickness, and finishing."
/>

<section class="bg-white px-4 py-12 sm:px-6">
	<div class="mx-auto max-w-5xl">
		<h1 class="text-3xl font-bold text-wood-primary sm:text-4xl">Quotation Calculator</h1>
		<p class="mt-2 text-sm text-wood-muted">
			Configure your dimensions, material, and finishing below to get an indicative estimate and
			submit an enquiry to our workshop.
		</p>

		{#if form?.success}
			<div class="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
				<h2 class="text-lg font-semibold text-emerald-900">Enquiry Submitted</h2>
				<p class="mt-1 text-sm text-emerald-800">
					Reference ID: <code class="font-mono font-semibold">{form.enquiryId}</code>
				</p>
				<p class="mt-2 text-sm text-emerald-800">
					Server-Verified Estimate: <strong>{formatPaise(form.estimatedTotalPaise ?? 0)}</strong>
				</p>
				<p class="mt-2 text-xs text-emerald-700">
					Our team will review your design requirements and contact you shortly.
				</p>
			</div>
		{/if}

		{#if form?.error}
			<div class="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
				{form.error}
			</div>
		{/if}

		<form
			method="POST"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
			class="mt-8 space-y-8"
		>
			<input type="hidden" name="itemsJson" value={JSON.stringify(items)} />

			<div class="space-y-4">
				<div class="flex items-center justify-between">
					<h2 class="text-lg font-semibold text-wood-primary">Project Items</h2>
					<button
						type="button"
						onclick={addItem}
						class="inline-flex items-center gap-1.5 rounded-md border border-wood-primary/20 px-3 py-1.5 text-xs font-semibold text-wood-primary hover:bg-wood-bg"
					>
						<Plus class="h-4 w-4" />
						Add Item
					</button>
				</div>

				{#each items as item, idx}
					<div class="rounded-xl border border-wood-primary/10 bg-wood-bg p-5">
						<div class="mb-4 flex items-center justify-between">
							<span class="text-xs font-bold uppercase tracking-wider text-wood-primary">
								Item #{idx + 1}
							</span>
							{#if items.length > 1}
								<button
									type="button"
									onclick={() => removeItem(idx)}
									class="inline-flex items-center gap-1 text-xs text-red-700 hover:underline"
								>
									<Trash2 class="h-3.5 w-3.5" />
									Remove
								</button>
							{/if}
						</div>

						<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<label class="block text-xs font-medium text-wood-ink">
								Service
								<select
									bind:value={item.serviceId}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								>
									{#each data.services as srv}
										<option value={srv.id}>{srv.name}</option>
									{/each}
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Material
								<select
									bind:value={item.materialId}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								>
									{#each data.materials as mat}
										<option value={mat.id}>{mat.name}</option>
									{/each}
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Width
								<input
									type="number"
									step="0.01"
									min="0.1"
									bind:value={item.width}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Height
								<input
									type="number"
									step="0.01"
									min="0.1"
									bind:value={item.height}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Unit
								<select
									bind:value={item.unit}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								>
									<option value="ft">Feet (ft)</option>
									<option value="in">Inches (in)</option>
									<option value="mm">Millimetres (mm)</option>
									<option value="cm">Centimetres (cm)</option>
									<option value="m">Metres (m)</option>
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Thickness (mm)
								<input
									type="number"
									min="0"
									step="1"
									bind:value={item.thicknessMm}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Quantity
								<input
									type="number"
									min="1"
									step="1"
									bind:value={item.quantity}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-ink">
								Complexity
								<select
									bind:value={item.complexity}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								>
									<option value="standard">Standard (1.0x)</option>
									<option value="intricate">Intricate (1.25x)</option>
									<option value="heavy_3d">Heavy 3D Relief (1.5x)</option>
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-ink sm:col-span-2">
								Finishing
								<select
									bind:value={item.finishing}
									class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
								>
									<option value="none">Raw CNC Cut (No extra finishing)</option>
									<option value="sanding">Fine Sanding (+₹25/unit)</option>
									<option value="polish_ready">Polish-Ready Prep (+₹75/unit)</option>
								</select>
							</label>

							<div class="flex items-end justify-between rounded-md bg-white px-4 py-2 ring-1 ring-wood-primary/10 sm:col-span-2">
								<span class="text-xs text-wood-muted">
									Area: {computedLines[idx]?.areaSqFt ?? 0} sq.ft
								</span>
								<span class="text-sm font-bold text-wood-primary">
									{formatPaise(computedLines[idx]?.lineTotalPaise ?? 0)}
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>

			<div class="rounded-xl border border-wood-primary/10 bg-wood-bg p-6">
				<div class="flex flex-wrap items-center justify-between gap-4 border-b border-wood-primary/10 pb-4">
					<div>
						<p class="text-xs uppercase tracking-wider text-wood-muted">Indicative Estimate</p>
						<p class="text-2xl font-bold text-wood-primary">{formatPaise(estimatedTotalPaise)}</p>
					</div>
					<p class="text-xs text-wood-muted">Non-GST estimate. Final quote confirmed after design review.</p>
				</div>

				<h2 class="mt-6 text-lg font-semibold text-wood-primary">Your Contact Details</h2>
				<div class="mt-4 grid gap-4 sm:grid-cols-2">
					<label class="block text-xs font-medium text-wood-ink">
						Full Name *
						<input
							name="name"
							type="text"
							required
							placeholder="Your name"
							class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-ink">
						Phone / WhatsApp *
						<input
							name="phone"
							type="tel"
							required
							placeholder="+91 98..."
							class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-ink">
						Email (optional)
						<input
							name="email"
							type="email"
							placeholder="you@example.com"
							class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-ink">
						Project Notes (optional)
						<input
							name="notes"
							type="text"
							placeholder="Delivery timeline, pattern preference..."
							class="mt-1 w-full rounded-md border border-wood-primary/20 bg-white px-3 py-2 text-sm"
						/>
					</label>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="mt-6 rounded-md bg-wood-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
				>
					{submitting ? 'Submitting...' : 'Submit Quote Request'}
				</button>
			</div>
		</form>
	</div>
</section>
