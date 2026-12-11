-- Local & test seed data for Woodpecker CNC & Interior Works
-- Idempotent: safe to re-run against local D1.

INSERT OR IGNORE INTO business_settings (
  id, business_name, tagline, email, phone, address_line1, city, state, postal_code,
  gst_registered, invoice_prefix, invoice_terms
) VALUES (
  'default',
  'Woodpecker CNC & Interior Works',
  'Premium Door & MDF Carving, Jali & Plywood Cutting Services',
  'woodpecker1622@gmail.com',
  '+91 9959412361',
  'Nagole',
  'Hyderabad',
  'Telangana',
  '500068',
  0,
  'WP',
  'Non-GST Bill. Goods once cut/carved to custom dimensions cannot be returned.'
);

INSERT OR IGNORE INTO roles (id, name, description) VALUES
  ('role-owner', 'Owner', 'Full system access'),
  ('role-accountant', 'Accountant', 'Sales, invoices, payments, expenses, and financial reports'),
  ('role-inventory', 'Inventory Manager', 'Materials, stock movements, suppliers, and purchases'),
  ('role-employee', 'Employee', 'Projects and assigned operational tasks');

INSERT OR IGNORE INTO financial_accounts (id, name, type, opening_balance_paise, is_active) VALUES
  ('acc-cash', 'Cash in Hand', 'cash', 0, 1),
  ('acc-bank', 'Business Bank Account', 'bank', 0, 1),
  ('acc-upi', 'Business UPI', 'upi', 0, 1);

INSERT OR IGNORE INTO expense_categories (id, name) VALUES
  ('exp-raw-materials', 'Raw materials'),
  ('exp-labour', 'Labour'),
  ('exp-electricity', 'Electricity'),
  ('exp-rent', 'Rent'),
  ('exp-transportation', 'Transportation'),
  ('exp-machinery', 'Machinery maintenance'),
  ('exp-tools', 'Tools'),
  ('exp-packaging', 'Packaging'),
  ('exp-other', 'Other');

INSERT OR IGNORE INTO stock_locations (id, name, is_default) VALUES
  ('loc-main', 'Nagole Workshop', 1);

INSERT OR IGNORE INTO categories (id, name, slug, type) VALUES
  ('cat-srv-cnc', 'CNC Carving', 'cnc-carving', 'service'),
  ('cat-srv-jali', 'Jali Cutting', 'jali-cutting', 'service'),
  ('cat-srv-door', 'Door Carving', 'door-carving', 'service'),
  ('cat-mat-wood', 'Wood & Boards', 'wood-boards', 'material');

INSERT OR IGNORE INTO materials (id, category_id, name, sku, unit, min_stock_qty, avg_cost_paise, default_rate_per_sqft_paise, is_active) VALUES
  ('mat-teak', 'cat-mat-wood', 'Teak Wood', 'MAT-TEAK', 'sqft', 50, 0, 45000, 1),
  ('mat-mdf', 'cat-mat-wood', 'MDF', 'MAT-MDF', 'sheet', 10, 0, 12000, 1),
  ('mat-wpc', 'cat-mat-wood', 'WPC', 'MAT-WPC', 'sheet', 10, 0, 16000, 1),
  ('mat-acrylic', 'cat-mat-wood', 'Acrylic', 'MAT-ACRYLIC', 'sheet', 5, 0, 18000, 1),
  ('mat-acp', 'cat-mat-wood', 'ACP', 'MAT-ACP', 'sheet', 5, 0, 15000, 1),
  ('mat-plywood', 'cat-mat-wood', 'Plywood', 'MAT-PLYWOOD', 'sheet', 10, 0, 14000, 1);

INSERT OR IGNORE INTO services (id, category_id, name, slug, description, pricing_mode, base_rate_paise, is_active) VALUES
  ('srv-cnc-carving', 'cat-srv-cnc', 'CNC Carving', 'cnc-carving', 'Custom 2D and 3D CNC wood carving', 'per_sqft', 15000, 1),
  ('srv-jali-cutting', 'cat-srv-jali', 'Jali Cutting', 'jali-cutting', 'Precision CNC jali cutting on MDF, WPC, and acrylic', 'per_sqft', 12000, 1),
  ('srv-door-carving', 'cat-srv-door', 'Door Carving', 'door-carving', 'Custom carved wooden and flush doors', 'per_piece', 250000, 1);
