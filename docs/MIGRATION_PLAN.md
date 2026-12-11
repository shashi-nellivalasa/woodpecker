# Woodpecker – Migration Plan

## Strategy
Incremental, phase-by-phase build from the existing static site to a full SvelteKit + Cloudflare Workers + D1 + R2 platform, preserving all existing branding, copy, and contact details.

---

## Implementation Sequence

### Phase 0 – Audit (Current)
- Inspect existing repository (`index.html`, `styles.css`, `script.js`, `assets/logo.svg`).
- Document baseline in `PROJECT_AUDIT.md`, `ARCHITECTURE.md`, `MIGRATION_PLAN.md`, `DATABASE_SCHEMA.md`, `IMPLEMENTATION_STATUS.md`.
- **Gate:** Wait for owner approval before initializing SvelteKit / modifying files.

### Phase 1 – Foundation
- Initialize SvelteKit + TypeScript + Tailwind CSS + Lucide icons.
- Configure `@sveltejs/adapter-cloudflare` and `wrangler.toml` (local, staging, production environments).
- Set up D1 + Drizzle ORM + `migrations/` + seed script for local dev/tests.
- Set up R2 bindings and TypeScript `App.Platform` types.
- Configure Vitest and Playwright.

### Phase 2 – Public Website
- Port Woodpecker branding (`assets/logo.svg`, `#heroLogo` GSAP animation, warm wood palette) into SvelteKit layout/components.
- Build `/`, `/services/*`, `/materials`, `/portfolio/*`, `/get-quote`, `/contact`, `/privacy-policy`, `/terms`.
- Build reusable quotation calculation engine (`src/lib/server/calculations/`) and wire `/get-quote` to server-side enquiry + customer creation.
- Add SEO (`sitemap.xml`, `robots.txt`, Open Graph, canonical URLs, structured data).

### Phase 3 – Admin Foundation
- Implement auth (password hashing, hashed opaque D1 sessions, HttpOnly cookies, CSRF, rate limiting, audit log).
- Implement RBAC roles (`Owner`, `Accountant`, `Inventory Manager`, `Employee`).
- Build `/admin/login`, `/admin` layout (sidebar, mobile nav, search, notifications, light/dark theme), `/admin/dashboard`, `/admin/customers`, `/admin/enquiries`.

### Phase 4 – Sales
- Product & service catalog + price rules.
- Quotation management (CRUD, duplicate, PDF, accept/reject, one-time convert to invoice).
- Invoice management (drafts, atomic `WP/YYYY-YY/XXXX` issuance, non-GST layout, immutable snapshots, `pdf-lib` A4 PDF stored in R2, credit notes, WhatsApp/email share).
- Payment management (`payments`, `payment_allocations`, receipts, refunds/reversals).

### Phase 5 – Finance
- Financial accounts (`Cash`, `Bank`, `UPI`), transfers, customer advances, supplier payments.
- Expense categories & expense tracking.
- Cash-basis reports (revenue, receipts, payments, cash balance, receivables, operational profit estimates).

### Phase 6 – Inventory & Procurement
- Materials, units, stock locations, moving weighted average valuation.
- Stock movement ledger (`PURCHASE_IN`, `PROJECT_OUT`, `ADJUSTMENT_IN`, `ADJUSTMENT_OUT`, `RETURN_IN`, `DAMAGE_OUT`).
- Suppliers & Purchases (idempotent purchase receipt -> stock-in).
- Project material consumption.

### Phase 7 – Operations
- Project management (`Enquiry -> Quotation -> Approval -> Production -> Quality Check -> Delivery -> Completion`).
- Portfolio CMS (`/admin/portfolio` with R2 image upload + D1 metadata).
- Employee user/role management, notifications, business settings.

### Phase 8 – Production Readiness
- Full Vitest integration + Playwright E2E suite.
- Security review (auth, CSRF, uploads, SQLi/XSS, idempotency).
- Lighthouse audit (95+ Performance, Accessibility, SEO).
- D1 backup verification, staging verification, production deployment & `woodpeckerhyd.in` cutover.
