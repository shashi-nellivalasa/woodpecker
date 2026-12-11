# Woodpecker – Implementation Status & Phase Checklist

Use this checklist to track progress across machines. Update checkboxes (`[ ]` → `[x]`) and commit after completing each phase or milestone.

**Current Phase:** Phase 3 – Admin Foundation (Completed, using `admin.woodpeckerhyd.in` subdomain routing; ready for Phase 4)  
**Last Updated:** 2026-12-11

---

## Phase 0 – Audit
- [x] Inspect entire repository (`index.html`, `styles.css`, `script.js`, `assets/logo.svg`)
- [x] Verify presence/absence of `package.json`, `wrangler.toml`, Pages Functions, D1 schema, migrations, R2 bindings
- [x] Document existing frontend, branding, assets, and gaps in `PROJECT_AUDIT.md`
- [x] Document target modular monolith architecture in `ARCHITECTURE.md`
- [x] Document phased migration plan in `MIGRATION_PLAN.md`
- [x] Document target D1 database schema in `DATABASE_SCHEMA.md`
- [x] Create `IMPLEMENTATION_STATUS.md` phase checklist
- [x] Owner approval to proceed to Phase 1

---

## Phase 1 – Foundation
- [x] Verify compatible versions of SvelteKit, `@sveltejs/adapter-cloudflare`, Tailwind CSS, Drizzle ORM, Zod, `pdf-lib`, Vitest, Playwright
- [x] Initialize SvelteKit + TypeScript + Tailwind CSS + Lucide icons
- [x] Configure `wrangler.toml` (local dev, staging, production environments)
- [x] Configure Cloudflare D1 & R2 bindings + TypeScript `App.Platform` types
- [x] Configure Drizzle ORM + `migrations/` folder
- [x] Create initial D1 SQL migrations (additive, version-controlled)
- [x] Create local/test seed script
- [x] Set up Vitest and Playwright configs + `/api/health` endpoint
- [x] Verify `npm run check` and `npm test` pass (`svelte-check`: 0 errors, `vitest`: 2/2 passed)
- [ ] Verify `npm run build` (not run per user rule until prompted)

---

## Phase 2 – Public Website
- [x] Build public layout with responsive header, mobile drawer, and Woodpecker footer
- [x] Port `assets/logo.svg` and `#heroLogo` GSAP DrawSVG/peck animation (client-side only)
- [x] Rebuild Homepage (`/`) with all 10 required sections
- [x] Build Service pages (`/services`, `/services/cnc-carving`, `/services/jali-cutting`, `/services/door-carving`)
- [x] Build Materials page (`/materials`)
- [x] Build Portfolio pages (`/portfolio`, `/portfolio/[slug]`) connected to D1/R2
- [x] Build reusable quotation calculation engine (`src/lib/shared/calculations/quotation.ts`)
- [x] Build `/get-quote` with server-side validation, customer association, and enquiry creation
- [x] Build `/contact`, `/privacy-policy`, `/terms`
- [x] Implement SEO (`sitemap.xml`, `robots.txt`, canonical URLs, Open Graph, structured data)
- [x] Verify `npm run check` (`svelte-check`: 0 errors) and `npm test` (`vitest`: 10/10 passed)
- [ ] Verify `npm run build` (not run per user rule until prompted)

---

## Phase 3 – Admin Foundation
- [x] Implement `admin.woodpeckerhyd.in` subdomain routing (`src/hooks.ts` + `src/hooks.server.ts`, blocking `/admin` on public prod host)
- [x] Implement password hashing (Web Crypto PBKDF2-SHA256) & opaque hashed session tokens in D1
- [x] Implement HttpOnly/Secure/SameSite cookies, CSRF/security headers, and D1 login rate limiting
- [x] Implement RBAC (`Owner`, `Accountant`, `Inventory Manager`, `Employee`) & permission guards
- [x] Implement `audit_logs` service
- [x] Build `/admin/login` (with one-time initial Owner bootstrap), `/admin/logout`, and `/admin` responsive layout (sidebar, mobile nav, search, notifications, light/dark theme)
- [x] Build `/admin/dashboard` with real D1 metrics & date filters (Today, Week, Month, FY, Custom; no mock data)
- [x] Build `/admin/customers` & `/admin/customers/[id]` (CRUD, archive/restore, search, billing/delivery addresses, history & outstanding)
- [x] Build `/admin/enquiries` & `/admin/enquiries/[id]` (list, filter, view items/dimensions, status updates)
- [x] Write & pass auth, RBAC, subdomain routing, and date-filter unit tests (`vitest`: 14/14 passed, `svelte-check`: 0 errors)

---

## Phase 4 – Sales
- [ ] Build `/admin/services` & product/price rules management
- [ ] Build `/admin/quotations` (create, edit, duplicate, accept/reject, one-time convert to invoice)
- [ ] Build `/admin/invoices` (drafts, preview, atomic `WP/YYYY-YY/XXXX` issuance, immutable snapshots, non-GST wording, cancel with audit, credit notes)
- [ ] Implement `pdf-lib` A4 PDF generation (Quotations, Invoices, Receipts) stored in private R2
- [ ] Add print layout, WhatsApp share, and email share actions
- [ ] Build `/admin/payments` (`payments` + `payment_allocations`, partial/full payments, idempotency, refunds/reversals)
- [ ] Write & pass Vitest calculation, invoice numbering, and payment allocation tests

---

## Phase 5 – Finance
- [ ] Build `/admin/finance` (Cash, Bank, UPI accounts, transfers, customer advances, supplier payments)
- [ ] Build `/admin/expenses` with all 9 expense categories & R2 receipt attachments
- [ ] Build `/admin/reports` (cash-basis revenue, receipts, payments, cash balance, receivables, operational profit estimates)
- [ ] Write & pass finance calculation & ledger tests

---

## Phase 6 – Inventory & Procurement
- [ ] Build `/admin/inventory` (materials, units, min stock, low-stock alerts, moving weighted average valuation)
- [ ] Implement strict `stock_movements` ledger (`PURCHASE_IN`, `PROJECT_OUT`, `ADJUSTMENT_IN`, `ADJUSTMENT_OUT`, `RETURN_IN`, `DAMAGE_OUT`)
- [ ] Build `/admin/suppliers` (CRUD, purchase & payment history)
- [ ] Build `/admin/purchases` (create purchase, idempotent stock-in on receipt, supplier payments, purchase PDF)
- [ ] Support project-based material consumption (separate from invoice issuance)
- [ ] Write & pass inventory & idempotency tests

---

## Phase 7 – Operations
- [ ] Build `/admin/projects` (workflow: Enquiry → Quotation → Approval → Production → Quality Check → Delivery → Completion, material & labour costing)
- [ ] Build `/admin/portfolio` CMS (R2 image upload with validation, D1 metadata, publish/unpublish, featured)
- [ ] Build `/admin/users` (employee accounts & role assignment)
- [ ] Build `/admin/settings` (`business_settings` editor, non-GST config, bank/UPI details, terms)

---

## Phase 8 – Production Readiness
- [ ] Full Vitest unit & D1 integration test suite passing
- [ ] Full Playwright E2E suite passing (login → customer → quote → invoice → PDF → payment → cash flow → purchase → inventory)
- [ ] Security audit (auth, RBAC, CSRF, uploads, SQLi/XSS, idempotency)
- [ ] Lighthouse audit (Performance 95+, Accessibility 95+, SEO 95+, LCP < 2.5s, INP < 200ms, CLS < 0.1)
- [ ] Staging deployment & verification
- [ ] D1 backup & rollback verification
- [ ] Production deployment & `woodpeckerhyd.in` cutover (with owner approval)
