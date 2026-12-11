# Woodpecker – Project Audit (Phase 0)

**Audit Date:** 2026-12-11  
**Repository:** `https://github.com/shashi-nellivalasa/woodpecker` (branch `main`, commit `39b23a1`)  
**Target Platform:** Woodpecker CNC & Interior Works (`https://woodpeckerhyd.in`)

---

## 1. Repository Inventory

The existing repository contains a **purely static frontend website** with 4 tracked files:

| File | Size | Purpose |
| :--- | :--- | :--- |
| `index.html` | 52,999 B | Single-page marketing site, inline `#heroLogo` SVG, GSAP CDN scripts |
| `styles.css` | 11,352 B | Custom CSS, warm wood palette, glassmorphic header, responsive rules |
| `script.js` | 7,899 B | Newsletter alert handler, smooth scroll, scroll-to-top, inline SVG loader, GSAP DrawSVG + pecking animation |
| `assets/logo.svg` | 33,107 B | Woodpecker brand logo SVG |

### Absent Infrastructure / Code
Inspection confirmed the following are **not present** in the repository:
- `package.json` / Node.js dependencies / Vite configuration
- Cloudflare configuration (`wrangler.toml` / `wrangler.jsonc`)
- Cloudflare Pages Functions (`functions/`) or Worker scripts
- Cloudflare D1 database schema, SQL migrations, or seed data
- Cloudflare R2 bucket configuration
- Environment variable templates (`.env.example`)
- Quotation calculator or invoice generation logic
- SEO files (`sitemap.xml`, `robots.txt`, Open Graph tags, canonical URLs, JSON-LD)
- Automated tests

---

## 2. Existing Frontend Analysis

### 2.1 Branding & Business Information (`index.html`, `styles.css`, `assets/logo.svg`)
- **Business Name:** Woodpecker CNC & Interior Works
- **Email:** `WOODPECKER1622@GMAIL.COM` (`mailto:woodpecker1622@gmail.com`)
- **Phone:** `+91 9959412361` (`tel:+919959412361`)
- **Location:** Nagole, Hyderabad (`https://maps.app.goo.gl/eMhAHUX2TJFMyLby8`)
- **Color Palette (`styles.css`):**
  - `--primary-color`: `#2c1810` (dark wood brown)
  - `--accent-color`: `#d4a574` (warm gold/tan)
  - `--text-dark`: `#1a1a1a`
  - `--text-light`: `#666`
  - `--bg-light`: `#f9f7f5`
  - `--white`: `#ffffff`
- **Brand Assets:**
  - `assets/logo.svg` (header logo)
  - Inline `#heroLogo` SVG in `index.html` with `#bird`, `#birdGroup`, `#mainText .letter`, and `#subText` paths.

### 2.2 Existing Sections & Functionality
| Section | Current State | Assessment |
| :--- | :--- | :--- |
| **Header & Nav** | Fixed glassmorphic bar with `assets/logo.svg` and 6 anchor links (`#home`, `#features`, `#services`, `#portfolio`, `#testimonials`, `#contact`). Hidden nav links on `<= 480px` with no mobile drawer. | Preserve branding/links; rebuild with accessible mobile menu and multi-page SvelteKit routes. |
| **Hero** | Animated `#heroLogo` SVG (GSAP `DrawSVGPlugin` + bird pecking + wood-chip polygon particles), headline, intro paragraph, 2 CTA buttons (`Get Started`, `Learn More` — currently unbound). | Preserve SVG animation & copy; wire CTAs to `/get-quote` and `/services`. |
| **Features & Benefits** | 2-column grid listing CNC/carving features & benefits. | Preserve content; restyle in Tailwind. |
| **Services** | 3 cards (*Custom Carved Doors & More!*, *Custom WPC Carving Services*, *Custom Carved Doors & Jali Cutting*) with unbound `Read More` buttons. | Rebuild as dedicated routes (`/services`, `/services/cnc-carving`, `/services/jali-cutting`, `/services/door-carving`). |
| **Portfolio** | 6 gradient placeholder boxes with text labels (*Custom Carving 1*, *Jali Design 1*, etc.) — no real photographs. | Replace with D1 + R2-backed Portfolio CMS (`/portfolio`, `/portfolio/[slug]`). |
| **Testimonials** | 3 static review cards (Rajesh Kumar, Priya Sharma, Vikram Patel). | Review with owner before keeping/updating; do not invent new reviews. |
| **Newsletter / Contact** | Single email input calling `handleSubscribe(event)` which shows `window.alert()`. | Replace with real server-validated enquiry/contact and quotation request flows. |
| **Footer** | Real contact info, Google Maps link, copyright `2024`. | Preserve contact info; add `/privacy-policy`, `/terms`, and updated copyright. |

### 2.3 External Dependencies
- `https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/DrawSVGPlugin.min.js`

---

## 3. Preserve vs. Rebuild Summary

### Preserve
- Brand identity: `assets/logo.svg`, `#heroLogo` SVG paths and GSAP DrawSVG/peck animation, warm wood color palette.
- Business contact details: email, phone, Nagole Hyderabad location, Google Maps link.
- Core service messaging and copy.

### Rebuild / Build New
- **Framework:** Migrate from static HTML/CSS/JS to SvelteKit + TypeScript + Tailwind CSS on Cloudflare Workers.
- **Public Routes:** `/`, `/services/*`, `/materials`, `/portfolio/*`, `/get-quote`, `/contact`, `/privacy-policy`, `/terms`, `sitemap.xml`, `robots.txt`.
- **Quotation Calculator:** Full server-validated calculation engine (materials, services, dimensions, units, pricing modes, discounts).
- **Admin Platform (`/admin`):** Auth/RBAC, Dashboard, Customers, Enquiries, Quotations, Invoices (non-GST, integer paise, atomic `WP/YYYY-YY/XXXX` numbering), PDF generation (`pdf-lib` + R2), Payments, Finance/Cash Flow/Expenses, Inventory (stock movement ledger), Suppliers & Purchases, Projects, Portfolio CMS, Settings, Audit Logs.

---

## 4. Migration Risks & Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **External D1/R2 state not in repo** | Existing production D1/R2 resources (if any on Cloudflare) are not visible in git. | Inspect live Cloudflare account (`wrangler d1 list`, `wrangler r2 bucket list`) before running migrations; use additive migrations only. |
| **SvelteKit + Cloudflare adapter compatibility** | Build/runtime errors in Workers if versions mismatch. | Verify compatible `@sveltejs/kit`, `@sveltejs/adapter-cloudflare`, `wrangler`, and `drizzle-orm` versions before installing. |
| **GSAP `DrawSVGPlugin` licensing / bundling** | CDN script blocks SSR or fails offline if not handled cleanly. | Load GSAP client-side only (`onMount` / dynamic import) so SSR & Lighthouse Performance stay 95+. |
| **Financial & Inventory Integrity** | Floating-point rounding errors, duplicate invoice numbers, or silent stock edits. | Store all money in integer paise; allocate invoice numbers atomically in D1; enforce stock movement ledger & idempotency keys. |
| **Workers Runtime Constraints** | Node-only libraries (e.g., Puppeteer, native `argon2`) fail in Cloudflare Workers. | Use Workers-compatible Web Crypto / PBKDF2 or WASM-free/Workers-verified hashing, `pdf-lib`, and Drizzle D1 driver. |
