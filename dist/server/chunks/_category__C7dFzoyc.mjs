import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { t as $$NotFoundSection } from "./NotFoundSection_DBebimLt.mjs";
import { n as categoryLabel } from "./BlogCard_DewJJHqX.mjs";
import { t as BlogListing } from "./BlogListing_CqrQtnVQ.mjs";
import { a as getAuthors, g as searchArticles } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
import { t as ARTICLE_CATEGORIES } from "./validators_CwIzsvQi.mjs";
// src/pages/blog/category/[category].astro
var _category__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Category,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Category = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Category;
	const category = Astro.params.category ?? "";
	const isCategory = (c) => ARTICLE_CATEGORIES.includes(c);
	const valid = isCategory(category);
	if (!valid) Astro.response.status = 404;
	const q = Astro.url.searchParams.get("q") ?? void 0;
	const pageStr = Astro.url.searchParams.get("page");
	const page = Number(pageStr) || 1;
	const [baseMeta, searchRes, authors] = valid ? await Promise.all([
		buildMetadata({
			path: `/blog/category/${category}`,
			title: `${categoryLabel(category)} | Health Articles`,
			description: `Educational health articles about ${categoryLabel(category).toLowerCase()} from Homeo-Healing.`
		}),
		searchArticles({
			q,
			category,
			page
		}).catch(() => ({
			items: [],
			total: 0,
			pages: 1,
			page: 1
		})),
		getAuthors().catch(() => [])
	]) : [
		{
			title: "Not found",
			description: "Category not found.",
			canonical: `${SITE_URL}/blog/category/${category}`,
			type: "website",
			noIndex: true
		},
		{
			items: [],
			total: 0,
			pages: 1,
			page: 1
		},
		[]
	];
	const meta = valid && (q || pageStr && pageStr !== "1") ? {
		...baseMeta,
		noIndex: true
	} : baseMeta;
	const authorNames = Object.fromEntries(authors.map((a) => [a.slug, a.name]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${!valid ? renderTemplate`${renderComponent($$result, "NotFoundSection", $$NotFoundSection, {})}` : renderTemplate`${renderComponent($$result, "BlogListing", BlogListing, {
		"category": category,
		"q": q,
		"items": searchRes.items,
		"total": searchRes.total,
		"pages": searchRes.pages,
		"current": searchRes.page,
		"authorNames": authorNames
	})}`}` })}`;
}, "/src/pages/blog/category/[category].astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/blog/category/[category].astro";
var $$url = "/blog/category/[category]";
// \0virtual:astro:page:src/pages/blog/category/[category]@_@astro
var page = () => _category__exports;
export { page };
