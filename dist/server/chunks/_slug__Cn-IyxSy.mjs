import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, i as Fragment, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { TriangleAlert } from "lucide-react";
import { a as jsonLdString, g as createComponent, i as buildMetadata, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { t as $$NotFoundSection } from "./NotFoundSection_DBebimLt.mjs";
import { t as Richtext } from "./Richtext_BbIjN7Ws.mjs";
import { n as Disclaimer, o as PageHero, r as EmergencyNotice } from "./ui_CoPrkPLZ.mjs";
import { o as getCondition } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/pages/health-conditions/[slug].astro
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
	const c = await getCondition(slug).catch(() => null);
	if (!c) Astro.response.status = 404;
	const meta = c ? await buildMetadata({
		path: `/health-conditions/${c.slug}`,
		title: c.seoTitle || c.title,
		description: c.seoDescription || c.summary
	}) : {
		title: "Not found",
		description: "Requested health condition was not found.",
		canonical: `${SITE_URL}/health-conditions/${slug}`,
		type: "website",
		noIndex: true
	};
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${!c ? renderTemplate`${renderComponent($$result, "NotFoundSection", $$NotFoundSection, {})}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Health condition",
		"title": c.title,
		"intro": c.summary,
		"crumbs": [{
			label: "Health Conditions",
			href: "/health-conditions"
		}, { label: c.title }],
		"bannerImage": "/gallery/hero-homeo-dropper.webp"
	})}${maybeRenderHead($$result)}<section class="section"><div class="wrap-narrow space-y-10"><aside class="flex gap-4 rounded-3xl border border-beige-300 bg-beige-100 p-6">${renderComponent($$result, "TriangleAlert", TriangleAlert, {
		"className": "mt-1 size-6 shrink-0 text-forest-700",
		"aria-hidden": "true"
	})}<div><h2 class="text-xl font-normal">See a doctor first if&hellip;</h2><p class="mt-2 text-ink-soft">${c.seeDoctorFirst}</p></div></aside>${renderComponent($$result, "Richtext", Richtext, { "text": c.body })}${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}${renderComponent($$result, "Disclaimer", Disclaimer, {})}<a href="/book-appointment" class="btn btn-primary">Request an appointment</a></div></section><script type="application/ld+json">${unescapeHTML(jsonLdString(breadcrumbJsonLd([
		{
			name: "Home",
			path: "/"
		},
		{
			name: "Health Conditions",
			path: "/health-conditions"
		},
		{
			name: c.title,
			path: `/health-conditions/${c.slug}`
		}
	])))}<\/script>` })}`}` })}`;
}, "/src/pages/health-conditions/[slug].astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/health-conditions/[slug].astro";
var $$url = "/health-conditions/[slug]";
// \0virtual:astro:page:src/pages/health-conditions/[slug]@_@astro
var page = () => _slug__exports;
export { page };
