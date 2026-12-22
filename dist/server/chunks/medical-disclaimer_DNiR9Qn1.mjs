import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { i as LegalPage, t as DISCLAIMER } from "./legal_DQU49Tid.mjs";
// src/pages/medical-disclaimer.astro
var medical_disclaimer_exports = /* @__PURE__ */ __exportAll({
	default: () => $$MedicalDisclaimer,
	file: () => $$file,
	url: () => $$url
});
var $$MedicalDisclaimer = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: DISCLAIMER.path,
		title: DISCLAIMER.title,
		description: DISCLAIMER.description
	});
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LegalPage", LegalPage, { "doc": DISCLAIMER })}` })}`;
}, "/src/pages/medical-disclaimer.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/medical-disclaimer.astro";
var $$url = "/medical-disclaimer";
// \0virtual:astro:page:src/pages/medical-disclaimer@_@astro
var page = () => medical_disclaimer_exports;
export { page };
