/**
 * Format integer paise into Indian Rupee display string (e.g. 25050 -> "₹250.50").
 */
export function formatPaise(paise: number): string {
	const safePaise = Math.trunc(Number.isFinite(paise) ? paise : 0);
	const sign = safePaise < 0 ? '-' : '';
	const abs = Math.abs(safePaise);
	const rupees = Math.floor(abs / 100);
	const rem = abs % 100;
	const formattedRupees = rupees.toLocaleString('en-IN');
	return `${sign}₹${formattedRupees}.${rem.toString().padStart(2, '0')}`;
}

/**
 * Format integer paise into whole-rupee display when paise is zero, otherwise 2 decimals.
 */
export function formatPaiseCompact(paise: number): string {
	const safePaise = Math.trunc(Number.isFinite(paise) ? paise : 0);
	if (safePaise % 100 === 0) {
		const sign = safePaise < 0 ? '-' : '';
		return `${sign}₹${Math.abs(safePaise / 100).toLocaleString('en-IN')}`;
	}
	return formatPaise(safePaise);
}
