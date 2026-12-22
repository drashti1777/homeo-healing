import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { n as env } from "./env_16tagyNi.mjs";
// src/pages/media/[name].ts
var _name__exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ params }) => {
	const name = params.name ?? "";
	if (!/^[a-f0-9]{24}\.webp$/.test(name)) return new Response("Not found", { status: 404 });
	try {
		const data = await readFile(path.join(path.resolve(env().UPLOAD_DIR), name));
		return new Response(new Uint8Array(data), { headers: {
			"Content-Type": "image/webp",
			"Cache-Control": "public, max-age=31536000, immutable",
			"X-Content-Type-Options": "nosniff"
		} });
	} catch {
		return new Response("Not found", { status: 404 });
	}
};
// \0virtual:astro:page:src/pages/media/[name]@_@ts
var page = () => _name__exports;
export { page };
