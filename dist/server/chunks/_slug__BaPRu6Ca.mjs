import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, f as renderTemplate, i as Fragment, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import { a as jsonLdString, g as createComponent, i as buildMetadata, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { t as $$NotFoundSection } from "./NotFoundSection_DBebimLt.mjs";
import { t as Richtext } from "./Richtext_BbIjN7Ws.mjs";
import { t as TreatmentIcon } from "./TreatmentIcon_1ie3q3Va.mjs";
import { a as MediaImage, n as Disclaimer, o as PageHero, r as EmergencyNotice, t as BotanicalPlaceholder } from "./ui_CoPrkPLZ.mjs";
import { h as getTreatments, m as getTreatment } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
import { l as TREATMENT_GROUP_LABELS } from "./validators_CwIzsvQi.mjs";
// src/pages/treatments/[slug].astro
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
	const [t, all] = await Promise.all([getTreatment(slug).catch(() => null), getTreatments().catch(() => [])]);
	if (!t) Astro.response.status = 404;
	const meta = t ? await buildMetadata({
		path: `/treatments/${t.slug}`,
		title: t.seoTitle || t.title,
		description: t.seoDescription || t.summary,
		image: t.image || void 0
	}) : {
		title: "Treatment not found",
		description: "Requested treatment category was not found.",
		canonical: `${SITE_URL}/treatments/${slug}`,
		type: "website",
		noIndex: true
	};
	const list = all.filter((x) => (x.group ?? "body-systems") !== "general");
	const idx = t ? list.findIndex((x) => x.slug === t.slug) : -1;
	const prev = idx > 0 ? list[idx - 1] : null;
	const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
	const conditions = t?.conditions ?? [];
	const specialist = t?.riskLevel === "specialist";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${!t ? renderTemplate`${renderComponent($$result, "NotFoundSection", $$NotFoundSection, {})}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": t.group ? TREATMENT_GROUP_LABELS[t.group] : "Treatment",
		"title": t.title,
		"intro": t.summary,
		"crumbs": [{
			label: "Treatments",
			href: "/treatments"
		}, { label: t.title }],
		"bannerImage": "/gallery/subpage-banner-homeo.webp"
	})}${maybeRenderHead($$result)}<section class="section"><div class="wrap grid items-start gap-14 lg:grid-cols-[1.3fr_0.7fr]"><div class="min-w-0" data-reveal>${t.safetyNotice && renderTemplate`<aside role="note" aria-labelledby="safety-heading"${addAttribute(`mb-10 flex gap-4 rounded-[1.75rem] border p-6 md:p-7 ${specialist ? "border-[#d9a99f] bg-[#fbeeea] text-[#5a2418]" : "border-beige-300 bg-beige-100 text-ink"}`, "class")}>${renderComponent($$result, "ShieldAlert", ShieldAlert, {
		"className": "mt-1 size-6 shrink-0",
		"aria-hidden": "true"
	})}<div><h2 id="safety-heading"${addAttribute(`!font-sans text-base font-semibold ${specialist ? "!text-[#5a2418]" : ""}`, "class")}>${specialist ? "Please seek qualified medical care" : "When to see a doctor"}</h2><p class="mt-2 text-sm leading-relaxed">${t.safetyNotice}</p></div></aside>`}<div class="relative mb-10 aspect-[16/9] overflow-hidden rounded-[2rem] bg-sage-100">${t.image ? renderTemplate`${renderComponent($$result, "MediaImage", MediaImage, {
		"src": t.image,
		"alt": t.imageAlt || t.title,
		"priority": true,
		"className": "absolute inset-0",
		"sizes": "(min-width:1024px) 60vw, 100vw"
	})}` : renderTemplate`${renderComponent($$result, "BotanicalPlaceholder", BotanicalPlaceholder, { "className": "absolute inset-0" })}`}<span class="glass absolute left-5 top-5 grid size-12 place-items-center rounded-full text-forest-800">${renderComponent($$result, "TreatmentIcon", TreatmentIcon, { "name": t.icon })}</span></div>${renderComponent($$result, "Richtext", Richtext, { "text": t.body })}${(prev || next) && renderTemplate`<nav aria-label="Other treatment categories" class="mt-16 grid gap-4 border-t border-sage-200 pt-8 sm:grid-cols-2">${prev ? renderTemplate`<a${addAttribute(`/treatments/${prev.slug}`, "href")} class="group rounded-[1.5rem] border border-sage-200 p-5 transition-colors hover:border-forest-600"><span class="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ink-soft">${renderComponent($$result, "ArrowLeft", ArrowLeft, {
		"className": "size-3.5 transition-transform group-hover:-translate-x-1",
		"aria-hidden": "true"
	})} Previous</span><span class="mt-2 block font-serif text-xl text-forest-800">${prev.title}</span></a>` : renderTemplate`<span></span>`}${next && renderTemplate`<a${addAttribute(`/treatments/${next.slug}`, "href")} class="group rounded-[1.5rem] border border-sage-200 p-5 text-right transition-colors hover:border-forest-600"><span class="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.14em] text-ink-soft">Next ${renderComponent($$result, "ArrowRight", ArrowRight, {
		"className": "size-3.5 transition-transform group-hover:translate-x-1",
		"aria-hidden": "true"
	})}</span><span class="mt-2 block font-serif text-xl text-forest-800">${next.title}</span></a>`}</nav>`}</div><aside class="space-y-6 lg:sticky lg:top-28" data-reveal data-delay="0.1">${conditions.length > 0 && renderTemplate`<div class="rounded-[2rem] bg-sage-50 p-7"><h2 class="text-xl font-normal">Conditions listed</h2><ul class="mt-4 flex flex-wrap gap-2">${conditions.map((c) => renderTemplate`<li class="rounded-full bg-paper px-3 py-1.5 text-sm text-forest-800">${c}</li>`)}</ul><p class="mt-4 text-xs text-ink-soft">Listed for information. Not a claim that homeopathy treats these conditions.</p></div>`}<a href="/book-appointment" class="btn btn-primary w-full">Request an appointment</a><a href="/treatments" class="btn btn-ghost w-full">${renderComponent($$result, "ArrowLeft", ArrowLeft, {
		"className": "size-4",
		"aria-hidden": "true"
	})} All categories</a>${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}</aside></div><div class="wrap mt-16">${renderComponent($$result, "Disclaimer", Disclaimer, {})}</div></section><script type="application/ld+json">${unescapeHTML(jsonLdString([{
		"@context": "https://schema.org",
		"@type": "MedicalWebPage",
		name: t.title,
		url: `${SITE_URL}/treatments/${t.slug}`,
		description: t.summary,
		lastReviewed: t.updatedAt?.slice(0, 10),
		about: conditions.map((c) => ({
			"@type": "MedicalCondition",
			name: c
		}))
	}, breadcrumbJsonLd([
		{
			name: "Home",
			path: "/"
		},
		{
			name: "Treatments",
			path: "/treatments"
		},
		{
			name: t.title,
			path: `/treatments/${t.slug}`
		}
	])]))}<\/script>` })}`}` })}`;
}, "/src/pages/treatments/[slug].astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/treatments/[slug].astro";
var $$url = "/treatments/[slug]";
// \0virtual:astro:page:src/pages/treatments/[slug]@_@astro
var page = () => _slug__exports;
export { page };
