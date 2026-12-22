import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, f as renderTemplate, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { ArrowRight, Check, Clock, HelpCircle, Link2, Phone, Plus, Search, X } from "lucide-react";
import { a as jsonLdString, g as createComponent, i as buildMetadata, o as BrandButton, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { i as EmptyState, o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { f as getSettings, l as getFaqs, n as defaultSettings } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
import { a as FAQ_CATEGORIES, o as FAQ_CATEGORY_LABELS } from "./validators_CwIzsvQi.mjs";
// src/components/FaqExplorer.tsx
var norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N} ]/gu, " ");
var EASE_OUT = [
	.16,
	1,
	.3,
	1
];
/** Wraps search terms in <mark>. Text-only, never HTML. */
function Highlight({ text, terms }) {
	if (!terms.length) return /* @__PURE__ */ jsx(Fragment$1, { children: text });
	const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
	return /* @__PURE__ */ jsx(Fragment$1, { children: text.split(re).map((part, i) => i % 2 ? /* @__PURE__ */ jsx("mark", {
		className: "rounded bg-sage-200 px-1 text-forest-900",
		children: part
	}, i) : part) });
}
function FaqExplorer({ items, categories }) {
	const reduce = useReducedMotion();
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("all");
	const [open, setOpen] = useState(items[0]?.slug ?? null);
	const [copiedSlug, setCopiedSlug] = useState(null);
	const deferred = useDeferredValue(query);
	const bySlug = useMemo(() => new Map(items.map((f) => [f.slug, f])), [items]);
	const categoryLabels = useMemo(() => new Map(categories.map((c) => [c.key, c.label])), [categories]);
	useEffect(() => {
		const fromHash = () => {
			const h = decodeURIComponent(window.location.hash.slice(1));
			if (!bySlug.has(h)) return;
			setCategory("all");
			setQuery("");
			setOpen(h);
			requestAnimationFrame(() => document.getElementById(`faq-${h}`)?.scrollIntoView({
				behavior: reduce ? "auto" : "smooth",
				block: "center"
			}));
		};
		fromHash();
		window.addEventListener("hashchange", fromHash);
		return () => window.removeEventListener("hashchange", fromHash);
	}, [bySlug, reduce]);
	const terms = useMemo(() => norm(deferred).split(/\s+/).filter((w) => w.length > 1), [deferred]);
	const results = useMemo(() => items.filter((f) => (category === "all" || f.category === category) && (!terms.length || terms.every((w) => norm(`${f.question} ${f.answer}`).includes(w)))), [
		items,
		category,
		terms
	]);
	const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.key, items.filter((f) => f.category === c.key).length])), [items, categories]);
	const tabsRef = useRef(null);
	const categoryBtnRefs = useRef({});
	const isDragging = useRef(false);
	const dragged = useRef(false);
	const startX = useRef(0);
	const scrollLeft = useRef(0);
	useEffect(() => {
		const el = categoryBtnRefs.current[category];
		const container = tabsRef.current;
		if (!el || !container) return;
		if (container.scrollWidth > container.clientWidth) {
			const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
			container.scrollTo({
				left: targetLeft,
				behavior: "smooth"
			});
		}
	}, [category]);
	const onMouseDown = (e) => {
		const el = tabsRef.current;
		if (!el) return;
		isDragging.current = true;
		dragged.current = false;
		startX.current = e.pageX - el.offsetLeft;
		scrollLeft.current = el.scrollLeft;
	};
	const onMouseMove = (e) => {
		if (!isDragging.current) return;
		const el = tabsRef.current;
		if (!el) return;
		const walk = e.pageX - el.offsetLeft - startX.current;
		if (Math.abs(walk) > 4) dragged.current = true;
		el.scrollLeft = scrollLeft.current - walk;
	};
	const onMouseUp = () => {
		isDragging.current = false;
		setTimeout(() => {
			dragged.current = false;
		}, 50);
	};
	const toggle = (slug) => {
		const next = open === slug ? null : slug;
		setOpen(next);
		history.replaceState(null, "", next ? `#${next}` : window.location.pathname + window.location.search);
	};
	const openRelated = (slug) => {
		setCategory("all");
		setQuery("");
		setOpen(slug);
		history.replaceState(null, "", `#${slug}`);
		requestAnimationFrame(() => document.getElementById(`faq-${slug}`)?.scrollIntoView({
			behavior: reduce ? "auto" : "smooth",
			block: "center"
		}));
	};
	const copyLink = async (slug) => {
		try {
			await navigator.clipboard.writeText(`${window.location.origin}/faq#${slug}`);
			setCopiedSlug(slug);
			setTimeout(() => setCopiedSlug(null), 2e3);
		} catch {}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				y: 14
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				margin: "-20px"
			},
			transition: {
				duration: .55,
				ease: EASE_OUT
			},
			className: "rounded-3xl border border-forest-800/12 bg-[#EDF3E7]/85 p-3 sm:p-4 shadow-sm",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ jsx(Search, {
							className: "pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-forest-700",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("label", {
							htmlFor: "faq-search",
							className: "sr-only",
							children: "Search frequently asked questions"
						}),
						/* @__PURE__ */ jsx("input", {
							id: "faq-search",
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search questions, e.g. steroids, medicines, homeopath...",
							autoComplete: "off",
							className: "w-full rounded-full border border-forest-800/15 bg-white py-3 pl-11 pr-10 text-sm sm:text-base text-ink placeholder:text-ink-soft/70 focus:border-forest-700 focus:outline-none focus:ring-3 focus:ring-emerald-500/20"
						}),
						query && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setQuery(""),
							"aria-label": "Clear search",
							className: "absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-sage-100 cursor-pointer",
							children: /* @__PURE__ */ jsx(X, {
								className: "size-4",
								"aria-hidden": "true"
							})
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					ref: tabsRef,
					role: "group",
					"aria-label": "Filter questions by topic",
					onMouseDown,
					onMouseMove,
					onMouseUp,
					onMouseLeave: onMouseUp,
					style: { WebkitOverflowScrolling: "touch" },
					className: "flex min-w-0 w-full max-w-full gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x cursor-grab active:cursor-grabbing",
					children: [{
						key: "all",
						label: "All Questions",
						n: items.length
					}, ...categories.filter((c) => counts[c.key]).map((c) => ({
						...c,
						n: counts[c.key]
					}))].map((c) => {
						const active = category === c.key;
						return /* @__PURE__ */ jsxs("button", {
							ref: (el) => {
								categoryBtnRefs.current[c.key] = el;
							},
							type: "button",
							"aria-pressed": active,
							onClick: () => {
								if (!dragged.current) setCategory(c.key);
							},
							className: `relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${active ? "text-white shadow-sm" : "bg-white text-forest-800 border border-forest-800/12 hover:border-emerald-500/50"}`,
							children: [
								active && /* @__PURE__ */ jsx(motion.span, {
									layoutId: "faq-pill",
									transition: reduce ? { duration: 0 } : {
										type: "spring",
										stiffness: 420,
										damping: 32
									},
									className: "absolute inset-0 rounded-full bg-forest-800 -z-0"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "relative z-10",
									children: c.label
								}),
								/* @__PURE__ */ jsx("span", {
									className: `relative z-10 ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-emerald-500 text-forest-950" : "bg-[#EDF3E7] text-forest-800"}`,
									children: c.n
								})
							]
						}, c.key);
					})
				})]
			})
		}),
		/* @__PURE__ */ jsxs("p", {
			role: "status",
			"aria-live": "polite",
			className: "mt-6 text-xs sm:text-sm font-medium text-ink-soft",
			children: [results.length === items.length ? `Showing all ${items.length} questions` : `Showing ${results.length} of ${items.length} questions`, deferred.trim() && /* @__PURE__ */ jsxs(Fragment$1, { children: [
				" ",
				"matching “",
				/* @__PURE__ */ jsx("span", {
					className: "font-semibold text-forest-800",
					children: deferred.trim()
				}),
				"”"
			] })]
		}),
		results.length === 0 ? /* @__PURE__ */ jsxs("div", {
			className: "mt-6 rounded-3xl border border-dashed border-forest-800/20 bg-[#EDF3E7]/65 px-6 py-14 text-center",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-heading text-2xl font-semibold text-forest-800",
					children: "No matching question"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mx-auto mt-2.5 max-w-md text-sm text-ink-soft",
					children: "Try another word, or ask the clinic directly."
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => {
						setQuery("");
						setCategory("all");
					},
					className: "btn btn-ghost mt-6",
					children: "Show all questions"
				})
			]
		}) : /* @__PURE__ */ jsx("ul", {
			className: "mt-5 space-y-4",
			children: /* @__PURE__ */ jsx(AnimatePresence, {
				initial: false,
				children: results.map((f, idx) => {
					const isOpen = open === f.slug;
					const related = f.relatedSlugs.map((s) => bySlug.get(s)).filter((r) => !!r);
					const panelId = `faq-panel-${f.slug}`;
					const btnId = `faq-${f.slug}`;
					const parts = f.answer.split(/\n{2,}/).filter(Boolean);
					const isMultiPoint = parts.length > 2;
					return /* @__PURE__ */ jsxs(motion.li, {
						layout: !reduce,
						initial: reduce ? false : {
							opacity: 0,
							y: 18
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-25px"
						},
						exit: {
							opacity: 0,
							scale: .96
						},
						transition: {
							duration: .4,
							delay: reduce ? 0 : Math.min(idx * .05, .25),
							ease: EASE_OUT
						},
						className: `scroll-mt-36 overflow-hidden rounded-3xl border transition-all duration-300 ${isOpen ? "border-emerald-500/60 bg-white shadow-lg shadow-forest-900/8" : "border-forest-800/10 bg-white hover:border-emerald-500/40 hover:shadow-md"}`,
						children: [/* @__PURE__ */ jsx("h2", {
							className: "!font-sans",
							children: /* @__PURE__ */ jsxs("button", {
								id: btnId,
								type: "button",
								"aria-expanded": isOpen,
								"aria-controls": panelId,
								onClick: () => toggle(f.slug),
								className: "group flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-start sm:items-center gap-3.5 sm:gap-4",
									children: [/* @__PURE__ */ jsx("span", {
										className: `grid size-9 sm:size-10 shrink-0 place-items-center rounded-2xl text-xs font-bold transition-colors duration-300 ${isOpen ? "bg-forest-800 text-white shadow-sm" : "bg-[#EDF3E7] text-forest-800 border border-emerald-500/30 group-hover:bg-[#557D2C] group-hover:text-white"}`,
										children: String(idx + 1).padStart(2, "0")
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "block text-[10px] font-bold uppercase tracking-[0.16em] text-accent mb-0.5",
										children: categoryLabels.get(f.category) ?? "Homeopathy FAQ"
									}), /* @__PURE__ */ jsx("span", {
										className: "font-heading text-base sm:text-xl font-semibold leading-snug text-forest-800 transition-colors group-hover:text-emerald-700",
										children: /* @__PURE__ */ jsx(Highlight, {
											text: f.question,
											terms
										})
									})] })]
								}), /* @__PURE__ */ jsx("span", {
									className: `grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-45 border-forest-800 bg-forest-800 text-white" : "border-forest-800/20 bg-[#F0EEF7] text-forest-800 group-hover:border-[#557D2C] group-hover:bg-[#557D2C] group-hover:text-white"}`,
									children: /* @__PURE__ */ jsx(Plus, {
										className: "size-4",
										"aria-hidden": "true"
									})
								})]
							})
						}), /* @__PURE__ */ jsx(AnimatePresence, {
							initial: false,
							children: isOpen && /* @__PURE__ */ jsx(motion.div, {
								id: panelId,
								role: "region",
								"aria-labelledby": btnId,
								initial: reduce ? { opacity: 1 } : {
									height: 0,
									opacity: 0
								},
								animate: {
									height: "auto",
									opacity: 1
								},
								exit: reduce ? { opacity: 0 } : {
									height: 0,
									opacity: 0
								},
								transition: {
									duration: reduce ? 0 : .4,
									ease: EASE_OUT
								},
								className: "overflow-hidden",
								children: /* @__PURE__ */ jsxs("div", {
									className: "border-t border-forest-800/8 px-5 pb-6 pt-5 sm:px-6 sm:pl-20",
									children: [
										isMultiPoint ? /* @__PURE__ */ jsx("ul", {
											className: "space-y-2.5 text-sm sm:text-base leading-relaxed text-ink-soft",
											children: parts.map((p) => /* @__PURE__ */ jsxs("li", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsx("span", {
													"aria-hidden": "true",
													className: "mt-2 size-2 shrink-0 rounded-full bg-emerald-500"
												}), /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Highlight, {
													text: p,
													terms
												}) })]
											}, p))
										}) : /* @__PURE__ */ jsx("div", {
											className: "space-y-3 text-sm sm:text-base leading-relaxed text-ink-soft",
											children: parts.map((p) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Highlight, {
												text: p,
												terms
											}) }, p))
										}),
										related.length > 0 && /* @__PURE__ */ jsxs("div", {
											className: "mt-6 rounded-2xl bg-[#EDF3E7]/85 p-4 border border-emerald-500/20",
											children: [/* @__PURE__ */ jsx("p", {
												className: "text-[11px] font-bold uppercase tracking-[0.16em] text-forest-800/70",
												children: "Related Questions"
											}), /* @__PURE__ */ jsx("ul", {
												className: "mt-2.5 flex flex-wrap gap-2",
												children: related.map((r) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => openRelated(r.slug),
													className: "group/rel inline-flex items-center gap-1.5 rounded-full bg-white border border-forest-800/12 px-3.5 py-1.5 text-left text-xs sm:text-sm font-medium text-forest-800 transition-colors hover:border-emerald-500 hover:bg-emerald-500 hover:text-white cursor-pointer",
													children: [/* @__PURE__ */ jsx("span", { children: r.question }), /* @__PURE__ */ jsx(ArrowRight, {
														className: "size-3.5 shrink-0 transition-transform group-hover/rel:translate-x-0.5",
														"aria-hidden": "true"
													})]
												}) }, r.slug))
											})]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-4 flex items-center justify-end",
											children: /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => copyLink(f.slug),
												className: "inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-forest-800 cursor-pointer",
												children: copiedSlug === f.slug ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Check, {
													className: "size-3.5 text-emerald-600",
													"aria-hidden": "true"
												}), /* @__PURE__ */ jsx("span", {
													className: "text-emerald-700",
													children: "Link copied"
												})] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Link2, {
													className: "size-3.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ jsx("span", { children: "Copy link to question" })] })
											})
										})
									]
								})
							})
						})]
					}, f.slug);
				})
			})
		})
	] });
}
// src/pages/faq.astro
var faq_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Faq,
	file: () => $$file,
	url: () => $$url
});
var $$Faq = createComponent(async ($$result, $$props, $$slots) => {
	const telHref = (p) => `tel:${p.replace(/[^+\d]/g, "")}`;
	const [meta, faqs, settings] = await Promise.all([
		buildMetadata({
			path: "/faq",
			title: "FAQ About Homeopathy | Homeo-Healing",
			description: "Frequently asked questions about homeopathy, natural medicines, steroids safety, concurrent medication use, and scientific research at Dr. Neeta's Homeo Health Care."
		}),
		getFaqs().catch(() => []),
		getSettings().catch(() => defaultSettings)
	]);
	const items = faqs.map((f) => ({
		slug: f.slug,
		question: f.question,
		answer: f.answer,
		category: f.category,
		relatedSlugs: f.relatedSlugs ?? []
	}));
	const categories = FAQ_CATEGORIES.map((key) => ({
		key,
		label: FAQ_CATEGORY_LABELS[key]
	}));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "FAQ",
		"title": "FAQ About Homeopathy",
		"intro": "Clear answers to the most common questions about classical homoeopathic principles, natural remedies, safety, and consultation care.",
		"crumbs": [{ label: "FAQ" }],
		"bannerImage": "/gallery/faq-banner-homeo.webp"
	})}${maybeRenderHead($$result)}<section class="section bg-gradient-to-b from-[#F7F6F1] via-[#F0EEF7]/45 to-[#F7F6F1] py-12 lg:py-20"><div class="wrap grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start"><div class="min-w-0">${items.length === 0 ? renderTemplate`${renderComponent($$result, "EmptyState", EmptyState, {
		"title": "Questions are being added",
		"text": "Please contact the clinic and we will be glad to help.",
		"action": {
			href: "/contact",
			label: "Contact us"
		}
	})}` : renderTemplate`${renderComponent($$result, "FaqExplorer", FaqExplorer, {
		"items": items,
		"categories": categories,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/FaqExplorer",
		"client:component-export": "FaqExplorer"
	})}`}</div><aside class="space-y-5 lg:sticky lg:top-28"><div class="relative overflow-hidden rounded-3xl bg-forest-900 p-7 text-white shadow-xl shadow-forest-950/15"><div aria-hidden="true" class="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-emerald-500/20 blur-2xl"></div><div class="relative z-10"><span class="inline-flex size-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 mb-4">${renderComponent($$result, "HelpCircle", HelpCircle, {
		"className": "size-5",
		"aria-hidden": "true"
	})}</span><h2 data-split class="font-heading text-2xl font-semibold text-white">Still Have a Question?</h2><p class="mt-2.5 text-sm text-white/80 leading-relaxed">Ask our clinic team directly, or request an individual consultation with Dr. Neeta Parmar.</p><div class="mt-6 flex flex-col items-start gap-3">${renderComponent($$result, "BrandButton", BrandButton, {
		"href": "/book-appointment",
		"variant": "light",
		"size": "sm",
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/BrandButton",
		"client:component-export": "BrandButton"
	}, { "default": ($$result) => renderTemplate`
                Book a consultation
              ` })}${renderComponent($$result, "BrandButton", BrandButton, {
		"href": "/contact",
		"variant": "light",
		"size": "sm",
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/BrandButton",
		"client:component-export": "BrandButton"
	}, { "default": ($$result) => renderTemplate`
                Ask the Clinic
              ` })}</div>${settings.phone && renderTemplate`<div class="mt-6 pt-5 border-t border-white/15"><a${addAttribute(telHref(settings.phone), "href")} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white transition-colors">${renderComponent($$result, "Phone", Phone, {
		"className": "size-4",
		"aria-hidden": "true"
	})}<span>${settings.phone}</span></a><p class="mt-1 flex items-center gap-1.5 text-xs text-white/65">${renderComponent($$result, "Clock", Clock, {
		"className": "size-3.5",
		"aria-hidden": "true"
	})}<span>Mon – Sat · 10:00 AM – 8:00 PM</span></p></div>`}</div></div></aside></div></section>${items.length > 0 && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLdString([{
		"@context": "https://schema.org",
		"@type": "FAQPage",
		url: `${SITE_URL}/faq`,
		mainEntity: items.map((f) => ({
			"@type": "Question",
			"@id": `${SITE_URL}/faq#${f.slug}`,
			name: f.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.answer.replace(/\n{2,}/g, " ")
			}
		}))
	}, breadcrumbJsonLd([{
		name: "Home",
		path: "/"
	}, {
		name: "FAQ",
		path: "/faq"
	}])]))}<\/script>`}` })}`;
}, "/src/pages/faq.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/faq.astro";
var $$url = "/faq";
// \0virtual:astro:page:src/pages/faq@_@astro
var page = () => faq_exports;
export { page };
