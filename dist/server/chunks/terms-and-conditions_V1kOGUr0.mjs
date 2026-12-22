import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { i as LegalPage, r as TERMS } from "./legal_DQU49Tid.mjs";
// src/pages/terms-and-conditions.astro
var terms_and_conditions_exports = /* @__PURE__ */ __exportAll({
	default: () => $$TermsAndConditions,
	file: () => $$file,
	url: () => $$url
});
var $$TermsAndConditions = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: TERMS.path,
		title: TERMS.title,
		description: TERMS.description
	});
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LegalPage", LegalPage, { "doc": TERMS })}` })}`;
}, "/src/pages/terms-and-conditions.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/terms-and-conditions.astro";
var $$url = "/terms-and-conditions";
// \0virtual:astro:page:src/pages/terms-and-conditions@_@astro
var page = () => terms_and_conditions_exports;
export { page };
