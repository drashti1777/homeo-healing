import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { g as createComponent, i as buildMetadata, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { o as PageHero } from "./ui_CoPrkPLZ.mjs";
// src/pages/pay-now.astro
var pay_now_exports = /* @__PURE__ */ __exportAll({
	default: () => $$PayNow,
	file: () => $$file,
	url: () => $$url
});
var $$PayNow = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: "/pay-now",
		title: "Pay Now | Dr. Neeta's Homeo Health Care",
		description: "Scan & Pay for Dr. Neeta's Homeo Health Care using UPI / Paytm QR code."
	});
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": async ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Online Payment",
		"title": "Scan & Pay",
		"intro": "Quick and secure UPI payment for Dr. Neeta's Homeo Health Care consultations and remedies.",
		"crumbs": [{ label: "Pay Now" }],
		"bannerImage": "/gallery/hero-homeo-globules.webp"
	})}${maybeRenderHead($$result)}<section class="bg-[#F7F6F1] py-16 sm:py-20 lg:py-24"><div class="wrap"><div class="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#29236E]/12 bg-white shadow-xs"><div class="grid lg:grid-cols-12 items-stretch"><div class="lg:col-span-5 bg-[#EDF3E7]/65 border-b lg:border-b-0 lg:border-r border-[#29236E]/10 p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center text-center"><div class="rounded-2xl border border-[#29236E]/12 bg-white p-3 sm:p-4"><img src="/pay/pay-now-qr.webp" alt="Paytm QR Code — dr.parmar788@okaxis" width="366" height="366" class="size-72 sm:size-80 lg:size-[22rem] object-contain rounded-lg" loading="eager"></div><p class="mt-5 text-base font-semibold text-[#29236E]">dr.parmar788@okaxis</p></div><div class="lg:col-span-7 p-10 sm:p-12 lg:p-14 flex flex-col justify-between gap-8"><div class="space-y-7"><div class="rounded-2xl border border-[#29236E]/12 bg-[#F7F6F1] p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4"><div><span class="block text-xs font-bold uppercase tracking-[0.16em] text-[#557D2C]">UPI ID</span><p class="mt-1.5 font-heading text-2xl sm:text-3xl font-semibold text-[#29236E] select-all">7623913175@paytm</p></div><button id="copy-upi-btn" type="button" data-upi="7623913175@paytm" class="inline-flex items-center gap-2 rounded-full border border-[#29236E]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#29236E] transition-colors hover:bg-[#29236E] hover:text-white cursor-pointer">${renderComponent($$result, "Copy", Copy, {
		"id": "copy-upi-icon",
		"className": "size-4",
		"aria-hidden": "true"
	})}${renderComponent($$result, "Check", Check, {
		"id": "copied-upi-icon",
		"className": "size-4 hidden text-[#8CC63E]",
		"aria-hidden": "true"
	})}<span id="copy-upi-label">Copy UPI ID</span></button></div><ol class="space-y-4 text-base sm:text-lg text-[#34443A]"><li class="flex items-start gap-3.5"><span class="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#EDF3E7] text-xs font-bold text-[#557D2C]">1</span><span>Open any UPI app (Google Pay, Paytm, PhonePe, or BHIM).</span></li><li class="flex items-start gap-3.5"><span class="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#EDF3E7] text-xs font-bold text-[#557D2C]">2</span><span>Scan the QR code or enter <strong class="font-semibold text-[#29236E]">7623913175@paytm</strong>.</span></li><li class="flex items-start gap-3.5"><span class="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#EDF3E7] text-xs font-bold text-[#557D2C]">3</span><span>Complete the payment and save your transaction confirmation.</span></li></ol></div><div class="border-t border-[#29236E]/10 pt-6 space-y-3"><p class="font-heading text-xl font-semibold text-[#29236E]">Dr. Neeta Parmar</p><div class="flex flex-wrap items-center gap-6 text-base text-[#34443A]"><a href="mailto:dr.parmar788@gmail.com" class="inline-flex items-center gap-2 hover:text-[#29236E] transition-colors">${renderComponent($$result, "Mail", Mail, {
		"className": "size-4.5 text-[#8CC63E]",
		"aria-hidden": "true"
	})}dr.parmar788@gmail.com</a><a href="tel:+917623913175" class="inline-flex items-center gap-2 hover:text-[#29236E] transition-colors">${renderComponent($$result, "Phone", Phone, {
		"className": "size-4.5 text-[#8CC63E]",
		"aria-hidden": "true"
	})}+91 76239 13175</a></div></div></div></div></div></div></section><script>
    (() => {
      const btn = document.getElementById("copy-upi-btn");
      const label = document.getElementById("copy-upi-label");
      const copyIcon = document.getElementById("copy-upi-icon");
      const copiedIcon = document.getElementById("copied-upi-icon");
      if (!btn || !label) return;
      btn.addEventListener("click", async () => {
        const upi = btn.getAttribute("data-upi") || "7623913175@paytm";
        try {
          await navigator.clipboard.writeText(upi);
          label.textContent = "Copied";
          copyIcon?.classList.add("hidden");
          copiedIcon?.classList.remove("hidden");
          setTimeout(() => {
            label.textContent = "Copy UPI ID";
            copyIcon?.classList.remove("hidden");
            copiedIcon?.classList.add("hidden");
          }, 2000);
        } catch {
          // Clipboard permission denied; select-all remains available
        }
      });
    })();
  <\/script>` })}`;
}, "/src/pages/pay-now.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/pay-now.astro";
var $$url = "/pay-now";
// \0virtual:astro:page:src/pages/pay-now@_@astro
var page = () => pay_now_exports;
export { page };
