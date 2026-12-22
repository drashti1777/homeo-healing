import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { h as getTreatments, i as getArticles, s as getConditions } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var STATIC = [
	"",
	"/about",
	"/about-homeopathy",
	"/treatments",
	"/health-conditions",
	"/gallery",
	"/blog",
	"/faq",
	"/contact",
	"/book-appointment",
	"/privacy-policy",
	"/terms-and-conditions",
	"/medical-disclaimer"
];
var xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var GET = async () => {
	const entries = STATIC.map((p) => ({
		loc: `${SITE_URL}${p}`,
		changefreq: p === "" ? "weekly" : "monthly",
		priority: p === "" ? 1 : .7
	}));
	try {
		const [treatments, conditions, articles] = await Promise.all([
			getTreatments(),
			getConditions(),
			getArticles()
		]);
		for (const t of treatments) entries.push({
			loc: `${SITE_URL}/treatments/${t.slug}`,
			lastmod: t.updatedAt,
			priority: .7
		});
		for (const c of conditions) entries.push({
			loc: `${SITE_URL}/health-conditions/${c.slug}`,
			lastmod: c.updatedAt,
			priority: .6
		});
		for (const a of articles) entries.push({
			loc: `${SITE_URL}/blog/${a.slug}`,
			lastmod: a.updatedAt,
			priority: .6
		});
		for (const c of new Set(articles.map((a) => a.category).filter(Boolean))) entries.push({
			loc: `${SITE_URL}/blog/category/${c}`,
			priority: .5
		});
	} catch (err) {
		console.error("[sitemap] dynamic entries unavailable", err);
	}
	const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.map((e) => {
		const parts = [`<loc>${xmlEscape(e.loc)}</loc>`];
		if (e.lastmod) parts.push(`<lastmod>${xmlEscape(e.lastmod)}</lastmod>`);
		if (e.changefreq) parts.push(`<changefreq>${xmlEscape(e.changefreq)}</changefreq>`);
		if (e.priority !== void 0) parts.push(`<priority>${e.priority}</priority>`);
		return `<url>${parts.join("")}</url>`;
	}).join("")}</urlset>`;
	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
export { page };
