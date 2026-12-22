import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, l as HOMEOPATHY_SECTIONS, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { n as Disclaimer, o as PageHero, r as EmergencyNotice } from "./ui_CoPrkPLZ.mjs";
// src/pages/about-homeopathy.astro
var about_homeopathy_exports = /* @__PURE__ */ __exportAll({
	default: () => $$AboutHomeopathy,
	file: () => $$file,
	url: () => $$url
});
var $$AboutHomeopathy = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: "/about-homeopathy",
		title: "About Homeopathy: What It Is and What the Evidence Says",
		description: "A balanced, educational introduction to homeopathy: how it works in theory, what the scientific evidence says, and how to use it safely."
	});
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Educational guide",
		"title": "Understanding homeopathy",
		"intro": "A balanced overview of what homeopathy is, what research says, and how to use it safely alongside conventional care.",
		"crumbs": [{ label: "About Homeopathy" }],
		"bannerImage": "/gallery/hero-homeo-herbs.webp"
	})}${maybeRenderHead($$result)}<section class="section"><div class="wrap-narrow space-y-14">${HOMEOPATHY_SECTIONS.map((s) => renderTemplate`<article><h2 data-split class="text-[clamp(1.75rem,3.5vw,2.5rem)] font-normal">${s.title}</h2><div class="mt-5 space-y-4 text-lg text-ink-soft" data-reveal>${s.body.map((p) => renderTemplate`<p>${p}</p>`)}</div></article>`)}${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}${renderComponent($$result, "Disclaimer", Disclaimer, {})}<div class="flex flex-wrap gap-4" data-reveal><a href="/book-appointment" class="btn btn-primary">Request an appointment</a><a href="/faq" class="btn btn-ghost">Read the FAQ</a></div></div></section>` })}`;
}, "/src/pages/about-homeopathy.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/about-homeopathy.astro";
var $$url = "/about-homeopathy";
// \0virtual:astro:page:src/pages/about-homeopathy@_@astro
var page = () => about_homeopathy_exports;
export { page };
