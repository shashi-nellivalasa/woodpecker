import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '../../src/lib/server/auth/password';
import { hasPermission } from '../../src/lib/server/auth/rbac';
import { adminHref, isAdminHostname } from '../../src/lib/shared/constants/routing';
import { resolveDateRange } from '../../src/lib/server/services/dashboard.service';

describe('Phase 3 auth, RBAC, and subdomain routing', () => {
	it('hashes and verifies passwords with PBKDF2-SHA256', async () => {
		const hash = await hashPassword('Woodpecker#2026');
		expect(hash.startsWith('pbkdf2_sha256$')).toBe(true);
		expect(await verifyPassword('Woodpecker#2026', hash)).toBe(true);
		expect(await verifyPassword('wrong-password', hash)).toBe(false);
		expect(await verifyPassword('Woodpecker#2026', 'invalid-format')).toBe(false);
	});

	it('enforces RBAC role permissions', () => {
		expect(hasPermission(['Owner'], 'users.write')).toBe(true);
		expect(hasPermission(['Accountant'], 'finance.write')).toBe(true);
		expect(hasPermission(['Accountant'], 'users.write')).toBe(false);
		expect(hasPermission(['Inventory Manager'], 'inventory.write')).toBe(true);
		expect(hasPermission(['Inventory Manager'], 'sales.write')).toBe(false);
		expect(hasPermission(['Employee'], 'customers.view')).toBe(true);
		expect(hasPermission(['Employee'], 'customers.write')).toBe(false);
	});

	it('routes admin.woodpeckerhyd.in vs woodpeckerhyd.in cleanly', () => {
		expect(isAdminHostname('admin.woodpeckerhyd.in')).toBe(true);
		expect(isAdminHostname('admin.localhost')).toBe(true);
		expect(isAdminHostname('woodpeckerhyd.in')).toBe(false);
		expect(isAdminHostname('localhost')).toBe(false);

		expect(adminHref('/dashboard', true)).toBe('/dashboard');
		expect(adminHref('/admin/customers', true)).toBe('/customers');
		expect(adminHref('/dashboard', false)).toBe('/admin/dashboard');
	});

	it('resolves dashboard date presets', () => {
		const custom = resolveDateRange('custom', '2026-04-01', '2026-04-30');
		expect(custom.from).toBe('2026-04-01T00:00:00.000Z');
		expect(custom.to).toBe('2026-04-30T23:59:59.999Z');

		const fy = resolveDateRange('fy');
		expect(fy.preset).toBe('fy');
		expect(fy.from < fy.to).toBe(true);
	});
});
