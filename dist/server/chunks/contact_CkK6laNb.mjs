import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { a as readJson, i as rateLimit, n as handle, r as ok, t as clientIp } from "./api_DCKr90RQ.mjs";
import { d as contactSchema } from "./validators_CwIzsvQi.mjs";
// src/pages/api/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = ({ request }) => {
	return handle(async () => {
		rateLimit(`contact:${clientIp(request)}`, 10, 9e5);
		contactSchema.parse(await readJson(request));
		return ok({ ok: true }, 201);
	});
};
// \0virtual:astro:page:src/pages/api/contact@_@ts
var page = () => contact_exports;
export { page };
