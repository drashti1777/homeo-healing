import { ZodError } from "zod";
// src/lib/api.ts
var HttpError = class extends Error {
	status;
	details;
	constructor(status, message, details) {
		super(message);
		this.status = status;
		this.details = details;
	}
};
var ok = (data, status = 200) => Response.json(data, { status });
async function handle(fn) {
	try {
		return await fn();
	} catch (err) {
		if (err instanceof HttpError) return Response.json({
			error: err.message,
			details: err.details
		}, { status: err.status });
		if (err instanceof ZodError) return Response.json({
			error: "Please check the highlighted fields.",
			details: err.issues.map((i) => ({
				path: i.path.join("."),
				message: i.message
			}))
		}, { status: 400 });
		if (typeof err === "object" && err && "code" in err && err.code === 11e3) return Response.json({ error: "A record with this value already exists (slug, email or path must be unique)." }, { status: 409 });
		console.error("[api]", err);
		return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
	}
}
/** Parses a JSON body (max 100 KB) and rejects non-JSON requests. */
async function readJson(req) {
	if (!req.headers.get("content-type")?.includes("application/json")) throw new HttpError(415, "Expected application/json");
	const text = await req.text();
	if (text.length > 1e5) throw new HttpError(413, "Request too large");
	try {
		return JSON.parse(text);
	} catch {
		throw new HttpError(400, "Invalid JSON");
	}
}
function clientIp(req) {
	return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
/** Minimal in-memory limiter. Use a shared store (Redis) if you run several instances. */
var hits = /* @__PURE__ */ new Map();
function rateLimit(key, limit, windowMs) {
	const now = Date.now();
	const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
	if (recent.length >= limit) {
		hits.set(key, recent);
		throw new HttpError(429, "Too many requests. Please wait a few minutes and try again.");
	}
	recent.push(now);
	hits.set(key, recent);
	if (hits.size > 5e3) {
		for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
	}
}
export { readJson as a, rateLimit as i, handle as n, ok as r, clientIp as t };
