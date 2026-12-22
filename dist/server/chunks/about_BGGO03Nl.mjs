import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { a as jsonLdString, g as createComponent, h as Image, i as buildMetadata, o as BrandButton, p as BlurText, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Award, Calendar, CheckCircle2, ClipboardList, Compass, GraduationCap, HeartPulse, Hospital, Pill, Presentation, Stethoscope, Target } from "lucide-react";
import { t as TestimonialSlider } from "./TestimonialSlider_Dk4rAdvy.mjs";
import { n as TAGLINE, r as TESTIMONIALS } from "./clinic_CZ0Gg0Ow.mjs";
import { c as getDoctor, p as getTestimonials } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/components/DoctorSections.tsx
var entriesFor = (doctor, key) => doctor.entries.filter((e) => e.category === key);
// src/components/BestShowcase.tsx
var ICONS$1 = {
	Pill,
	Stethoscope,
	Award,
	Target,
	HeartPulse
};
var INTERVAL = 5e3;
function BestShowcase({ tabs }) {
	const reduce = useReducedMotion();
	const [active, setActive] = useState(0);
	const [progress, setProgress] = useState(0);
	const tabRefs = useRef([]);
	const go = useCallback((i) => {
		setProgress(0);
		setActive((i + tabs.length) % tabs.length);
	}, [tabs.length]);
	useEffect(() => {
		if (reduce) return;
		const tickInterval = 50;
		const step = tickInterval / INTERVAL * 100;
		const timer = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 100) {
					go(active + 1);
					return 0;
				}
				return prev + step;
			});
		}, tickInterval);
		return () => clearInterval(timer);
	}, [
		active,
		reduce,
		go
	]);
	const tab = tabs[active];
	return /* @__PURE__ */ jsxs("div", {
		className: "mt-12 w-full",
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8",
			children: tabs.map((t, i) => {
				const Icon = ICONS$1[t.icon];
				const on = i === active;
				return /* @__PURE__ */ jsxs("button", {
					ref: (el) => {
						tabRefs.current[i] = el;
					},
					type: "button",
					role: "tab",
					id: `best-tab-${i}`,
					"aria-selected": on,
					tabIndex: on ? 0 : -1,
					onClick: () => go(i),
					className: `group relative flex items-center gap-2.5 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${on ? "bg-forest-800 text-white shadow-lg shadow-forest-900/20 scale-105" : "bg-white text-forest-900 border border-forest-800/10 hover:border-emerald-500/30 hover:bg-emerald-50/50 shadow-xs"}`,
					children: [
						/* @__PURE__ */ jsx("span", {
							className: `grid size-6 sm:size-7 place-items-center rounded-full transition-colors ${on ? "bg-white/20 text-emerald-300" : "bg-emerald-50 text-emerald-700"}`,
							children: /* @__PURE__ */ jsx(Icon, { className: "size-3.5 sm:size-4" })
						}),
						/* @__PURE__ */ jsx("span", { children: t.title }),
						/* @__PURE__ */ jsxs("span", {
							className: `text-[10px] px-1.5 py-0.5 rounded-full font-bold ${on ? "bg-white/15 text-emerald-200" : "bg-forest-900/5 text-forest-900/60"}`,
							children: ["0", i + 1]
						})
					]
				}, t.title);
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-forest-800/10 shadow-xl shadow-forest-950/5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "relative w-full aspect-[16/10] sm:aspect-[21/9] lg:aspect-[24/10] overflow-hidden bg-forest-900/60",
					children: [
						/* @__PURE__ */ jsx(AnimatePresence, {
							initial: false,
							children: /* @__PURE__ */ jsx(motion.div, {
								className: "absolute inset-0",
								initial: { opacity: 0 },
								animate: { opacity: 1 },
								exit: { opacity: 0 },
								transition: {
									duration: reduce ? 0 : .45,
									ease: "easeInOut"
								},
								children: /* @__PURE__ */ jsx(Image, {
									src: tab.image,
									alt: tab.imageAlt,
									fill: true,
									sizes: "100vw",
									priority: active === 0,
									className: "object-cover"
								})
							}, tab.image)
						}),
						/* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "hidden sm:block absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/20 to-transparent pointer-events-none"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "absolute top-3 sm:top-5 right-3 sm:right-5 z-10 flex items-center gap-1.5 rounded-full bg-forest-950/80 px-3 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold text-white border border-white/20 backdrop-blur-md",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "text-emerald-300",
									children: ["0", active + 1]
								}),
								/* @__PURE__ */ jsx("span", {
									className: "text-white/40",
									children: "/"
								}),
								/* @__PURE__ */ jsxs("span", { children: ["0", tabs.length] })
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "hidden sm:block absolute bottom-6 left-6 right-6 z-10 text-white max-w-4xl",
							children: /* @__PURE__ */ jsx(AnimatePresence, {
								mode: "wait",
								children: /* @__PURE__ */ jsxs(motion.div, {
									initial: reduce ? false : {
										opacity: 0,
										y: 12
									},
									animate: {
										opacity: 1,
										y: 0
									},
									exit: {
										opacity: 0,
										y: -10
									},
									transition: {
										duration: .35,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 rounded-full bg-emerald-500/25 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 backdrop-blur-xs mb-2",
											children: [/* @__PURE__ */ jsx(Compass, { className: "size-3.5" }), /* @__PURE__ */ jsx("span", { children: "Dr. Neeta's Homoeo Health Care" })]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-md",
											children: tab.title
										}),
										tab.blocks && tab.blocks.length > 0 ? /* @__PURE__ */ jsx("div", {
											className: "mt-4 grid gap-4 sm:grid-cols-2",
											children: tab.blocks.map((b) => /* @__PURE__ */ jsxs("div", {
												className: "rounded-2xl bg-white/10 p-4 backdrop-blur-md border border-white/20 shadow-lg",
												children: [/* @__PURE__ */ jsxs("h4", {
													className: "font-serif text-lg font-bold text-emerald-300 flex items-center gap-1.5 mb-1.5",
													children: [/* @__PURE__ */ jsx("span", { className: "size-1.5 rounded-full bg-emerald-400" }), b.heading]
												}), /* @__PURE__ */ jsx("div", {
													className: "space-y-1.5 text-sm text-white/90 leading-relaxed font-light",
													children: b.lines.map((l) => /* @__PURE__ */ jsx("p", { children: l }, l))
												})]
											}, b.heading))
										}) : tab.text && /* @__PURE__ */ jsx("p", {
											className: "mt-3 text-base text-white/90 leading-relaxed max-w-2xl font-light",
											children: tab.text
										})
									]
								}, tab.title)
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "block sm:hidden p-4 bg-sand-50/50 border-t border-forest-900/10",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-500/20 mb-2",
							children: [/* @__PURE__ */ jsx(Compass, { className: "size-3 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "Dr. Neeta's Homoeo Health Care" })]
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-serif text-xl font-bold text-forest-950",
							children: tab.title
						}),
						tab.blocks && tab.blocks.length > 0 ? /* @__PURE__ */ jsx("div", {
							className: "mt-3 space-y-2.5",
							children: tab.blocks.map((b) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-xl bg-white p-3 border border-forest-900/10 shadow-xs",
								children: [/* @__PURE__ */ jsxs("h4", {
									className: "font-serif text-sm font-bold text-emerald-800 flex items-center gap-1.5 mb-1",
									children: [/* @__PURE__ */ jsx("span", { className: "size-1.5 rounded-full bg-emerald-500" }), b.heading]
								}), /* @__PURE__ */ jsx("div", {
									className: "space-y-1 text-xs text-ink-soft leading-relaxed",
									children: b.lines.map((l) => /* @__PURE__ */ jsx("p", { children: l }, l))
								})]
							}, b.heading))
						}) : tab.text && /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-xs text-ink-soft leading-relaxed",
							children: tab.text
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "px-6 py-4 bg-sand-50/60 border-t border-forest-900/10 flex items-center justify-end",
					children: /* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-2",
						children: tabs.map((t, idx) => /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => go(idx),
							"aria-label": `Show ${t.title}`,
							className: `h-2 rounded-full transition-all duration-300 ${idx === active ? "w-8 bg-forest-800" : "w-2 bg-forest-800/20 hover:bg-forest-800/40"}`
						}, t.title))
					})
				})
			]
		})]
	});
}
// src/components/JourneyTimeline.tsx
var ICONS = {
	Stethoscope,
	Award,
	GraduationCap,
	Hospital,
	ClipboardList,
	Presentation
};
var MILESTONE_IMAGES = {
	"Chief Homeo Consultant": {
		src: "/gallery/milestone-1.webp",
		alt: "Homeopathic consultation desk with sugar globules, stethoscope, and casebook"
	},
	"Advance Homeopathy": {
		src: "/gallery/milestone-2.webp",
		alt: "Amber glass homeopathic tincture bottles with chamomile and eucalyptus"
	},
	"Masters of Homeopathy": {
		src: "/gallery/milestone-3.webp",
		alt: "Stone mortar and pestle with dried calendula, sage, and homeopathic vials"
	},
	"Visiting Homeo Consultant": {
		src: "/gallery/milestone-4.webp",
		alt: "Glass dropper dispensing clear homeopathic remedy drops into pure water"
	},
	PCHM: {
		src: "/gallery/milestone-5.webp",
		alt: "Organized oak homeopathic apothecary shelf with amber bottles and herbs"
	},
	"Teaching Faculty": {
		src: "/gallery/milestone-6.webp",
		alt: "Homeopathic repertory reference books beside corked globule vials"
	}
};
function StackingMilestoneCard({ item, index, total }) {
	const reduce = useReducedMotion();
	const cardRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: cardRef,
		offset: ["start center", "end start"]
	});
	const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1 - (total - 1 - index) * .012]);
	ICONS[item.icon];
	const isPresent = item.year.toLowerCase().includes("present");
	const media = MILESTONE_IMAGES[item.title] ?? {
		src: "/gallery/best-achievements.webp",
		alt: item.title
	};
	return /* @__PURE__ */ jsx("div", {
		ref: cardRef,
		className: "sticky",
		style: {
			top: `calc(7.5rem + ${index * 14}px)`,
			zIndex: index + 1
		},
		children: /* @__PURE__ */ jsx(motion.article, {
			style: { scale },
			initial: reduce ? false : {
				opacity: 0,
				y: 24
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				amount: .15
			},
			transition: {
				duration: .5,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#29236E]/12 shadow-lg shadow-[#29236E]/6 origin-top",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid lg:grid-cols-12 items-stretch",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-4 p-5 sm:p-6 bg-[#F7F6F1] border-b lg:border-b-0 lg:border-r border-[#29236E]/10 flex flex-col justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between gap-3 mb-3.5",
						children: [/* @__PURE__ */ jsxs("span", {
							className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${isPresent ? "bg-[#EDF3E7] text-[#557D2C] border border-[#8CC63E]/40" : "bg-white text-[#29236E] border border-[#29236E]/12"}`,
							children: [/* @__PURE__ */ jsx(Calendar, {
								className: "size-3.5 text-[#8CC63E]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: item.year })]
						}), /* @__PURE__ */ jsxs("span", {
							className: "font-heading text-xs font-bold text-[#29236E]/55",
							children: [
								String(index + 1).padStart(2, "0"),
								" / ",
								String(total).padStart(2, "0")
							]
						})]
					}), /* @__PURE__ */ jsxs(motion.div, {
						initial: reduce ? false : {
							opacity: 0,
							x: -26,
							scale: .98
						},
						whileInView: {
							opacity: 1,
							x: 0,
							scale: 1
						},
						viewport: {
							once: false,
							amount: .2
						},
						transition: {
							duration: .6,
							delay: .08,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#29236E]/12 bg-white",
						children: [/* @__PURE__ */ jsx(Image, {
							src: media.src,
							alt: media.alt,
							fill: true,
							sizes: "(min-width: 1024px) 28vw, 90vw",
							className: "object-cover object-top"
						}), /* @__PURE__ */ jsxs(motion.div, {
							initial: reduce ? false : {
								opacity: 0,
								y: 10
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: false,
								amount: .2
							},
							transition: {
								duration: .45,
								delay: .18,
								ease: [
									.16,
									1,
									.3,
									1
								]
							},
							className: "absolute inset-x-2.5 bottom-2.5 rounded-xl border border-white/30 bg-[#16124A]/55 px-3.5 py-2 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-heading text-xs font-semibold text-white truncate",
								children: /* @__PURE__ */ jsx(BlurText, {
									delay: .2,
									stagger: .03,
									duration: .42,
									children: item.title
								})
							}), /* @__PURE__ */ jsxs("span", {
								className: "shrink-0 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#8CC63E]",
								children: [/* @__PURE__ */ jsx("span", {
									className: "size-1.5 rounded-full bg-[#8CC63E]",
									"aria-hidden": "true"
								}), item.year]
							})]
						})]
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "mt-4 pt-3.5 border-t border-[#29236E]/10 flex items-center gap-2 text-xs text-[#34443A]",
						children: [
							/* @__PURE__ */ jsx(CheckCircle2, {
								className: "size-4 text-[#8CC63E] shrink-0",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "font-medium",
								children: "Verified Clinical Credential"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-xs font-semibold text-[#29236E]/80",
								children: "Dr. Neeta Parmar"
							})
						]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-between bg-white",
					children: [/* @__PURE__ */ jsxs(motion.div, {
						initial: reduce ? false : {
							opacity: 0,
							x: 22
						},
						whileInView: {
							opacity: 1,
							x: 0
						},
						viewport: {
							once: false,
							amount: .2
						},
						transition: {
							duration: .55,
							delay: .08,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#557D2C] mb-3",
								children: [/* @__PURE__ */ jsx("span", {
									className: "h-px w-5 bg-[#8CC63E]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ jsx("span", { children: "Dr. Neeta Parmar's Professional Path" })]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-base sm:text-[17px] text-[#34443A] font-normal leading-[1.8]",
								children: /* @__PURE__ */ jsxs(BlurText, {
									delay: .14,
									stagger: .015,
									duration: .42,
									children: [
										"“",
										item.text,
										"”"
									]
								})
							}),
							/* @__PURE__ */ jsxs(motion.div, {
								initial: reduce ? false : {
									opacity: 0,
									y: 12
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: {
									once: false,
									amount: .2
								},
								transition: {
									duration: .5,
									delay: .2,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "mt-5 rounded-xl bg-[#EDF3E7]/65 p-4 border border-[#8CC63E]/25 border-l-[3px] border-l-[#8CC63E]",
								children: [/* @__PURE__ */ jsx("h4", {
									className: "text-[11px] font-bold text-[#29236E] uppercase tracking-[0.14em] mb-1",
									children: "Practice Scope & Expertise"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs sm:text-[13px] text-[#4e5f54] leading-relaxed",
									children: "Formal postgraduate certifications, institutional appointments, and specialized master homeopathy training across Gujarat and Maharashtra."
								})]
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-5 pt-3.5 border-t border-[#29236E]/10 flex items-center justify-end text-xs",
						children: /* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1.5 font-semibold text-[#557D2C]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "size-1.5 rounded-full bg-[#8CC63E]",
								"aria-hidden": "true"
							}), index < total - 1 ? "Scroll for next milestone" : "Final milestone"]
						})
					})]
				})]
			})
		})
	});
}
function JourneyTimeline({ items }) {
	return /* @__PURE__ */ jsx("div", {
		className: "relative mx-auto mt-10 sm:mt-14 w-full space-y-10 sm:space-y-14 pb-12",
		children: items.map((item, idx) => /* @__PURE__ */ jsx(StackingMilestoneCard, {
			item,
			index: idx,
			total: items.length
		}, item.title))
	});
}
// src/components/AboutDoctorButtons.tsx
function AboutDoctorButtons() {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-center gap-4 pt-2",
		children: [/* @__PURE__ */ jsx(BrandButton, {
			href: "/book-appointment",
			variant: "primary",
			children: "Book Consultation"
		}), /* @__PURE__ */ jsx(BrandButton, {
			href: "/contact",
			variant: "outline",
			children: "Contact Clinic"
		})]
	});
}
// src/components/AboutAnimatedContent.tsx
var EASE_OUT = [
	.16,
	1,
	.3,
	1
];
function AboutAnimatedContent({ doctor, reviews, journey, whatMakesUsBest }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("section", {
			className: "bg-[#F7F6F1] py-16 sm:py-20 lg:py-24 overflow-hidden",
			"aria-labelledby": "welcome-heading",
			children: /* @__PURE__ */ jsx("div", {
				className: "wrap",
				children: /* @__PURE__ */ jsx("div", {
					className: "rounded-3xl sm:rounded-[2.25rem] border border-[#29236E]/12 bg-white p-7 sm:p-10 lg:p-12 shadow-sm",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid items-center gap-10 lg:grid-cols-12 lg:gap-12",
						children: [/* @__PURE__ */ jsxs(motion.div, {
							initial: reduce ? false : {
								opacity: 0,
								x: -20
							},
							whileInView: {
								opacity: 1,
								x: 0
							},
							viewport: {
								once: true,
								margin: "-40px"
							},
							transition: {
								duration: .65,
								ease: EASE_OUT
							},
							className: "lg:col-span-7 space-y-6",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
									children: [/* @__PURE__ */ jsx("span", {
										className: "h-px w-5 bg-[#8CC63E]",
										"aria-hidden": "true"
									}), "Her Achievements"]
								}), /* @__PURE__ */ jsx("h2", {
									id: "welcome-heading",
									className: "mt-3 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#29236E] leading-[1.14] tracking-tight",
									children: /* @__PURE__ */ jsxs(BlurText, { children: ["Welcome · ", /* @__PURE__ */ jsx("span", {
										className: "text-[#557D2C]",
										children: "About Her"
									})] })
								})] }),
								/* @__PURE__ */ jsxs("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ jsx("div", {
										className: "rounded-2xl border border-[#8CC63E]/30 border-l-[3px] border-l-[#8CC63E] bg-[#EDF3E7] p-5 sm:p-6",
										children: /* @__PURE__ */ jsx("p", {
											className: "text-base sm:text-lg font-semibold text-[#29236E] leading-relaxed",
											children: "She has graduated from Swami Vivekananda Homoeopathic Medical College, Bhavnagar in 2011."
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "rounded-2xl border border-[#29236E]/10 bg-[#F7F6F1] p-5 sm:p-6",
										children: /* @__PURE__ */ jsx("p", {
											className: "text-sm sm:text-base text-[#34443A] leading-[1.78]",
											children: "She has completed her post graduation at Ahmedabad Homeopathic Medical College which is affiliated with Hemchandracharya North Gujarat University, Patan in special subject of Repertory, June 2016."
										})
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pt-1",
									children: /* @__PURE__ */ jsx(AboutDoctorButtons, {})
								})
							]
						}), /* @__PURE__ */ jsx(motion.div, {
							initial: reduce ? false : {
								opacity: 0,
								y: 24
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								amount: .12
							},
							transition: {
								duration: .65,
								ease: EASE_OUT
							},
							className: "lg:col-span-5 mx-auto w-full max-w-md",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl border border-[#29236E]/12 bg-[#F0EEF7] p-4 sm:p-5",
								children: [/* @__PURE__ */ jsx("div", {
									className: "group relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-[#29236E]/10 bg-[#EDF3E7]",
									children: /* @__PURE__ */ jsx(Image, {
										src: doctor?.photo || "/gallery/doc.webp",
										alt: doctor?.photoAlt || doctor?.name || "Dr. Neeta Parmar - Chief Homoeopathic Consultant",
										fill: true,
										priority: true,
										sizes: "(min-width: 1024px) 34vw, 90vw",
										className: "object-cover object-[50%_16%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-4 rounded-2xl bg-white px-5 py-4 border border-[#29236E]/10 text-center",
									children: [/* @__PURE__ */ jsx("p", {
										className: "font-heading text-base sm:text-lg font-semibold text-[#29236E] leading-tight",
										children: doctor?.name || "Dr. Neeta Parmar"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs font-semibold text-[#557D2C] tracking-wide",
										children: "B.H.M.S. · M.D. (Repertory)"
									})]
								})]
							})
						})]
					})
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section relative overflow-x-clip bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-y border-[#29236E]/8",
			"aria-labelledby": "journey-heading",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [/* @__PURE__ */ jsxs(motion.div, {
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
						duration: .6,
						ease: EASE_OUT
					},
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								}),
								"Clinical Milestones",
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								})
							]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "journey-heading",
							className: "mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight",
							children: /* @__PURE__ */ jsxs(BlurText, { children: ["Experience & ", /* @__PURE__ */ jsx("span", {
								className: "text-[#557D2C]",
								children: "Qualifications"
							})] })
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3.5 text-sm sm:text-base text-[#34443A] leading-relaxed",
							children: "Clinical practice, advanced postgraduate training, and academic faculty roles across Gujarat."
						})
					]
				}), /* @__PURE__ */ jsx(JourneyTimeline, { items: journey })]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section relative overflow-hidden bg-[#F7F6F1] py-16 sm:py-20 lg:py-24",
			"aria-labelledby": "best-heading",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [/* @__PURE__ */ jsxs(motion.div, {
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
						duration: .6,
						ease: EASE_OUT
					},
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								}),
								"Clinical Excellence",
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								})
							]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "best-heading",
							className: "mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight",
							children: /* @__PURE__ */ jsxs(BlurText, { children: ["What Makes Us ", /* @__PURE__ */ jsx("span", {
								className: "text-[#557D2C]",
								children: "Best"
							})] })
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3.5 text-sm sm:text-base text-[#34443A] leading-relaxed",
							children: "Medicine services, clinical practice, achievements, and vision & mission."
						})
					]
				}), /* @__PURE__ */ jsx(BestShowcase, { tabs: whatMakesUsBest })]
			})
		}),
		reviews.length > 0 && /* @__PURE__ */ jsx("section", {
			className: "relative bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-t border-[#29236E]/8",
			"aria-labelledby": "about-testimonials-heading",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap relative",
				children: [/* @__PURE__ */ jsxs(motion.div, {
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
						duration: .6,
						ease: EASE_OUT
					},
					className: "mx-auto max-w-xl text-center",
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								}),
								"Patient Feedback",
								/* @__PURE__ */ jsx("span", {
									className: "h-px w-4 bg-[#8CC63E]",
									"aria-hidden": "true"
								})
							]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "about-testimonials-heading",
							className: "mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight",
							children: /* @__PURE__ */ jsx(BlurText, { children: "Patient's Testimonials" })
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm sm:text-base text-[#34443A] leading-relaxed",
							children: "Our treatment always speaks louder than us. We have a large number of happy & satisfied patients."
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-8",
					children: /* @__PURE__ */ jsx(TestimonialSlider, {
						reviews,
						theme: "light"
					})
				})]
			})
		})
	] });
}
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const JOURNEY = [
		{
			icon: "Stethoscope",
			title: "Chief Homeo Consultant",
			year: "Present",
			text: "She is a chief homoeopathic consultant at 1) Dr Neeta's Homoeo Health Care at Bhavnagar 2) Homeo Health Care & Pharmacy at Ahmedabad."
		},
		{
			icon: "Award",
			title: "Advance Homeopathy",
			year: "2016",
			text: "She has been awarded the degree of Certificate Course in Advance Homoeopathy by Maharashtra University of Health Sciences, Nashik, Maharashtra."
		},
		{
			icon: "GraduationCap",
			title: "Masters of Homeopathy",
			year: "2016 July",
			text: "Along with that she has gone through training with Masters of Homoeopathy at The Other Song – International Academy of Advanced Homoeopathy, Mumbai for six months duration, and received the Certificate of Master Course in Advance Homoeopathy."
		},
		{
			icon: "Hospital",
			title: "Visiting Homeo Consultant",
			year: "2017",
			text: "She had worked as a visiting homoeopathic consultant at Jivraj Mehta Hospital, Ahmedabad."
		},
		{
			icon: "ClipboardList",
			title: "PCHM",
			year: "2014",
			text: "She has acquired administrative excellence after pursuing her PCHM (Post Graduate Certificate Course in Hospital Management) and healthcare management from New Delhi."
		},
		{
			icon: "Presentation",
			title: "Teaching Faculty",
			year: "Present",
			text: "Recently she is rendering her service as a teaching faculty (HOD & Associate Professor) in the department of Homoeopathic Pharmacy at Shree Swaminarayan Homoeopathy Medical College, Kalol (Gujarat) since July 2017."
		}
	];
	const WHAT_MAKES_US_BEST = [
		{
			icon: "Pill",
			title: "Medicine Services",
			image: "/gallery/best-medicine-services.webp",
			imageAlt: "Homeopathy medicine bottles and pills on a wooden table"
		},
		{
			icon: "Stethoscope",
			title: "Practice Experience",
			image: "/gallery/best-practice-experience.webp",
			imageAlt: "Doctors at work in the clinic"
		},
		{
			icon: "Award",
			title: "Achievements",
			image: "/gallery/best-achievements.webp",
			imageAlt: "Dr. Neeta Parmar at her consultation desk"
		},
		{
			icon: "Target",
			title: "Vision & Mission",
			image: "/gallery/best-vision-mission.webp",
			imageAlt: "Medicines being prepared in the clinic dispensary",
			blocks: [{
				heading: "Mission",
				lines: ["As she understood in homoeopathy, every being is an individual, a unique creation and whole in itself.", "She wishes to practise in an unbiased manner, always listening attentively to the patient and reaching the similimum by unfolding the altered pattern in each case in a scientific and systematic way."]
			}, {
				heading: "Vision",
				lines: ["To give relief of disease or problem and bring the patient to a healthy state by the best possible efforts, through homoeopathic remedies.", "To spread the awareness of the homoeopathic system of medicine at the maximum level."]
			}]
		}
	];
	const [meta, doctor, testimonials] = await Promise.all([
		buildMetadata({
			path: "/about",
			title: "About Us | Dr. Neeta Parmar, Homoeopathic Consultant",
			description: "About Homeo-Healing and Dr. Neeta Parmar: education, post-graduation in Repertory, advanced homoeopathy training, clinical and teaching experience in Bhavnagar and Ahmedabad."
		}),
		getDoctor().catch(() => null),
		getTestimonials().catch(() => [])
	]);
	const reviews = testimonials.length > 0 ? testimonials.slice(0, 5) : TESTIMONIALS;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Dr. Neeta's Homeo Health Care",
		"title": "About Us",
		"intro": TAGLINE,
		"crumbs": [{ label: "About Us" }],
		"bannerImage": "/gallery/about-banner-homeo.webp"
	})}${renderComponent($$result, "AboutAnimatedContent", AboutAnimatedContent, {
		"doctor": doctor,
		"reviews": reviews,
		"journey": JOURNEY,
		"whatMakesUsBest": WHAT_MAKES_US_BEST,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/AboutAnimatedContent",
		"client:component-export": "AboutAnimatedContent"
	})}${doctor && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLdString([{
		"@context": "https://schema.org",
		"@type": "Physician",
		name: doctor.name,
		url: `${SITE_URL}/about`,
		medicalSpecialty: "Homeopathic",
		...doctor.photo && { image: doctor.photo.startsWith("http") ? doctor.photo : `${SITE_URL}${doctor.photo}` },
		alumniOf: entriesFor(doctor, "education").map((e) => e.institution).filter(Boolean),
		worksFor: { "@id": `${SITE_URL}/#clinic` }
	}, breadcrumbJsonLd([{
		name: "Home",
		path: "/"
	}, {
		name: "About",
		path: "/about"
	}])]))}<\/script>`}` })}`;
}, "/src/pages/about.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/about.astro";
var $$url = "/about";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
