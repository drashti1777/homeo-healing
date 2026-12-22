import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { ArrowRight } from "lucide-react";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { i as EmptyState, n as Disclaimer, o as PageHero, r as EmergencyNotice } from "./ui_CoPrkPLZ.mjs";
import { s as getConditions } from "./data_DEb0H6Mm.mjs";
// src/pages/health-conditions/index.astro
var health_conditions_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [meta, conditions] = await Promise.all([buildMetadata({
		path: "/health-conditions",
		title: "Health Conditions We Discuss",
		description: "Educational overviews of common health concerns discussed at Dr. Neeta's Homeo Health Care, including when to see a doctor first."
	}), getConditions().catch(() => [])]);
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Health conditions",
		"title": "Concerns people ask us about",
		"intro": "These pages are educational. They are not a diagnosis and do not claim that homeopathy cures any condition.",
		"crumbs": [{ label: "Health Conditions" }],
		"bannerImage": "/gallery/hero-homeo-dropper.webp"
	})}${maybeRenderHead($$result)}<section class="section"><div class="wrap space-y-12">${conditions.length === 0 ? renderTemplate`${renderComponent($$result, "EmptyState", EmptyState, {
		"title": "Information is being prepared",
		"text": "Health condition overviews will appear here soon. Please contact the clinic if you have a question.",
		"action": {
			href: "/contact",
			label: "Contact the clinic"
		}
	})}` : renderTemplate`<ul class="divide-y divide-sage-200 border-y border-sage-200">${conditions.map((c) => renderTemplate`<li data-reveal><a${addAttribute(`/health-conditions/${c.slug}`, "href")} class="group flex items-center justify-between gap-6 py-7"><span><span class="block font-serif text-3xl text-forest-800">${c.title}</span><span class="mt-1 block max-w-2xl text-ink-soft">${c.summary}</span></span>${renderComponent($$result, "ArrowRight", ArrowRight, {
		"className": "size-6 shrink-0 text-forest-600 transition-transform duration-500 group-hover:translate-x-2",
		"aria-hidden": "true"
	})}</a></li>`)}</ul>`}${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}${renderComponent($$result, "Disclaimer", Disclaimer, {})}</div></section>` })}`;
}, "/src/pages/health-conditions/index.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/health-conditions/index.astro";
var $$url = "/health-conditions";
// \0virtual:astro:page:src/pages/health-conditions/index@_@astro
var page = () => health_conditions_exports;
export { page };
