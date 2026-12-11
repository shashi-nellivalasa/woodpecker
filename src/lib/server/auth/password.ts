const ITERATIONS = 100_000;
const KEY_LENGTH_BITS = 256;

function toBase64(bytes: Uint8Array): string {
	let bin = '';
	for (const b of bytes) bin += String.fromCharCode(b);
	return btoa(bin);
}

function fromBase64(b64: string): Uint8Array {
	const bin = atob(b64);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) {
		diff |= a[i] ^ b[i];
	}
	return diff === 0;
}

async function derivePbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
	const enc = new TextEncoder();
	const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
		'deriveBits'
	]);
	const bits = await crypto.subtle.deriveBits(
		{
			name: 'PBKDF2',
			salt: salt as BufferSource,
			iterations,
			hash: 'SHA-256'
		},
		keyMaterial,
		KEY_LENGTH_BITS
	);
	return new Uint8Array(bits);
}

/**
 * Workers-compatible password hashing using Web Crypto PBKDF2-SHA256.
 */
export async function hashPassword(password: string): Promise<string> {
	const salt = crypto.getRandomValues(new Uint8Array(16));
	const derived = await derivePbkdf2(password, salt, ITERATIONS);
	return `pbkdf2_sha256$${ITERATIONS}$${toBase64(salt)}$${toBase64(derived)}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
	const parts = storedHash.split('$');
	if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') return false;
	const iterations = Number.parseInt(parts[1], 10);
	if (!Number.isFinite(iterations) || iterations < 10_000) return false;

	try {
		const salt = fromBase64(parts[2]);
		const expected = fromBase64(parts[3]);
		const actual = await derivePbkdf2(password, salt, iterations);
		return timingSafeEqual(actual, expected);
	} catch {
		return false;
	}
}
