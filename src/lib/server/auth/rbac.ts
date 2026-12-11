export type RoleName = 'Owner' | 'Accountant' | 'Inventory Manager' | 'Employee';

export type Permission =
	| 'dashboard.view'
	| 'customers.view'
	| 'customers.write'
	| 'enquiries.view'
	| 'enquiries.write'
	| 'sales.view'
	| 'sales.write'
	| 'finance.view'
	| 'finance.write'
	| 'inventory.view'
	| 'inventory.write'
	| 'projects.view'
	| 'projects.write'
	| 'portfolio.write'
	| 'settings.write'
	| 'users.write';

const ROLE_PERMISSIONS: Record<RoleName, Permission[] | ['*']> = {
	Owner: ['*'],
	Accountant: [
		'dashboard.view',
		'customers.view',
		'customers.write',
		'enquiries.view',
		'sales.view',
		'sales.write',
		'finance.view',
		'finance.write'
	],
	'Inventory Manager': [
		'dashboard.view',
		'inventory.view',
		'inventory.write',
		'projects.view'
	],
	Employee: ['dashboard.view', 'customers.view', 'enquiries.view', 'projects.view', 'projects.write']
};

export function hasPermission(userRoles: string[], permission: Permission): boolean {
	for (const role of userRoles) {
		const perms = ROLE_PERMISSIONS[role as RoleName];
		if (!perms) continue;
		if (perms[0] === '*' || (perms as Permission[]).includes(permission)) {
			return true;
		}
	}
	return false;
}
