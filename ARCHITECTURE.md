# Woodpecker – System Architecture

## 1. Architectural Style
**Modular Monolith** built on **SvelteKit** and deployed to **Cloudflare Workers**.  
The public website (`/*`) and private administration dashboard (`/admin/*`) share the same codebase, server services, validation schemas, calculation engine, D1 database, and R2 object storage.

---

## 2. Technology Stack

| Layer | Technology | Notes |
| :--- | :--- | :--- |
| **Frontend** | SvelteKit, TypeScript, Tailwind CSS, Lucide Icons | SSR + prerendering for public pages; clean SaaS UI for `/admin` |
| **Backend** | SvelteKit Server Routes & Form Actions, Cloudflare Workers | Single runtime; no separate backend server |
| **Database** | Cloudflare D1 (SQLite) + Drizzle ORM | Version-controlled SQL migrations in `migrations/` |
| **Storage** | Cloudflare R2 | Private bucket/prefix for PDFs; public/served prefix for portfolio images |
| **Validation** | Zod | Shared schemas; all totals/prices recomputed server-side |
| **Auth** | Email + Password, Opaque Session Tokens (hashed in D1), HttpOnly/Secure/SameSite cookies | CSRF protection, rate limiting, RBAC (`Owner`, `Accountant`, `Inventory Manager`, `Employee`) |
| **PDF** | `pdf-lib` | Cloudflare Workers-compatible A4 PDF generation (Quotations, Invoices, Receipts, Purchases) |
| **Testing** | Vitest (unit & integration), Playwright (E2E) | Financial, inventory, security, and end-to-end workflows |

---

## 3. Target Directory Structure

```text
src/
  routes/
    +layout.svelte
    +page.svelte
    sitemap.xml/+server.ts
    robots.txt/+server.ts
    services/
      +page.svelte
      cnc-carving/+page.svelte
      jali-cutting/+page.svelte
      door-carving/+page.svelte
    materials/+page.svelte
    portfolio/
      +page.svelte
      [slug]/+page.svelte
    get-quote/+page.svelte
    contact/+page.svelte
    privacy-policy/+page.svelte
    terms/+page.svelte
    admin/
      +layout.server.ts
      +layout.svelte
      login/+page.svelte
      dashboard/+page.svelte
      customers/
      enquiries/
      quotations/
      invoices/
      payments/
      expenses/
      finance/
      inventory/
      purchases/
      suppliers/
      projects/
      portfolio/
      reports/
      settings/
      users/
    api/
      health/+server.ts
      public/
      admin/
  lib/
    components/
      ui/
      public/
      admin/
      invoice/
      charts/
    server/
      auth/
      db/
      services/
      repositories/
      validation/
      calculations/
      pdf/
      storage/
      audit/
    shared/
      types/
      constants/
      formatters/
migrations/
tests/
  unit/
  integration/
  e2e/
static/
```

---

## 4. Separation of Concerns
1. **Routes (`src/routes/**`):** HTTP handling, auth guards, form actions, and data loading only.
2. **Services (`src/lib/server/services/`):** Business workflows, D1 transaction orchestration, idempotency, audit logging.
3. **Repositories (`src/lib/server/repositories/`):** Drizzle ORM queries against D1.
4. **Calculations (`src/lib/server/calculations/`):** Pure integer-paise financial math and quotation/area/unit engine shared across public calculator, admin quotations, invoices, and project costing.
5. **Validation (`src/lib/server/validation/`):** Zod schemas for all inputs.
6. **PDF & Storage (`src/lib/server/pdf/`, `src/lib/server/storage/`):** `pdf-lib` document builders and R2 upload/signed-fetch helpers.

---

## 5. Key Invariants
- **Money:** Stored and calculated strictly as **integer paise** (`₹1,000 = 100000`). No floating-point math.
- **GST:** Business is **NOT GST REGISTERED**. Non-GST invoice wording only; no GSTIN or tax calculation in initial release.
- **Invoice Immutability:** Drafts have no final number. Issued invoices receive atomic `WP/YYYY-YY/XXXX` numbers and cannot be edited or deleted (use credit notes/cancellations with audit logs).
- **Inventory Ledger:** Stock never changes silently; every change writes a `stock_movements` row. Invoices do **not** auto-deduct inventory.
- **Security:** Every `/admin/*` route (except `/admin/login`) enforces server-side session + permission checks.
