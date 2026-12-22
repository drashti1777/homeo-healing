import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { i as LegalPage, n as PRIVACY } from "./legal_DQU49Tid.mjs";
// src/pages/privacy-policy.astro
var privacy_policy_exports = /* @__PURE__ */ __exportAll({
	default: () => $$PrivacyPolicy,
	file: () => $$file,
	url: () => $$url
});
var $$PrivacyPolicy = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: PRIVACY.path,
		title: PRIVACY.title,
		description: PRIVACY.description
	});
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LegalPage", LegalPage, { "doc": PRIVACY })}` })}`;
}, "/src/pages/privacy-policy.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/privacy-policy.astro";
var $$url = "/privacy-policy";
// \0virtual:astro:page:src/pages/privacy-policy@_@astro
var page = () => privacy_policy_exports;
export { page };
