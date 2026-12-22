import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { randomBytes } from "node:crypto";
import { a as readJson, i as rateLimit, n as handle, r as ok, t as clientIp } from "./api_DCKr90RQ.mjs";
import { u as appointmentSchema } from "./validators_CwIzsvQi.mjs";
// src/pages/api/appointments.ts
var appointments_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
/** Short, unambiguous reference (no 0/O/1/I), e.g. HH-261120-7K4Q. */
function makeReference() {
	const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
	const bytes = randomBytes(4);
	const tail = Array.from(bytes, (b) => alphabet[b % 32]).join("");
	const d = /* @__PURE__ */ new Date();
	return `HH-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${tail}`;
}
var POST = ({ request }) => {
	return handle(async () => {
		rateLimit(`appt:${clientIp(request)}`, 10, 9e5);
		appointmentSchema.parse(await readJson(request));
		const reference = makeReference();
		return ok({
			ok: true,
			reference
		}, 201);
	});
};
var GET = () => {
	return handle(async () => {
		return ok({ ok: true });
	});
};
// \0virtual:astro:page:src/pages/api/appointments@_@ts
var page = () => appointments_exports;
export { page };
