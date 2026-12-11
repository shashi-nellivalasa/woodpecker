import { sql } from 'drizzle-orm';
import {
	integer,
	primaryKey,
	real,
	sqliteTable,
	text,
	uniqueIndex,
	index
} from 'drizzle-orm/sqlite-core';

const nowIso = sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`;

// ============================================================================
// 1. CORE, AUTH & RBAC
// ============================================================================

export const businessSettings = sqliteTable('business_settings', {
	id: text('id').primaryKey(),
	businessName: text('business_name').notNull(),
	tagline: text('tagline'),
	email: text('email'),
	phone: text('phone'),
	addressLine1: text('address_line1'),
	addressLine2: text('address_line2'),
	city: text('city'),
	state: text('state'),
	postalCode: text('postal_code'),
	gstRegistered: integer('gst_registered', { mode: 'boolean' }).notNull().default(false),
	bankName: text('bank_name'),
	bankAccountNumber: text('bank_account_number'),
	bankIfsc: text('bank_ifsc'),
	upiId: text('upi_id'),
	invoicePrefix: text('invoice_prefix').notNull().default('WP'),
	invoiceTerms: text('invoice_terms'),
	logoR2Key: text('logo_r2_key'),
	signatureR2Key: text('signature_r2_key'),
	updatedAt: text('updated_at').notNull().default(nowIso)
});

export const users = sqliteTable(
	'users',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		email: text('email').notNull(),
		passwordHash: text('password_hash').notNull(),
		isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('users_email_unique').on(t.email)]
);

export const roles = sqliteTable(
	'roles',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		description: text('description'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('roles_name_unique').on(t.name)]
);

export const permissions = sqliteTable(
	'permissions',
	{
		id: text('id').primaryKey(),
		code: text('code').notNull(),
		description: text('description')
	},
	(t) => [uniqueIndex('permissions_code_unique').on(t.code)]
);

export const userRoles = sqliteTable(
	'user_roles',
	{
		userId: text('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		roleId: text('role_id')
			.notNull()
			.references(() => roles.id, { onDelete: 'cascade' })
	},
	(t) => [primaryKey({ columns: [t.userId, t.roleId] })]
);

export const rolePermissions = sqliteTable(
	'role_permissions',
	{
		roleId: text('role_id')
			.notNull()
			.references(() => roles.id, { onDelete: 'cascade' }),
		permissionId: text('permission_id')
			.notNull()
			.references(() => permissions.id, { onDelete: 'cascade' })
	},
	(t) => [primaryKey({ columns: [t.roleId, t.permissionId] })]
);

export const sessions = sqliteTable(
	'sessions',
	{
		id: text('id').primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		tokenHash: text('token_hash').notNull(),
		expiresAt: text('expires_at').notNull(),
		ipAddress: text('ip_address'),
		userAgent: text('user_agent'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('sessions_token_hash_unique').on(t.tokenHash),
		index('sessions_user_id_idx').on(t.userId)
	]
);

export const passwordResetTokens = sqliteTable(
	'password_reset_tokens',
	{
		id: text('id').primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		tokenHash: text('token_hash').notNull(),
		expiresAt: text('expires_at').notNull(),
		usedAt: text('used_at'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('password_reset_tokens_hash_unique').on(t.tokenHash)]
);

// ============================================================================
// 2. CUSTOMERS & ENQUIRIES
// ============================================================================

export const customers = sqliteTable(
	'customers',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		phone: text('phone'),
		email: text('email'),
		notes: text('notes'),
		archivedAt: text('archived_at'),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [index('customers_phone_idx').on(t.phone), index('customers_email_idx').on(t.email)]
);

export const customerAddresses = sqliteTable(
	'customer_addresses',
	{
		id: text('id').primaryKey(),
		customerId: text('customer_id')
			.notNull()
			.references(() => customers.id, { onDelete: 'cascade' }),
		type: text('type').notNull().default('billing'), // billing | delivery
		line1: text('line1').notNull(),
		line2: text('line2'),
		city: text('city').notNull(),
		state: text('state').notNull(),
		postalCode: text('postal_code').notNull(),
		isDefault: integer('is_default', { mode: 'boolean' }).notNull().default(false),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [index('customer_addresses_customer_idx').on(t.customerId)]
);

export const enquiries = sqliteTable(
	'enquiries',
	{
		id: text('id').primaryKey(),
		customerId: text('customer_id').references(() => customers.id, { onDelete: 'set null' }),
		source: text('source').notNull().default('website_quote'),
		status: text('status').notNull().default('new'),
		estimatedTotalPaise: integer('estimated_total_paise').notNull().default(0),
		notes: text('notes'),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [index('enquiries_customer_idx').on(t.customerId), index('enquiries_status_idx').on(t.status)]
);

// ============================================================================
// 3. CATALOG & PRICING
// ============================================================================

export const categories = sqliteTable(
	'categories',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		slug: text('slug').notNull(),
		type: text('type').notNull(), // service | material | portfolio
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('categories_slug_unique').on(t.slug)]
);

export const materials = sqliteTable(
	'materials',
	{
		id: text('id').primaryKey(),
		categoryId: text('category_id').references(() => categories.id, { onDelete: 'set null' }),
		name: text('name').notNull(),
		sku: text('sku').notNull(),
		unit: text('unit').notNull().default('sheet'),
		minStockQty: real('min_stock_qty').notNull().default(0),
		avgCostPaise: integer('avg_cost_paise').notNull().default(0),
		defaultRatePerSqftPaise: integer('default_rate_per_sqft_paise').notNull().default(0),
		isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('materials_sku_unique').on(t.sku)]
);

export const services = sqliteTable(
	'services',
	{
		id: text('id').primaryKey(),
		categoryId: text('category_id').references(() => categories.id, { onDelete: 'set null' }),
		name: text('name').notNull(),
		slug: text('slug').notNull(),
		description: text('description'),
		pricingMode: text('pricing_mode').notNull().default('per_sqft'), // per_sqft | per_sqm | per_piece | fixed | custom
		baseRatePaise: integer('base_rate_paise').notNull().default(0),
		isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('services_slug_unique').on(t.slug)]
);

export const products = sqliteTable('products', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	serviceId: text('service_id').references(() => services.id, { onDelete: 'set null' }),
	materialId: text('material_id').references(() => materials.id, { onDelete: 'set null' }),
	unit: text('unit').notNull().default('piece'),
	defaultPricePaise: integer('default_price_paise').notNull().default(0),
	isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
	createdAt: text('created_at').notNull().default(nowIso)
});

export const priceRules = sqliteTable('price_rules', {
	id: text('id').primaryKey(),
	serviceId: text('service_id')
		.notNull()
		.references(() => services.id, { onDelete: 'cascade' }),
	materialId: text('material_id').references(() => materials.id, { onDelete: 'cascade' }),
	minThicknessMm: real('min_thickness_mm'),
	maxThicknessMm: real('max_thickness_mm'),
	complexityMultiplierBps: integer('complexity_multiplier_bps').notNull().default(10000),
	finishingPaise: integer('finishing_paise').notNull().default(0),
	createdAt: text('created_at').notNull().default(nowIso)
});

export const enquiryItems = sqliteTable(
	'enquiry_items',
	{
		id: text('id').primaryKey(),
		enquiryId: text('enquiry_id')
			.notNull()
			.references(() => enquiries.id, { onDelete: 'cascade' }),
		serviceId: text('service_id').references(() => services.id, { onDelete: 'set null' }),
		materialId: text('material_id').references(() => materials.id, { onDelete: 'set null' }),
		width: real('width').notNull().default(0),
		height: real('height').notNull().default(0),
		thicknessMm: real('thickness_mm').notNull().default(0),
		dimensionUnit: text('dimension_unit').notNull().default('ft'),
		quantity: integer('quantity').notNull().default(1),
		calculatedPaise: integer('calculated_paise').notNull().default(0),
		notes: text('notes')
	},
	(t) => [index('enquiry_items_enquiry_idx').on(t.enquiryId)]
);

// ============================================================================
// 4. SALES: QUOTATIONS & INVOICES
// ============================================================================

export const quotations = sqliteTable(
	'quotations',
	{
		id: text('id').primaryKey(),
		quoteNumber: text('quote_number').notNull(),
		customerId: text('customer_id')
			.notNull()
			.references(() => customers.id, { onDelete: 'restrict' }),
		enquiryId: text('enquiry_id').references(() => enquiries.id, { onDelete: 'set null' }),
		status: text('status').notNull().default('draft'),
		subtotalPaise: integer('subtotal_paise').notNull().default(0),
		discountPaise: integer('discount_paise').notNull().default(0),
		totalPaise: integer('total_paise').notNull().default(0),
		validUntil: text('valid_until'),
		notes: text('notes'),
		pdfR2Key: text('pdf_r2_key'),
		convertedInvoiceId: text('converted_invoice_id'),
		createdBy: text('created_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('quotations_number_unique').on(t.quoteNumber),
		index('quotations_customer_idx').on(t.customerId),
		index('quotations_status_idx').on(t.status)
	]
);

export const quotationItems = sqliteTable(
	'quotation_items',
	{
		id: text('id').primaryKey(),
		quotationId: text('quotation_id')
			.notNull()
			.references(() => quotations.id, { onDelete: 'cascade' }),
		serviceId: text('service_id').references(() => services.id, { onDelete: 'set null' }),
		materialId: text('material_id').references(() => materials.id, { onDelete: 'set null' }),
		description: text('description').notNull(),
		dimensionsText: text('dimensions_text'),
		quantity: real('quantity').notNull().default(1),
		unit: text('unit').notNull().default('sqft'),
		unitPricePaise: integer('unit_price_paise').notNull().default(0),
		lineTotalPaise: integer('line_total_paise').notNull().default(0)
	},
	(t) => [index('quotation_items_quotation_idx').on(t.quotationId)]
);

export const invoiceSequences = sqliteTable('invoice_sequences', {
	financialYear: text('financial_year').primaryKey(), // e.g. "2026-27"
	lastNumber: integer('last_number').notNull().default(0),
	updatedAt: text('updated_at').notNull().default(nowIso)
});

export const invoices = sqliteTable(
	'invoices',
	{
		id: text('id').primaryKey(),
		invoiceNumber: text('invoice_number'), // NULL while draft; WP/YYYY-YY/XXXX on issue
		customerId: text('customer_id')
			.notNull()
			.references(() => customers.id, { onDelete: 'restrict' }),
		customerSnapshotJson: text('customer_snapshot_json'),
		businessSnapshotJson: text('business_snapshot_json'),
		quotationId: text('quotation_id').references(() => quotations.id, { onDelete: 'set null' }),
		status: text('status').notNull().default('draft'),
		issueDate: text('issue_date'),
		dueDate: text('due_date'),
		subtotalPaise: integer('subtotal_paise').notNull().default(0),
		discountPaise: integer('discount_paise').notNull().default(0),
		totalPaise: integer('total_paise').notNull().default(0),
		paidPaise: integer('paid_paise').notNull().default(0),
		balancePaise: integer('balance_paise').notNull().default(0),
		notes: text('notes'),
		pdfR2Key: text('pdf_r2_key'),
		cancelledReason: text('cancelled_reason'),
		issuedBy: text('issued_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('invoices_number_unique').on(t.invoiceNumber),
		index('invoices_customer_idx').on(t.customerId),
		index('invoices_status_idx').on(t.status)
	]
);

export const invoiceItems = sqliteTable(
	'invoice_items',
	{
		id: text('id').primaryKey(),
		invoiceId: text('invoice_id')
			.notNull()
			.references(() => invoices.id, { onDelete: 'cascade' }),
		description: text('description').notNull(),
		dimensionsText: text('dimensions_text'),
		quantity: real('quantity').notNull().default(1),
		unit: text('unit').notNull().default('sqft'),
		unitPricePaise: integer('unit_price_paise').notNull().default(0),
		lineTotalPaise: integer('line_total_paise').notNull().default(0)
	},
	(t) => [index('invoice_items_invoice_idx').on(t.invoiceId)]
);

export const creditNotes = sqliteTable(
	'credit_notes',
	{
		id: text('id').primaryKey(),
		creditNoteNumber: text('credit_note_number').notNull(),
		invoiceId: text('invoice_id')
			.notNull()
			.references(() => invoices.id, { onDelete: 'restrict' }),
		amountPaise: integer('amount_paise').notNull(),
		reason: text('reason').notNull(),
		issuedBy: text('issued_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('credit_notes_number_unique').on(t.creditNoteNumber)]
);

// ============================================================================
// 5. FINANCE & PAYMENTS
// ============================================================================

export const financialAccounts = sqliteTable('financial_accounts', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	type: text('type').notNull(), // cash | bank | upi
	openingBalancePaise: integer('opening_balance_paise').notNull().default(0),
	isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
	createdAt: text('created_at').notNull().default(nowIso)
});

export const payments = sqliteTable(
	'payments',
	{
		id: text('id').primaryKey(),
		receiptNumber: text('receipt_number').notNull(),
		customerId: text('customer_id')
			.notNull()
			.references(() => customers.id, { onDelete: 'restrict' }),
		accountId: text('account_id')
			.notNull()
			.references(() => financialAccounts.id, { onDelete: 'restrict' }),
		method: text('method').notNull(), // cash | upi | bank_transfer | other
		amountPaise: integer('amount_paise').notNull(),
		reference: text('reference'),
		paymentDate: text('payment_date').notNull(),
		idempotencyKey: text('idempotency_key').notNull(),
		status: text('status').notNull().default('completed'), // completed | refunded
		notes: text('notes'),
		pdfR2Key: text('pdf_r2_key'),
		createdBy: text('created_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('payments_receipt_unique').on(t.receiptNumber),
		uniqueIndex('payments_idempotency_unique').on(t.idempotencyKey),
		index('payments_customer_idx').on(t.customerId)
	]
);

export const paymentAllocations = sqliteTable(
	'payment_allocations',
	{
		id: text('id').primaryKey(),
		paymentId: text('payment_id')
			.notNull()
			.references(() => payments.id, { onDelete: 'cascade' }),
		invoiceId: text('invoice_id')
			.notNull()
			.references(() => invoices.id, { onDelete: 'restrict' }),
		amountPaise: integer('amount_paise').notNull(),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		index('payment_allocations_payment_idx').on(t.paymentId),
		index('payment_allocations_invoice_idx').on(t.invoiceId)
	]
);

export const expenseCategories = sqliteTable(
	'expense_categories',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('expense_categories_name_unique').on(t.name)]
);

export const expenses = sqliteTable(
	'expenses',
	{
		id: text('id').primaryKey(),
		categoryId: text('category_id')
			.notNull()
			.references(() => expenseCategories.id, { onDelete: 'restrict' }),
		accountId: text('account_id')
			.notNull()
			.references(() => financialAccounts.id, { onDelete: 'restrict' }),
		amountPaise: integer('amount_paise').notNull(),
		vendorName: text('vendor_name'),
		expenseDate: text('expense_date').notNull(),
		notes: text('notes'),
		attachmentR2Key: text('attachment_r2_key'),
		createdBy: text('created_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [index('expenses_date_idx').on(t.expenseDate)]
);

export const financialTransactions = sqliteTable(
	'financial_transactions',
	{
		id: text('id').primaryKey(),
		accountId: text('account_id')
			.notNull()
			.references(() => financialAccounts.id, { onDelete: 'restrict' }),
		direction: text('direction').notNull(), // in | out
		amountPaise: integer('amount_paise').notNull(),
		sourceType: text('source_type').notNull(), // payment | expense | transfer | supplier_payment | refund
		sourceId: text('source_id').notNull(),
		occurredAt: text('occurred_at').notNull(),
		notes: text('notes'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		index('financial_transactions_account_idx').on(t.accountId),
		index('financial_transactions_occurred_idx').on(t.occurredAt)
	]
);

// ============================================================================
// 6. INVENTORY & PROCUREMENT
// ============================================================================

export const suppliers = sqliteTable('suppliers', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	phone: text('phone'),
	email: text('email'),
	address: text('address'),
	notes: text('notes'),
	createdAt: text('created_at').notNull().default(nowIso),
	updatedAt: text('updated_at').notNull().default(nowIso)
});

export const purchases = sqliteTable(
	'purchases',
	{
		id: text('id').primaryKey(),
		purchaseNumber: text('purchase_number').notNull(),
		supplierId: text('supplier_id')
			.notNull()
			.references(() => suppliers.id, { onDelete: 'restrict' }),
		purchaseDate: text('purchase_date').notNull(),
		subtotalPaise: integer('subtotal_paise').notNull().default(0),
		additionalCostPaise: integer('additional_cost_paise').notNull().default(0),
		totalPaise: integer('total_paise').notNull().default(0),
		paymentStatus: text('payment_status').notNull().default('unpaid'),
		stockReceivedAt: text('stock_received_at'),
		idempotencyKey: text('idempotency_key').notNull(),
		pdfR2Key: text('pdf_r2_key'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('purchases_number_unique').on(t.purchaseNumber),
		uniqueIndex('purchases_idempotency_unique').on(t.idempotencyKey)
	]
);

export const purchaseItems = sqliteTable(
	'purchase_items',
	{
		id: text('id').primaryKey(),
		purchaseId: text('purchase_id')
			.notNull()
			.references(() => purchases.id, { onDelete: 'cascade' }),
		materialId: text('material_id')
			.notNull()
			.references(() => materials.id, { onDelete: 'restrict' }),
		quantity: real('quantity').notNull(),
		unitCostPaise: integer('unit_cost_paise').notNull(),
		lineTotalPaise: integer('line_total_paise').notNull()
	},
	(t) => [index('purchase_items_purchase_idx').on(t.purchaseId)]
);

export const stockLocations = sqliteTable('stock_locations', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	isDefault: integer('is_default', { mode: 'boolean' }).notNull().default(false),
	createdAt: text('created_at').notNull().default(nowIso)
});

export const stockBalances = sqliteTable(
	'stock_balances',
	{
		materialId: text('material_id')
			.notNull()
			.references(() => materials.id, { onDelete: 'restrict' }),
		locationId: text('location_id')
			.notNull()
			.references(() => stockLocations.id, { onDelete: 'restrict' }),
		quantity: real('quantity').notNull().default(0),
		avgCostPaise: integer('avg_cost_paise').notNull().default(0),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [primaryKey({ columns: [t.materialId, t.locationId] })]
);

export const stockMovements = sqliteTable(
	'stock_movements',
	{
		id: text('id').primaryKey(),
		materialId: text('material_id')
			.notNull()
			.references(() => materials.id, { onDelete: 'restrict' }),
		locationId: text('location_id')
			.notNull()
			.references(() => stockLocations.id, { onDelete: 'restrict' }),
		movementType: text('movement_type').notNull(), // PURCHASE_IN | PROJECT_OUT | ADJUSTMENT_IN | ADJUSTMENT_OUT | RETURN_IN | DAMAGE_OUT
		quantityDelta: real('quantity_delta').notNull(),
		unitCostPaise: integer('unit_cost_paise').notNull().default(0),
		referenceType: text('reference_type'),
		referenceId: text('reference_id'),
		idempotencyKey: text('idempotency_key').notNull(),
		notes: text('notes'),
		createdBy: text('created_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		uniqueIndex('stock_movements_idempotency_unique').on(t.idempotencyKey),
		index('stock_movements_material_idx').on(t.materialId)
	]
);

// ============================================================================
// 7. PROJECTS, PORTFOLIO & AUDIT
// ============================================================================

export const projects = sqliteTable(
	'projects',
	{
		id: text('id').primaryKey(),
		customerId: text('customer_id')
			.notNull()
			.references(() => customers.id, { onDelete: 'restrict' }),
		quotationId: text('quotation_id').references(() => quotations.id, { onDelete: 'set null' }),
		name: text('name').notNull(),
		description: text('description'),
		status: text('status').notNull().default('enquiry'),
		labourCostPaise: integer('labour_cost_paise').notNull().default(0),
		otherCostPaise: integer('other_cost_paise').notNull().default(0),
		startDate: text('start_date'),
		expectedDeliveryDate: text('expected_delivery_date'),
		actualDeliveryDate: text('actual_delivery_date'),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [index('projects_customer_idx').on(t.customerId), index('projects_status_idx').on(t.status)]
);

export const projectMaterials = sqliteTable(
	'project_materials',
	{
		id: text('id').primaryKey(),
		projectId: text('project_id')
			.notNull()
			.references(() => projects.id, { onDelete: 'cascade' }),
		materialId: text('material_id')
			.notNull()
			.references(() => materials.id, { onDelete: 'restrict' }),
		quantity: real('quantity').notNull(),
		unitCostPaise: integer('unit_cost_paise').notNull().default(0),
		stockMovementId: text('stock_movement_id').references(() => stockMovements.id, {
			onDelete: 'set null'
		}),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [index('project_materials_project_idx').on(t.projectId)]
);

export const portfolioProjects = sqliteTable(
	'portfolio_projects',
	{
		id: text('id').primaryKey(),
		title: text('title').notNull(),
		slug: text('slug').notNull(),
		description: text('description'),
		categoryId: text('category_id').references(() => categories.id, { onDelete: 'set null' }),
		materialId: text('material_id').references(() => materials.id, { onDelete: 'set null' }),
		isFeatured: integer('is_featured', { mode: 'boolean' }).notNull().default(false),
		isPublished: integer('is_published', { mode: 'boolean' }).notNull().default(false),
		createdAt: text('created_at').notNull().default(nowIso),
		updatedAt: text('updated_at').notNull().default(nowIso)
	},
	(t) => [uniqueIndex('portfolio_projects_slug_unique').on(t.slug)]
);

export const portfolioImages = sqliteTable(
	'portfolio_images',
	{
		id: text('id').primaryKey(),
		portfolioProjectId: text('portfolio_project_id')
			.notNull()
			.references(() => portfolioProjects.id, { onDelete: 'cascade' }),
		r2Key: text('r2_key').notNull(),
		altText: text('alt_text'),
		sortOrder: integer('sort_order').notNull().default(0),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [index('portfolio_images_project_idx').on(t.portfolioProjectId)]
);

export const auditLogs = sqliteTable(
	'audit_logs',
	{
		id: text('id').primaryKey(),
		userId: text('user_id').references(() => users.id, { onDelete: 'set null' }),
		action: text('action').notNull(),
		entityType: text('entity_type').notNull(),
		entityId: text('entity_id').notNull(),
		metadataJson: text('metadata_json'),
		ipAddress: text('ip_address'),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [
		index('audit_logs_entity_idx').on(t.entityType, t.entityId),
		index('audit_logs_created_idx').on(t.createdAt)
	]
);

export const attachments = sqliteTable(
	'attachments',
	{
		id: text('id').primaryKey(),
		entityType: text('entity_type').notNull(),
		entityId: text('entity_id').notNull(),
		r2Key: text('r2_key').notNull(),
		filename: text('filename').notNull(),
		mimeType: text('mime_type').notNull(),
		sizeBytes: integer('size_bytes').notNull(),
		uploadedBy: text('uploaded_by').references(() => users.id, { onDelete: 'set null' }),
		createdAt: text('created_at').notNull().default(nowIso)
	},
	(t) => [index('attachments_entity_idx').on(t.entityType, t.entityId)]
);
