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

<section class="bg-wood-card px-4 py-12 sm:px-6">
	<div class="mx-auto max-w-5xl">
		<h1 class="text-3xl font-medium text-wood-primary sm:text-4xl">Quotation calculator</h1>
		<p class="mt-2 text-sm text-wood-secondary">
			Configure your dimensions, material, and finishing below to get an indicative estimate and
			submit an enquiry to our workshop.
		</p>

		{#if form?.success}
			<div class="mt-8 rounded-xl border border-emerald-600/20 bg-emerald-50 p-6">
				<h2 class="text-base font-medium text-emerald-900">Enquiry submitted</h2>
				<p class="mt-1 text-sm text-emerald-800">
					Reference: <code class="font-mono font-medium">{form.enquiryId}</code>
				</p>
				<p class="mt-2 text-sm text-emerald-800 tabular-nums">
					Server-verified estimate:
					<strong>{formatPaise(form.estimatedTotalPaise ?? 0)}</strong>
				</p>
			</div>
		{/if}

		{#if form?.error}
			<div class="mt-6 rounded-lg border border-red-600/20 bg-red-50 p-4 text-sm text-red-800">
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
					<h2 class="text-base font-medium text-wood-primary">Project items</h2>
					<button
						type="button"
						onclick={addItem}
						class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-wood-ink/12 bg-wood-bg px-3 text-xs font-medium text-wood-ink hover:bg-wood-raised"
					>
						<Plus class="h-4 w-4" strokeWidth={1.5} />
						Add item
					</button>
				</div>

				{#each items as item, idx}
					<div class="rounded-xl border border-wood-ink/8 bg-wood-bg p-5">
						<div class="mb-4 flex items-center justify-between">
							<span class="font-mono text-xs text-wood-muted tabular-nums">
								Item {idx + 1}
							</span>
							{#if items.length > 1}
								<button
									type="button"
									onclick={() => removeItem(idx)}
									class="inline-flex items-center gap-1 text-xs text-red-700 hover:underline"
								>
									<Trash2 class="h-3.5 w-3.5" strokeWidth={1.5} />
									Remove
								</button>
							{/if}
						</div>

						<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<label class="block text-xs font-medium text-wood-secondary">
								Service
								<select
									bind:value={item.serviceId}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
								>
									{#each data.services as srv}
										<option value={srv.id}>{srv.name}</option>
									{/each}
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Material
								<select
									bind:value={item.materialId}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
								>
									{#each data.materials as mat}
										<option value={mat.id}>{mat.name}</option>
									{/each}
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Width
								<input
									type="number"
									step="0.01"
									min="0.1"
									bind:value={item.width}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Height
								<input
									type="number"
									step="0.01"
									min="0.1"
									bind:value={item.height}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Unit
								<select
									bind:value={item.unit}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
								>
									<option value="ft">Feet (ft)</option>
									<option value="in">Inches (in)</option>
									<option value="mm">Millimetres (mm)</option>
									<option value="cm">Centimetres (cm)</option>
									<option value="m">Metres (m)</option>
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Thickness (mm)
								<input
									type="number"
									min="0"
									step="1"
									bind:value={item.thicknessMm}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Quantity
								<input
									type="number"
									min="1"
									step="1"
									bind:value={item.quantity}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
								/>
							</label>

							<label class="block text-xs font-medium text-wood-secondary">
								Complexity
								<select
									bind:value={item.complexity}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
								>
									<option value="standard">Standard (1.0x)</option>
									<option value="intricate">Intricate (1.25x)</option>
									<option value="heavy_3d">Heavy 3D relief (1.5x)</option>
								</select>
							</label>

							<label class="block text-xs font-medium text-wood-secondary sm:col-span-2">
								Finishing
								<select
									bind:value={item.finishing}
									class="mt-1 h-9 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
								>
									<option value="none">Raw CNC cut</option>
									<option value="sanding">Fine sanding (+₹25/unit)</option>
									<option value="polish_ready">Polish-ready prep (+₹75/unit)</option>
								</select>
							</label>

							<div class="flex h-9 items-center justify-between self-end rounded-lg border border-wood-ink/10 bg-wood-card px-3 sm:col-span-2">
								<span class="font-mono text-xs text-wood-muted tabular-nums">
									{computedLines[idx]?.areaSqFt ?? 0} sq.ft
								</span>
								<span class="text-sm font-medium text-wood-primary tabular-nums">
									{formatPaise(computedLines[idx]?.lineTotalPaise ?? 0)}
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>

			<div class="rounded-xl border border-wood-ink/8 bg-wood-bg p-6">
				<div class="flex flex-wrap items-baseline justify-between gap-4 border-b border-wood-ink/8 pb-4">
					<div>
						<p class="text-xs text-wood-muted">Indicative estimate</p>
						<p class="mt-0.5 text-2xl font-medium text-wood-primary tabular-nums">
							{formatPaise(estimatedTotalPaise)}
						</p>
					</div>
					<p class="text-xs text-wood-muted">Non-GST estimate. Final quote confirmed after design review.</p>
				</div>

				<h2 class="mt-6 text-base font-medium text-wood-primary">Your contact details</h2>
				<div class="mt-4 grid gap-4 sm:grid-cols-2">
					<label class="block text-xs font-medium text-wood-secondary">
						Full name
						<input
							name="name"
							type="text"
							required
							placeholder="Name"
							class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-secondary">
						Phone or WhatsApp
						<input
							name="phone"
							type="tel"
							required
							placeholder="+91 98765 43210"
							class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-secondary">
						Email (optional)
						<input
							name="email"
							type="email"
							placeholder="Email"
							class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
						/>
					</label>

					<label class="block text-xs font-medium text-wood-secondary">
						Project notes (optional)
						<input
							name="notes"
							type="text"
							placeholder="Timeline or pattern preference"
							class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
						/>
					</label>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="mt-6 inline-flex h-11 items-center rounded-lg bg-wood-primary px-6 text-sm font-medium text-wood-card hover:opacity-90 disabled:opacity-60"
				>
					{submitting ? 'Submitting' : 'Submit quote request'}
				</button>
			</div>
		</form>
	</div>
</section>
