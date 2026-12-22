import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, f as renderTemplate, i as Fragment, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { ShieldCheck } from "lucide-react";
import { a as jsonLdString, g as createComponent, i as buildMetadata, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { t as $$NotFoundSection } from "./NotFoundSection_DBebimLt.mjs";
import { n as categoryLabel, r as formatDate, t as BlogCard } from "./BlogCard_DewJJHqX.mjs";
import { t as Richtext } from "./Richtext_BbIjN7Ws.mjs";
import { a as MediaImage, n as Disclaimer, o as PageHero, r as EmergencyNotice } from "./ui_CoPrkPLZ.mjs";
import { a as getAuthors, f as getSettings, n as defaultSettings, r as getArticle, u as getRelatedArticles } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/pages/blog/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = Astro.params.slug ?? "";
	const a = await getArticle(slug).catch(() => null);
	if (!a) Astro.response.status = 404;
	const meta = a ? await buildMetadata({
		path: `/blog/${a.slug}`,
		title: a.seoTitle || a.title,
		description: a.seoDescription || a.excerpt,
		image: a.image || void 0,
		type: "article"
	}) : {
		title: "Article not found",
		description: "Requested article was not found.",
		canonical: `${SITE_URL}/blog/${slug}`,
		type: "article",
		noIndex: true
	};
	const [settings, authors, related] = a ? await Promise.all([
		getSettings().catch(() => defaultSettings),
		getAuthors().catch(() => []),
		getRelatedArticles(a).catch(() => [])
	]) : [
		defaultSettings,
		[],
		[]
	];
	const bySlug = new Map(authors.map((x) => [x.slug, x]));
	const author = a ? bySlug.get(a.authorSlug) : void 0;
	const reviewer = a ? bySlug.get(a.reviewerSlug) : void 0;
	const isHealth = a ? a.category !== "clinic-news" : true;
	const abs = (u) => u.startsWith("http") ? u : `${SITE_URL}${u}`;
	const person = (p) => p ? {
		"@type": "Person",
		name: p.name,
		...p.credentials && { jobTitle: p.credentials }
	} : void 0;
	const jsonLd = a ? [{
		"@context": "https://schema.org",
		"@type": isHealth ? "MedicalWebPage" : "Article",
		headline: a.title,
		description: a.excerpt,
		...a.image && { image: abs(a.image) },
		...a.publishedAt && { datePublished: a.publishedAt },
		dateModified: a.updatedAt,
		author: person(author) ?? {
			"@type": "Organization",
			name: settings.clinicName || "Dr. Neeta's Homeo Health Care"
		},
		...reviewer && {
			reviewedBy: person(reviewer),
			lastReviewed: a.reviewedAt
		},
		publisher: {
			"@type": "Organization",
			name: settings.clinicName || "Dr. Neeta's Homeo Health Care"
		},
		mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`
	}, breadcrumbJsonLd([
		{
			name: "Home",
			path: "/"
		},
		{
			name: "Articles",
			path: "/blog"
		},
		{
			name: a.title,
			path: `/blog/${a.slug}`
		}
	])] : [];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${!a ? renderTemplate`${renderComponent($$result, "NotFoundSection", $$NotFoundSection, {})}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": a.category ? categoryLabel(a.category) : "Article",
		"title": a.title,
		"intro": a.excerpt,
		"crumbs": [
			{
				label: "Articles",
				href: "/blog"
			},
			...a.category ? [{
				label: categoryLabel(a.category),
				href: `/blog/category/${a.category}`
			}] : [],
			{ label: a.title }
		],
		"bannerImage": "/gallery/hero-homeo-apothecary.webp"
	})}${maybeRenderHead($$result)}<article class="section"><div class="wrap-narrow space-y-10"><div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-sage-200 pb-6 text-sm text-ink-soft">${author && renderTemplate`<span class="flex items-center gap-3">${author.photo && renderTemplate`<span class="relative size-10 overflow-hidden rounded-full bg-sage-100"><img${addAttribute(author.photo, "src")} alt="" class="size-full object-cover"></span>`}<span>By <strong class="font-semibold text-forest-800">${author.name}</strong>${author.credentials && `, ${author.credentials}`}</span></span>`}${a.publishedAt && renderTemplate`<time${addAttribute(a.publishedAt, "datetime")}>${formatDate(a.publishedAt)}</time>`}</div>${isHealth && reviewer && renderTemplate`<p class="flex gap-3 rounded-2xl bg-sage-50 p-4 text-sm text-forest-800">${renderComponent($$result, "ShieldCheck", ShieldCheck, {
		"className": "mt-0.5 size-5 shrink-0 text-forest-600",
		"aria-hidden": "true"
	})}<span>Medically reviewed by <strong>${reviewer.name}</strong>${reviewer.credentials && `, ${reviewer.credentials}`}${a.reviewedAt && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${" "}on <time${addAttribute(a.reviewedAt, "datetime")}>${formatDate(a.reviewedAt)}</time>` })}`}.</span></p>`}${a.image && renderTemplate`<div class="relative aspect-[16/9] overflow-hidden rounded-3xl">${renderComponent($$result, "MediaImage", MediaImage, {
		"src": a.image,
		"alt": a.imageAlt,
		"priority": true,
		"className": "absolute inset-0",
		"sizes": "(min-width:768px) 46rem, 100vw"
	})}</div>`}${renderComponent($$result, "Richtext", Richtext, { "text": a.body })}${a.tags?.length > 0 && renderTemplate`<ul class="flex flex-wrap gap-2" aria-label="Tags">${a.tags.map((t) => renderTemplate`<li><a${addAttribute(`/blog?q=${encodeURIComponent(t)}`, "href")} class="rounded-full bg-sage-100 px-3 py-1.5 text-sm text-forest-800 hover:bg-sage-200">#${t}</a></li>`)}</ul>`}${isHealth && renderTemplate`${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}`}${renderComponent($$result, "Disclaimer", Disclaimer, {})}</div></article>${related.length > 0 && renderTemplate`<section class="section bg-sage-50" aria-labelledby="related-heading"><div class="wrap"><h2 id="related-heading" data-split class="text-[clamp(1.75rem,3.5vw,2.5rem)] font-normal">Related articles</h2><ul class="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">${related.map((r) => renderTemplate`<li data-reveal>${renderComponent($$result, "BlogCard", BlogCard, {
		"a": r,
		"authorName": bySlug.get(r.authorSlug)?.name
	})}</li>`)}</ul></div></section>`}<script type="application/ld+json">${unescapeHTML(jsonLdString(jsonLd))}<\/script>` })}`}` })}`;
}, "/src/pages/blog/[slug].astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/blog/[slug].astro";
var $$url = "/blog/[slug]";
// \0virtual:astro:page:src/pages/blog/[slug]@_@astro
var page = () => _slug__exports;
export { page };
