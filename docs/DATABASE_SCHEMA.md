# Woodpecker – Database Schema Specification (Cloudflare D1)

**Status:** Planned (No D1 tables exist in the repository yet).  
**Engine:** Cloudflare D1 (SQLite) managed via Drizzle ORM & version-controlled SQL migrations in `migrations/`.

---

## Design Conventions
- **Primary Keys:** `TEXT` UUIDv4 (`id`).
- **Money:** `INTEGER` in **paise** (`₹1,000 = 100000`, `₹250.50 = 25050`). Never `REAL`/`FLOAT`.
- **Timestamps:** `TEXT` ISO-8601 UTC (`created_at`, `updated_at`).
- **Soft Delete / Archive:** `archived_at` / `is_active` where appropriate; **financial & stock records are never silently deleted**.
- **Foreign Keys:** Enabled (`PRAGMA foreign_keys = ON;`) with explicit indexes on FK and lookup columns.

---

## Table Groups

### 1. Core, Auth & RBAC
- `business_settings` — Business name, address, phone, email, logo R2 key, bank/UPI details, `gst_registered` (default `0`), invoice terms, signature R2 key.
- `users` — `id`, `name`, `email` (unique), `password_hash`, `is_active`, `created_at`, `updated_at`.
- `roles` — `id`, `name` (`Owner`, `Accountant`, `Inventory Manager`, `Employee`), `description`.
- `permissions` — `id`, `code` (unique, e.g. `invoices.issue`), `description`.
- `user_roles` — `(user_id, role_id)` composite/unique.
- `role_permissions` — `(role_id, permission_id)` composite/unique.
- `sessions` — `id`, `user_id`, `token_hash` (unique, SHA-256 of opaque token), `expires_at`, `ip_address`, `user_agent`, `created_at`.
- `password_reset_tokens` — `id`, `user_id`, `token_hash`, `expires_at`, `used_at`.

### 2. Customers & Enquiries
- `customers` — `id`, `name`, `phone`, `email`, `notes`, `archived_at`, `created_at`, `updated_at`.
- `customer_addresses` — `id`, `customer_id`, `type` (`billing` | `delivery`), `line1`, `line2`, `city`, `state`, `postal_code`, `is_default`.
- `enquiries` — `id`, `customer_id`, `source` (`website_quote` | `contact_form` | `manual`), `status` (`new` | `reviewed` | `quoted` | `closed`), `estimated_total_paise`, `notes`, `created_at`.
- `enquiry_items` — `id`, `enquiry_id`, `service_id`, `material_id`, `width`, `height`, `thickness`, `unit`, `quantity`, `calculated_paise`, `notes`.

### 3. Catalog & Pricing
- `categories` — `id`, `name`, `slug` (unique), `type` (`service` | `material` | `portfolio`).
- `materials` — `id`, `category_id`, `name`, `sku` (unique), `unit`, `min_stock_qty`, `avg_cost_paise`, `is_active`.
- `services` — `id`, `category_id`, `name`, `slug` (unique), `pricing_mode` (`per_sqft` | `per_sqm` | `per_piece` | `fixed` | `custom`), `base_rate_paise`, `is_active`.
- `products` — `id`, `name`, `service_id`, `material_id`, `default_price_paise`, `is_active`.
- `price_rules` — `id`, `service_id`, `material_id`, `min_thickness`, `max_thickness`, `complexity_multiplier_bps`, `finishing_paise`.

### 4. Sales: Quotations & Invoices
- `quotations` — `id`, `quote_number` (unique), `customer_id`, `enquiry_id`, `status` (`draft` | `sent` | `accepted` | `rejected` | `expired` | `converted`), `subtotal_paise`, `discount_paise`, `total_paise`, `valid_until`, `pdf_r2_key`, `converted_invoice_id`, `created_by`, `created_at`, `updated_at`.
- `quotation_items` — `id`, `quotation_id`, `service_id`, `material_id`, `description`, `width`, `height`, `thickness`, `quantity`, `unit`, `unit_price_paise`, `line_total_paise`.
- `invoice_sequences` — `financial_year` (PK, e.g. `2026-27`), `last_number` (`INTEGER`). Updated atomically on issue.
- `invoices` — `id`, `invoice_number` (unique, nullable while `draft`, `WP/YYYY-YY/XXXX` on issue), `customer_id`, `customer_snapshot_json`, `business_snapshot_json`, `quotation_id`, `status` (`draft` | `issued` | `partially_paid` | `paid` | `overdue` | `cancelled`), `issue_date`, `due_date`, `subtotal_paise`, `discount_paise`, `total_paise`, `paid_paise`, `balance_paise`, `pdf_r2_key`, `cancelled_reason`, `issued_by`, `created_at`, `updated_at`.
- `invoice_items` — `id`, `invoice_id`, `description`, `dimensions_text`, `quantity`, `unit`, `unit_price_paise`, `line_total_paise`.
- `credit_notes` — `id`, `credit_note_number` (unique), `invoice_id`, `amount_paise`, `reason`, `issued_by`, `created_at`.

### 5. Finance & Payments
- `financial_accounts` — `id`, `name`, `type` (`cash` | `bank` | `upi`), `opening_balance_paise`, `is_active`.
- `payments` — `id`, `receipt_number` (unique), `customer_id`, `account_id`, `method` (`cash` | `upi` | `bank_transfer` | `other`), `amount_paise`, `reference`, `payment_date`, `idempotency_key` (unique), `status` (`completed` | `refunded`), `pdf_r2_key`, `created_by`, `created_at`.
- `payment_allocations` — `id`, `payment_id`, `invoice_id`, `amount_paise`, `created_at`.
- `expense_categories` — `id`, `name` (`Raw materials`, `Labour`, `Electricity`, `Rent`, `Transportation`, `Machinery maintenance`, `Tools`, `Packaging`, `Other`).
- `expenses` — `id`, `category_id`, `account_id`, `amount_paise`, `vendor_name`, `expense_date`, `notes`, `attachment_r2_key`, `created_by`, `created_at`.
- `financial_transactions` — `id`, `account_id`, `direction` (`in` | `out`), `amount_paise`, `source_type` (`payment` | `expense` | `transfer` | `supplier_payment` | `refund`), `source_id`, `occurred_at`, `created_at`.

### 6. Inventory & Procurement
- `suppliers` — `id`, `name`, `phone`, `email`, `address`, `notes`, `created_at`.
- `purchases` — `id`, `purchase_number` (unique), `supplier_id`, `purchase_date`, `subtotal_paise`, `additional_cost_paise`, `total_paise`, `payment_status` (`unpaid` | `partial` | `paid`), `stock_received_at`, `idempotency_key` (unique), `pdf_r2_key`, `created_at`.
- `purchase_items` — `id`, `purchase_id`, `material_id`, `quantity`, `unit_cost_paise`, `line_total_paise`.
- `stock_locations` — `id`, `name`, `is_default`.
- `stock_balances` — `(material_id, location_id)` unique, `quantity`, `avg_cost_paise`, `updated_at`.
- `stock_movements` — `id`, `material_id`, `location_id`, `movement_type` (`PURCHASE_IN` | `PROJECT_OUT` | `ADJUSTMENT_IN` | `ADJUSTMENT_OUT` | `RETURN_IN` | `DAMAGE_OUT`), `quantity_delta`, `unit_cost_paise`, `reference_type`, `reference_id`, `idempotency_key` (unique), `notes`, `created_by`, `created_at`.

### 7. Projects, Portfolio & Audit
- `projects` — `id`, `customer_id`, `quotation_id`, `name`, `description`, `status` (`enquiry` | `quotation` | `approval` | `production` | `quality_check` | `delivery` | `completion`), `labour_cost_paise`, `other_cost_paise`, `start_date`, `expected_delivery_date`, `actual_delivery_date`, `created_at`, `updated_at`.
- `project_materials` — `id`, `project_id`, `material_id`, `quantity`, `unit_cost_paise`, `stock_movement_id`.
- `portfolio_projects` — `id`, `title`, `slug` (unique), `description`, `category_id`, `material_id`, `is_featured`, `is_published`, `created_at`, `updated_at`.
- `portfolio_images` — `id`, `portfolio_project_id`, `r2_key`, `alt_text`, `sort_order`.
- `audit_logs` — `id`, `user_id`, `action`, `entity_type`, `entity_id`, `metadata_json`, `ip_address`, `created_at`.
- `attachments` — `id`, `entity_type`, `entity_id`, `r2_key`, `filename`, `mime_type`, `size_bytes`, `uploaded_by`, `created_at`.
