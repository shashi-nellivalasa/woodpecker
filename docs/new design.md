# Woodpecker Public Website — Workshop Blueprint / Precision Drafting Prompt

Redesign the Woodpecker public website (starting from `src/app.css`, `src/lib/components/public/PublicHeader.svelte`, and `src/routes/(public)/+page.svelte`) in the "Workshop Blueprint / Precision Drafting" style:

1. Palette & Surface:
   - Warm drafting-paper off-white (`#f6f4ef`) page background with crisp 1px architectural hairline grid rules (`#1f1b16` at 8% opacity), raised cards in `#fdfbf7`, and burnt amber (`#b45309`) reserved strictly for active controls and primary focus states.
   - Primary text `#1f1b16`, secondary `#5e554a`, muted `#7b7266`.

2. Typography:
   - Use Instrument Sans / IBM Plex Sans for UI and copy, and JetBrains Mono with `tabular-nums` for all dimensions, rates, and INR estimates (e.g. `"4 ft × 7 ft · 18 mm"`, `"₹7,560.00"`).

3. Hero Layout (Asymmetric Split):
   - Left column: Clean sans-serif headline (`"Custom CNC carving & jali cutting"`), short workshop subtitle (`"Nagole, Hyderabad"`), and primary/secondary actions (`"Open Full Calculator"` / `"Explore Services"`).
   - Right column: Build a live interactive mini quotation calculator component in code using the existing `calculateQuoteLine()` engine (`src/lib/shared/calculations/quotation.ts`) and `WOODPECKER_SERVICES` / `WOODPECKER_MATERIALS` (`src/lib/shared/constants/catalog.ts`):
     - Service selector (default: Jali Cutting), Material selector (default: MDF), Width & Height inputs (default: `4 ft × 7 ft`), and live tabular monospace INR estimate readout with a `"Continue with this quote"` link to `/get-quote` prefilling the query params.

4. Consistency:
   - Keep all existing routes, forms, SEO metadata, and `HeroLogo` animation intact; apply the same drafting-grid hairline aesthetic across `/services`, `/materials`, `/portfolio`, `/get-quote`, and `/contact`.
   - Run `npm run check` and `npm test` after making the changes.
