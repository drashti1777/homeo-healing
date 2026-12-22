import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { a as jsonLdString, d as useRouter, f as useSearchParams, g as createComponent, h as Image, i as buildMetadata, m as Link, p as BlurText, r as breadcrumbJsonLd, t as $$Layout, u as usePathname } from "./Layout_AVcaxLsa.mjs";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Leaf, Search, ShieldAlert, ShieldCheck, Stethoscope, X } from "lucide-react";
import { t as TreatmentIcon } from "./TreatmentIcon_1ie3q3Va.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { i as EmptyState, o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { h as getTreatments } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
import { c as TREATMENT_GROUPS, l as TREATMENT_GROUP_LABELS } from "./validators_CwIzsvQi.mjs";
// src/components/TreatmentExplorer.tsx
var norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N} ]/gu, " ");
var EASE_OUT$1 = [
	.16,
	1,
	.3,
	1
];
function TreatmentExplorer({ items, groups }) {
	const router = useRouter();
	const pathname = usePathname();
	const params = useSearchParams();
	const reduce = useReducedMotion();
	const [query, setQuery] = useState(params.get("q") ?? "");
	const [group, setGroup] = useState(params.get("group") ?? "all");
	const deferred = useDeferredValue(query);
	const tabsRef = useRef(null);
	const groupBtnRefs = useRef({});
	const isDragging = useRef(false);
	const dragged = useRef(false);
	const startX = useRef(0);
	const scrollLeft = useRef(0);
	useEffect(() => {
		const el = groupBtnRefs.current[group];
		const container = tabsRef.current;
		if (!el || !container) return;
		if (container.scrollWidth > container.clientWidth) {
			const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
			container.scrollTo({
				left: targetLeft,
				behavior: "smooth"
			});
		}
	}, [group]);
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
	useEffect(() => {
		const p = new URLSearchParams();
		if (query.trim()) p.set("q", query.trim());
		if (group !== "all") p.set("group", group);
		const qs = p.toString();
		router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
	}, [
		query,
		group,
		pathname,
		router
	]);
	const results = useMemo(() => {
		const terms = norm(deferred).split(/\s+/).filter(Boolean);
		return items.filter((t) => group === "all" || t.group === group).map((t) => {
			if (!terms.length) return {
				t,
				matched: []
			};
			const hay = norm(`${t.title} ${t.summary} ${t.conditions.join(" ")}`);
			if (!terms.every((w) => hay.includes(w))) return null;
			return {
				t,
				matched: t.conditions.filter((c) => terms.some((w) => norm(c).includes(w)))
			};
		}).filter((x) => x !== null);
	}, [
		items,
		group,
		deferred
	]);
	const counts = useMemo(() => Object.fromEntries(groups.map((g) => [g.key, items.filter((i) => i.group === g.key).length])), [items, groups]);
	const reset = () => {
		setQuery("");
		setGroup("all");
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				y: 16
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
				duration: .6,
				ease: EASE_OUT$1
			},
			className: "rounded-3xl border border-forest-800/12 bg-[#EDF3E7]/85 p-3 sm:p-4 shadow-sm",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ jsx("div", {
					ref: tabsRef,
					role: "group",
					"aria-label": "Filter by category group",
					onMouseDown,
					onMouseMove,
					onMouseUp,
					onMouseLeave: onMouseUp,
					style: { WebkitOverflowScrolling: "touch" },
					className: "flex min-w-0 flex-1 gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x cursor-grab active:cursor-grabbing",
					children: [{
						key: "all",
						label: "All Categories",
						n: items.length
					}, ...groups.filter((g) => counts[g.key]).map((g) => ({
						...g,
						n: counts[g.key]
					}))].map((g) => {
						const active = group === g.key;
						return /* @__PURE__ */ jsxs("button", {
							ref: (el) => {
								groupBtnRefs.current[g.key] = el;
							},
							type: "button",
							"aria-pressed": active,
							onClick: () => {
								if (!dragged.current) setGroup(g.key);
							},
							className: `relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${active ? "text-white shadow-sm" : "bg-white text-forest-800 border border-forest-800/12 hover:border-emerald-500/50 hover:bg-white"}`,
							children: [
								active && /* @__PURE__ */ jsx(motion.span, {
									layoutId: "treatment-filter-pill",
									transition: reduce ? { duration: 0 } : {
										type: "spring",
										stiffness: 420,
										damping: 32
									},
									className: "absolute inset-0 rounded-full bg-forest-800 -z-0"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "relative z-10",
									children: g.label
								}),
								/* @__PURE__ */ jsx("span", {
									className: `relative z-10 ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-emerald-500 text-forest-950" : "bg-[#EDF3E7] text-forest-800"}`,
									children: g.n
								})
							]
						}, g.key);
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "relative w-full lg:w-72 shrink-0",
					children: [
						/* @__PURE__ */ jsx(Search, {
							className: "pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-forest-700",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("label", {
							htmlFor: "treatment-search",
							className: "sr-only",
							children: "Search treatment categories and conditions"
						}),
						/* @__PURE__ */ jsx("input", {
							id: "treatment-search",
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search condition...",
							autoComplete: "off",
							className: "w-full rounded-full border border-forest-800/15 bg-white py-2 pl-10 pr-9 text-xs sm:text-sm text-ink placeholder:text-ink-soft/70 transition-shadow focus:border-forest-700 focus:outline-none focus:ring-3 focus:ring-emerald-500/20"
						}),
						query && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setQuery(""),
							"aria-label": "Clear search query",
							className: "absolute right-2.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-sage-100 hover:text-forest-900",
							children: /* @__PURE__ */ jsx(X, {
								className: "size-3.5",
								"aria-hidden": "true"
							})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsxs(motion.div, {
			initial: reduce ? false : { opacity: 0 },
			whileInView: { opacity: 1 },
			viewport: { once: true },
			transition: {
				duration: .45,
				delay: .1
			},
			className: "mt-6 flex items-center justify-between text-xs sm:text-sm text-ink-soft",
			children: [/* @__PURE__ */ jsxs("p", {
				role: "status",
				"aria-live": "polite",
				children: [
					"Showing ",
					/* @__PURE__ */ jsx("span", {
						className: "font-bold text-forest-950",
						children: results.length
					}),
					" of ",
					items.length,
					" categories",
					deferred.trim() && /* @__PURE__ */ jsxs(Fragment$1, { children: [
						" ",
						"matching “",
						/* @__PURE__ */ jsx("span", {
							className: "text-forest-800 font-semibold",
							children: deferred.trim()
						}),
						"”"
					] })
				]
			}), (query || group !== "all") && /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: reset,
				className: "text-emerald-700 hover:text-emerald-800 font-semibold underline underline-offset-4 cursor-pointer",
				children: "Reset Filters"
			})]
		}),
		results.length === 0 ? /* @__PURE__ */ jsxs(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				scale: .96
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			transition: { duration: .45 },
			className: "mt-6 rounded-3xl border border-dashed border-forest-800/20 bg-sage-50/50 p-12 text-center",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "mx-auto flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm text-forest-800 mb-4",
					children: /* @__PURE__ */ jsx(Search, { className: "size-6 text-emerald-600" })
				}),
				/* @__PURE__ */ jsx("h3", {
					className: "font-serif text-2xl font-bold text-forest-950",
					children: "No matching treatment category"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mx-auto mt-2 max-w-md text-sm text-ink-soft leading-relaxed",
					children: "We offer holistic constitutional care for a wide spectrum of acute and chronic disorders. Contact Dr. Neeta Parmar to discuss your specific symptoms."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: reset,
						className: "btn btn-ghost",
						children: "Show All Categories"
					}), /* @__PURE__ */ jsx(Link, {
						href: "/contact",
						className: "btn btn-primary",
						children: "Ask Dr. Neeta Directly"
					})]
				})
			]
		}) : /* @__PURE__ */ jsx(motion.ul, {
			layout: !reduce,
			className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: /* @__PURE__ */ jsx(AnimatePresence, {
				mode: "popLayout",
				children: results.map(({ t, matched }, i) => {
					const displayList = matched.length ? matched : t.conditions;
					return /* @__PURE__ */ jsx(motion.li, {
						layout: !reduce,
						initial: reduce ? false : {
							opacity: 0,
							y: 26,
							scale: .96
						},
						whileInView: {
							opacity: 1,
							y: 0,
							scale: 1
						},
						viewport: {
							once: true,
							margin: "-35px"
						},
						exit: reduce ? { opacity: 0 } : {
							opacity: 0,
							scale: .92,
							transition: { duration: .25 }
						},
						whileHover: reduce ? void 0 : {
							y: -6,
							transition: {
								type: "spring",
								stiffness: 320,
								damping: 24
							}
						},
						transition: {
							duration: .55,
							delay: reduce ? 0 : i < 6 ? i * .08 : i % 3 * .09,
							ease: EASE_OUT$1
						},
						children: /* @__PURE__ */ jsxs("div", {
							className: "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-forest-800/12 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-emerald-500/55 hover:shadow-xl hover:shadow-forest-900/10",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-forest-800 to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: "relative size-18 sm:size-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-500/45 bg-sage-50 shadow-sm transition-all duration-300 group-hover:scale-108 group-hover:rotate-3 group-hover:border-forest-800 group-hover:shadow-md",
									children: t.image ? /* @__PURE__ */ jsx(Image, {
										src: t.image,
										alt: t.imageAlt || t.title,
										fill: true,
										sizes: "80px",
										className: "object-cover transition-transform duration-500 group-hover:scale-110"
									}) : /* @__PURE__ */ jsx("span", {
										className: "grid size-full place-items-center text-forest-700",
										children: /* @__PURE__ */ jsx(TreatmentIcon, {
											name: t.icon,
											className: "size-8"
										})
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1 pt-0.5",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent",
											children: [/* @__PURE__ */ jsx("span", {
												className: "size-1.5 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-125",
												"aria-hidden": "true"
											}), groups.find((g) => g.key === t.group)?.label ?? "Specialty"]
										}), t.riskLevel === "specialist" && /* @__PURE__ */ jsxs("span", {
											title: "Specialist medical oversight recommended",
											className: "inline-flex items-center gap-1 rounded-full bg-[#F0EEF7] px-2 py-0.5 text-[10px] font-bold text-forest-800 transition-colors group-hover:bg-[#557D2C] group-hover:text-white",
											children: [/* @__PURE__ */ jsx(ShieldAlert, {
												className: "size-3 text-accent group-hover:text-emerald-300",
												"aria-hidden": "true"
											}), "Specialist"]
										})]
									}), /* @__PURE__ */ jsx("h3", {
										className: "mt-1 font-heading text-lg sm:text-xl font-semibold text-forest-800 leading-snug transition-colors group-hover:text-emerald-700",
										children: t.title
									})]
								})]
							}), displayList.length > 0 && /* @__PURE__ */ jsx("ul", {
								className: "mt-5 flex flex-wrap gap-1.5",
								"aria-label": `Conditions listed under ${t.title}`,
								children: displayList.map((c, chipIdx) => /* @__PURE__ */ jsx(motion.li, {
									initial: reduce ? false : {
										opacity: 0,
										scale: .92
									},
									whileInView: {
										opacity: 1,
										scale: 1
									},
									viewport: { once: true },
									transition: {
										duration: .3,
										delay: reduce ? 0 : Math.min(chipIdx * .025, .25),
										ease: EASE_OUT$1
									},
									className: `rounded-lg px-2.5 py-1 text-xs font-medium leading-snug transition-all duration-200 ${matched.includes(c) ? "bg-forest-800 text-white font-semibold" : "bg-[#EDF3E7] text-forest-900 border border-emerald-500/20 group-hover:border-emerald-500/45 group-hover:bg-[#e2ecd7]"}`,
									children: c
								}, c))
							})] })]
						})
					}, t.slug);
				})
			})
		})
	] });
}
// src/components/AnimatedCounter.tsx
function AnimatedCounter({ end, duration = 2, suffix = "", className = "" }) {
	const [count, setCount] = useState(0);
	const ref = useRef(null);
	const isInView = useInView(ref, {
		once: true,
		margin: "-10% 0px"
	});
	useEffect(() => {
		if (!isInView) return;
		let startTime = null;
		let animationFrame;
		const animate = (currentTime) => {
			if (!startTime) startTime = currentTime;
			const progress = Math.min((currentTime - startTime) / (duration * 1e3), 1);
			const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
			setCount(Math.floor(easeOut * end));
			if (progress < 1) animationFrame = requestAnimationFrame(animate);
			else setCount(end);
		};
		animationFrame = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(animationFrame);
	}, [
		isInView,
		end,
		duration
	]);
	return /* @__PURE__ */ jsxs("span", {
		ref,
		className,
		children: [count, suffix]
	});
}
// src/components/TreatmentsIntro.tsx
var EASE_OUT = [
	.16,
	1,
	.3,
	1
];
function TreatmentsIntro({ categoriesCount, conditionsCount }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-[#F7F6F1] pt-12 pb-6 lg:pt-16 lg:pb-8",
		"aria-labelledby": "intro-heading",
		children: [/* @__PURE__ */ jsx(motion.div, {
			"aria-hidden": "true",
			animate: reduce ? void 0 : {
				scale: [
					1,
					1.08,
					1
				],
				opacity: [
					.35,
					.55,
					.35
				]
			},
			transition: {
				duration: 7,
				repeat: 1e400,
				ease: "easeInOut"
			},
			className: "pointer-events-none absolute -top-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
		}), /* @__PURE__ */ jsx("div", {
			className: "wrap relative z-10",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-3xl text-center",
				children: [
					/* @__PURE__ */ jsx(motion.span, {
						initial: reduce ? false : {
							opacity: 0,
							y: 12
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-40px"
						},
						transition: {
							duration: .5,
							ease: EASE_OUT
						},
						className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent",
						children: "Clinical Specializations"
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "intro-heading",
						className: "mt-2.5 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest-800 leading-[1.15] tracking-tight",
						children: /* @__PURE__ */ jsxs(BlurText, { children: [
							"Best Homeopathic Treatment",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-emerald-600",
								children: "Available for Various Disorders"
							})
						] })
					}),
					/* @__PURE__ */ jsx(motion.p, {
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
							margin: "-40px"
						},
						transition: {
							duration: .65,
							delay: .16,
							ease: EASE_OUT
						},
						className: "mt-4 text-base sm:text-[17px] text-ink-soft leading-relaxed",
						children: "Homeopathy is a medical system based on the belief that the body can cure itself. Those who practice it use tiny amounts of natural substances, like plants and minerals. They believe these stimulate the healing process."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3",
						children: [
							/* @__PURE__ */ jsxs(motion.span, {
								initial: reduce ? false : {
									opacity: 0,
									y: 12,
									scale: .94
								},
								whileInView: {
									opacity: 1,
									y: 0,
									scale: 1
								},
								viewport: {
									once: true,
									margin: "-30px"
								},
								whileHover: reduce ? void 0 : {
									y: -2,
									scale: 1.03
								},
								transition: {
									duration: .45,
									delay: .22,
									ease: EASE_OUT
								},
								className: "inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs",
								children: [/* @__PURE__ */ jsx(Stethoscope, {
									className: "size-3.5 text-forest-800",
									"aria-hidden": "true"
								}), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(AnimatedCounter, {
									end: categoriesCount,
									duration: 1.4
								}), " Clinical Categories"] })]
							}),
							/* @__PURE__ */ jsxs(motion.span, {
								initial: reduce ? false : {
									opacity: 0,
									y: 12,
									scale: .94
								},
								whileInView: {
									opacity: 1,
									y: 0,
									scale: 1
								},
								viewport: {
									once: true,
									margin: "-30px"
								},
								whileHover: reduce ? void 0 : {
									y: -2,
									scale: 1.03
								},
								transition: {
									duration: .45,
									delay: .3,
									ease: EASE_OUT
								},
								className: "inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs",
								children: [/* @__PURE__ */ jsx(Leaf, {
									className: "size-3.5 text-emerald-600",
									"aria-hidden": "true"
								}), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(AnimatedCounter, {
									end: conditionsCount,
									suffix: "+",
									duration: 1.8
								}), " Conditions Listed"] })]
							}),
							/* @__PURE__ */ jsxs(motion.span, {
								initial: reduce ? false : {
									opacity: 0,
									y: 12,
									scale: .94
								},
								whileInView: {
									opacity: 1,
									y: 0,
									scale: 1
								},
								viewport: {
									once: true,
									margin: "-30px"
								},
								whileHover: reduce ? void 0 : {
									y: -2,
									scale: 1.03
								},
								transition: {
									duration: .45,
									delay: .38,
									ease: EASE_OUT
								},
								className: "inline-flex items-center gap-2 rounded-full border border-forest-800/15 bg-[#F0EEF7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs",
								children: [/* @__PURE__ */ jsx(ShieldCheck, {
									className: "size-3.5 text-accent",
									"aria-hidden": "true"
								}), "Safe & Natural Remedies"]
							})
						]
					})
				]
			})
		})]
	});
}
// src/pages/treatments/index.astro
var treatments_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [meta, all] = await Promise.all([buildMetadata({
		path: "/treatments",
		title: "Treatment Categories | Homeopathy in Bhavnagar & Ahmedabad",
		description: "Explore all 16 clinical treatment categories offered by Dr. Neeta's Homeo Health Care in Bhavnagar & Ahmedabad. Constitutional healing for acute and chronic conditions."
	}), getTreatments().catch(() => [])]);
	const categories = all.map((t) => ({
		slug: t.slug,
		title: t.title,
		summary: t.summary,
		conditions: t.conditions ?? [],
		group: t.group ?? "body-systems",
		icon: t.icon ?? "leaf",
		image: t.image,
		imageAlt: t.imageAlt,
		riskLevel: t.riskLevel ?? "standard"
	})).filter((i) => i.group !== "general");
	const conditionCount = categories.reduce((n, c) => n + c.conditions.length, 0);
	const groups = TREATMENT_GROUPS.map((key) => ({
		key,
		label: TREATMENT_GROUP_LABELS[key]
	}));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Clinical Specializations",
		"title": "Homeopathic Treatments",
		"intro": `Explore our ${categories.length} treatment categories covering over ${conditionCount} individual health conditions treated by Dr. Neeta Parmar.`,
		"crumbs": [{ label: "Treatments" }],
		"bannerImage": "/gallery/subpage-banner-homeo.webp"
	})}${renderComponent($$result, "TreatmentsIntro", TreatmentsIntro, {
		"categoriesCount": categories.length,
		"conditionsCount": conditionCount,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/TreatmentsIntro",
		"client:component-export": "TreatmentsIntro"
	})}${maybeRenderHead($$result)}<section class="section pt-4 pb-16 lg:pt-6 lg:pb-24 bg-gradient-to-b from-white via-sand-50/50 to-white" aria-label="Treatment categories"><div class="wrap">${categories.length === 0 ? renderTemplate`${renderComponent($$result, "EmptyState", EmptyState, {
		"title": "Treatments are being added",
		"text": "Please contact the clinic with any questions.",
		"action": {
			href: "/contact",
			label: "Contact the clinic"
		}
	})}` : renderTemplate`${renderComponent($$result, "TreatmentExplorer", TreatmentExplorer, {
		"items": categories,
		"groups": groups,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/TreatmentExplorer",
		"client:component-export": "TreatmentExplorer"
	})}`}</div></section><script type="application/ld+json">${unescapeHTML(jsonLdString([{
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Treatment categories",
		itemListElement: categories.map((c, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: c.title,
			url: `${SITE_URL}/treatments/${c.slug}`
		}))
	}, breadcrumbJsonLd([{
		name: "Home",
		path: "/"
	}, {
		name: "Treatments",
		path: "/treatments"
	}])]))}<\/script>` })}`;
}, "/src/pages/treatments/index.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/treatments/index.astro";
var $$url = "/treatments";
// \0virtual:astro:page:src/pages/treatments/index@_@astro
var page = () => treatments_exports;
export { page };
