import { z } from "zod";
// src/lib/env.ts
var schema = z.object({
	MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
	AUTH_SECRET: z.string().min(32, "AUTH_SECRET must be at least 32 characters"),
	UPLOAD_DIR: z.string().default("./uploads")
});
var cached;
/** Server-only validated environment. Throws a clear error if misconfigured. */
function env() {
	cached ??= schema.parse(process.env);
	return cached;
}
var SITE_URL = (process.env.PUBLIC_SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:4321").replace(/\/$/, "");
export { env as n, SITE_URL as t };
