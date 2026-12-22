import { U as defineMiddleware, t as sequence } from "./chunks/sequence_LtzdWDSZ.mjs";
// src/middleware.ts
/** Applies standard security headers (matching legacy next.config.ts) to all responses. */
var onRequest$1 = defineMiddleware(async (_context, next) => {
	const response = await next();
	const headers = new Headers(response.headers);
	headers.set("X-Content-Type-Options", "nosniff");
	headers.set("X-Frame-Options", "DENY");
	headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
