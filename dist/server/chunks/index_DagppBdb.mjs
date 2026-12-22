import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { t as BlogListing } from "./BlogListing_CqrQtnVQ.mjs";
import { a as getAuthors, g as searchArticles } from "./data_DEb0H6Mm.mjs";
// src/pages/blog/index.astro
var blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const q = Astro.url.searchParams.get("q") ?? void 0;
	const pageStr = Astro.url.searchParams.get("page");
	const page = Number(pageStr) || 1;
	const [baseMeta, searchRes, authors] = await Promise.all([
		buildMetadata({
			path: "/blog",
			title: "Health Articles",
			description: "Educational health articles from Homeo-Healing. Medically reviewed information that does not replace advice from your doctor."
		}),
		searchArticles({
			q,
			page
		}).catch(() => ({
			items: [],
			total: 0,
			pages: 1,
			page: 1
		})),
		getAuthors().catch(() => [])
	]);
	const meta = q || pageStr && pageStr !== "1" ? {
		...baseMeta,
		noIndex: true
	} : baseMeta;
	const authorNames = Object.fromEntries(authors.map((a) => [a.slug, a.name]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BlogListing", BlogListing, {
		"q": q,
		"items": searchRes.items,
		"total": searchRes.total,
		"pages": searchRes.pages,
		"current": searchRes.page,
		"authorNames": authorNames
	})}` })}`;
}, "/src/pages/blog/index.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/blog/index.astro";
var $$url = "/blog";
// \0virtual:astro:page:src/pages/blog/index@_@astro
var page = () => blog_exports;
export { page };
