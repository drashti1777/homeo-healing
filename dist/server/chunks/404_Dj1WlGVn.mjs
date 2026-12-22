import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Page Not Found" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="section grid min-h-[70vh] place-items-center bg-beige-100 pt-40 text-center"><div class="wrap-narrow"><p class="eyebrow justify-center">Error 404</p><h1 data-split class="mt-5 text-5xl font-normal md:text-6xl">This page could not be found</h1><p class="mt-5 text-ink-soft">The page may have moved or may no longer exist.</p><div class="mt-8 flex flex-wrap justify-center gap-4"><a href="/" class="btn btn-primary">Back to home</a><a href="/contact" class="btn btn-ghost">Contact us</a></div></div></section>` })}`;
}, "/src/pages/404.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/404.astro";
var $$url = "/404";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
