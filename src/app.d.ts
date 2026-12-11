import type { D1Database, ExecutionContext, R2Bucket, CacheStorage } from '@cloudflare/workers-types';

declare global {
	namespace App {
		interface Locals {
			user: {
				id: string;
				email: string;
				name: string;
				roles: string[];
			} | null;
			sessionId: string | null;
			isAdminSubdomain: boolean;
		}

		interface Platform {
			env: {
				DB: D1Database;
				BUCKET: R2Bucket;
				ENVIRONMENT?: string;
				PUBLIC_SITE_URL?: string;
				SESSION_SECRET?: string;
			};
			ctx: ExecutionContext;
			caches: CacheStorage;
		}
	}
}

export {};
