import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { g as createComponent, h as Image, i as buildMetadata, o as BrandButton, p as BlurText, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { motion, useReducedMotion } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { HeartHandshake, ShieldCheck, Smile } from "lucide-react";
import { t as TestimonialSlider } from "./TestimonialSlider_Dk4rAdvy.mjs";
import { i as TESTIMONIALS_INTRO, r as TESTIMONIALS } from "./clinic_CZ0Gg0Ow.mjs";
import { p as getTestimonials } from "./data_DEb0H6Mm.mjs";
// src/components/home/AloeHeroSection.tsx
/** Cohesive Homeo-Healing photographs for the hero showcase strip */
var HERO_IMAGES = [
	{
		src: "/gallery/hero-homeo-globules.webp",
		alt: "Homeopathic sugar globules in a wooden spoon with fresh mint and chamomile",
		objectPosition: "center center"
	},
	{
		src: "/gallery/hero-homeo-tinctures.webp",
		alt: "Amber glass homeopathic tincture dropper bottles surrounded by calendula and eucalyptus",
		objectPosition: "center center"
	},
	{
		src: "/gallery/best-medicine-services.webp",
		alt: "Natural homeopathic globules and botanical remedies on warm wood",
		objectPosition: "center center"
	},
	{
		src: "/gallery/hero-homeo-herbs.webp",
		alt: "Medicinal chamomile, calendula, and sage in a stone mortar and pestle",
		objectPosition: "center center"
	},
	{
		src: "/gallery/hero-homeo-dropper.webp",
		alt: "Homeopathic remedy drops gently dispensed into pure water",
		objectPosition: "center center"
	},
	{
		src: "/gallery/hero-homeo-apothecary.webp",
		alt: "Sunlit wooden homeopathic apothecary cabinet with remedy bottles and greenery",
		objectPosition: "center center"
	}
];
function AloeHeroSection() {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": "Hero Banner",
		className: "relative w-full overflow-hidden bg-[#FAF9F4] pt-28 sm:pt-36 lg:pt-40",
		children: [/* @__PURE__ */ jsx("div", {
			className: "wrap relative z-10 text-center",
			children: /* @__PURE__ */ jsxs(motion.div, {
				initial: reduce ? false : {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .65,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "mx-auto max-w-3xl",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-block text-xs font-bold uppercase tracking-[0.18em] text-accent",
						children: "Dr. Neeta's Homeo Health Care"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-5 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-semibold leading-[1.12] tracking-tight text-forest-800",
						children: /* @__PURE__ */ jsxs(BlurText, {
							immediate: true,
							stagger: .055,
							duration: .6,
							children: [
								"Prioritizing Your Health",
								/* @__PURE__ */ jsx("br", {}),
								"For A ",
								/* @__PURE__ */ jsx("span", {
									className: "text-emerald-600",
									children: "Better Life"
								})
							]
						})
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-5 max-w-xl text-sm sm:text-base md:text-[17px] leading-relaxed text-ink-soft",
						children: /* @__PURE__ */ jsx(BlurText, {
							immediate: true,
							delay: .22,
							stagger: .02,
							duration: .48,
							children: "At Dr. Neeta's Homeo Health Care, we follow the natural principle of “like cures like.” Our mission of compassion and vision of excellence deliver holistic care."
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4",
						children: [/* @__PURE__ */ jsx(BrandButton, {
							href: "/about",
							variant: "green",
							size: "lg",
							children: "Know More"
						}), /* @__PURE__ */ jsx(BrandButton, {
							href: "/treatments",
							variant: "outline",
							size: "lg",
							children: "View Treatments"
						})]
					})
				]
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative mt-10 sm:mt-14 w-full bg-gradient-to-b from-[#FAF9F4] via-[#FAF9F4] to-[#FAF9F4]",
			children: [/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 z-10 h-12 sm:h-16 md:h-20 w-full overflow-hidden",
				children: /* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 1440 90",
					preserveAspectRatio: "none",
					className: "h-full w-full block",
					children: [/* @__PURE__ */ jsx("path", {
						d: "M0,0 L1440,0 L1440,86 Q720,-8 0,86 Z",
						fill: "#FAF9F4"
					}), /* @__PURE__ */ jsx("path", {
						d: "M0,84 Q720,-10 1440,84",
						fill: "none",
						stroke: "#8CC63E",
						strokeOpacity: "0.55",
						strokeWidth: "1.75",
						strokeDasharray: "6 6"
					})]
				})
			}), /* @__PURE__ */ jsx("div", {
				className: "relative overflow-hidden pt-2 sm:pt-3 pb-4",
				children: /* @__PURE__ */ jsx("div", {
					className: "hero-ticker-track flex w-max gap-2.5 sm:gap-3.5 hover:[animation-play-state:paused]",
					children: [...HERO_IMAGES, ...HERO_IMAGES].map((img, idx) => /* @__PURE__ */ jsx("div", {
						className: "relative h-[220px] w-[260px] sm:h-[265px] sm:w-[310px] md:h-[295px] md:w-[340px] lg:h-[320px] lg:w-[22vw] shrink-0 overflow-hidden rounded-xl border border-forest-800/10 bg-sage-100 shadow-sm",
						children: /* @__PURE__ */ jsx(Image, {
							src: img.src,
							alt: idx < HERO_IMAGES.length ? img.alt : "",
							"aria-hidden": idx >= HERO_IMAGES.length,
							fill: true,
							priority: idx < 4,
							sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 310px, 260px",
							className: "object-cover transition-transform duration-700 hover:scale-105",
							style: { objectPosition: img.objectPosition ?? "center center" }
						})
					}, `${img.src}-${idx}`))
				})
			})]
		})]
	});
}
// src/components/home/ClinicIntroLive.tsx
function ClinicIntroLive() {
	return /* @__PURE__ */ jsx("section", {
		className: "bg-[#F7F6F1] py-16 sm:py-20 lg:py-24",
		children: /* @__PURE__ */ jsx("div", {
			className: "wrap",
			children: /* @__PURE__ */ jsx(motion.div, {
				initial: {
					opacity: 0,
					y: 20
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
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "rounded-3xl sm:rounded-[2.25rem] border border-[#29236E]/12 bg-white p-7 sm:p-10 lg:p-12 shadow-sm",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "lg:col-span-5 flex flex-col",
						children: /* @__PURE__ */ jsx("div", {
							className: "relative flex-1 min-h-[340px] sm:min-h-[420px] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#29236E]/10 bg-[#EDF3E7]",
							children: /* @__PURE__ */ jsx(Image, {
								src: "/gallery/doc.webp",
								alt: "Dr. Neeta Parmar (BHMS, MD) at Dr. Neeta's Homeo Health Care",
								fill: true,
								sizes: "(min-width: 1024px) 38vw, 90vw",
								className: "object-cover object-top"
							})
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10 py-1",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EC008C]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "h-px w-6 bg-[#EC008C]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Dr. Neeta's Homeo Health Care" })]
						}), /* @__PURE__ */ jsx("h2", {
							className: "mt-3.5 font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold text-[#29236E] leading-[1.16] tracking-tight",
							children: /* @__PURE__ */ jsx(BlurText, { children: "Yes! Homeopathy treatment is highly effective." })
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "grid gap-7 sm:grid-cols-12 items-end",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-7 space-y-5",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-3.5 text-sm sm:text-[15px] text-[#34443A] leading-[1.72]",
										children: [
											/* @__PURE__ */ jsx("p", {
												className: "font-semibold text-[#29236E]",
												children: /* @__PURE__ */ jsx(BlurText, {
													delay: .1,
													stagger: .025,
													duration: .48,
													children: "Want to know why? Because it boosts immune system and body's healing power."
												})
											}),
											/* @__PURE__ */ jsx("p", { children: "The aspect which makes Homeopathy different from other conventional medications is its way of treatment. A Homeopathy doctor understands the personality and emotions of the patient for knowing the complete nature of his body." }),
											/* @__PURE__ */ jsx("p", { children: "The main goal of this treatment is to cure the complete body, instead of emphasizing on any single problem." })
										]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "pt-1",
										children: /* @__PURE__ */ jsx(BrandButton, {
											href: "/book-appointment",
											variant: "primary",
											children: "Booked an appointment"
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-2 gap-4 pt-4 border-t border-[#29236E]/10",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-[#EDF3E7] px-4 py-3.5 border border-[#8CC63E]/25",
											children: [/* @__PURE__ */ jsx("p", {
												className: "font-heading text-2xl sm:text-3xl font-semibold text-[#29236E] leading-none",
												children: "2"
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1.5 text-xs text-[#34443A] font-medium",
												children: "Bhavnagar & Ahmedabad Clinics"
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-[#F0EEF7] px-4 py-3.5 border border-[#29236E]/10",
											children: [/* @__PURE__ */ jsx("p", {
												className: "font-heading text-2xl sm:text-3xl font-semibold text-[#29236E] leading-none",
												children: "16"
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1.5 text-xs text-[#34443A] font-medium",
												children: "Treatment Categories"
											})]
										})]
									})
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "sm:col-span-5",
								children: /* @__PURE__ */ jsx("div", {
									className: "relative aspect-square w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#29236E]/10 bg-[#F0EEF7]",
									children: /* @__PURE__ */ jsx(Image, {
										src: "/gallery/consultation-2.webp",
										alt: "Dr. Neeta Parmar with clinical team during homeopathic consultation",
										fill: true,
										sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 38vw, 90vw",
										className: "object-cover object-top"
									})
								})
							})]
						})]
					})]
				})
			})
		})
	});
}
// src/components/home/MythsVsFacts.tsx
var CONDITIONS = [
	"Diabetes",
	"Thyroid",
	"Women Health",
	"Arthritis",
	"Infertility",
	"Sinusitis",
	"Hypertension",
	"Hair & Skin",
	"Allergy",
	"Asthma",
	"Migraine",
	"Spondylitis",
	"Children Diseases"
];
function MythsVsFacts() {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ jsx("section", {
		className: "section relative overflow-hidden bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-y border-[#29236E]/8",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap",
			children: [/* @__PURE__ */ jsxs(motion.div, {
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
					margin: "-40px"
				},
				transition: {
					duration: .6,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
						children: "Truth & Awareness"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-2.5 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight leading-tight",
						children: /* @__PURE__ */ jsxs(BlurText, { children: [
							"Myths and Facts about",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-[#557D2C]",
								children: "HOMEOPATHY"
							})
						] })
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 text-base sm:text-lg font-medium text-[#34443A]",
						children: /* @__PURE__ */ jsx(BlurText, {
							delay: .1,
							stagger: .022,
							duration: .45,
							children: "Take advantage of homeopathy for living a healthy life and stop your search for the best Homeopathy Hospital in Bhavnagar."
						})
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-10 sm:mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12 items-stretch",
				children: [/* @__PURE__ */ jsx(motion.div, {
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
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#29236E]/12 bg-white shadow-xs",
					children: /* @__PURE__ */ jsxs("div", {
						className: "p-7 sm:p-9 lg:p-10 flex-1 flex flex-col justify-between gap-7",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "space-y-5 text-[15px] sm:text-base text-[#34443A] leading-[1.82]",
							children: [/* @__PURE__ */ jsx("p", { children: "It is believed that Homeopathy treatment is slowly acting, But in many diseases like diarrhea, minor infection and fever it acts faster than other treatments. In chronic diseases like diabetes, high or low blood pressure etc, Homeopathy medicines may take time to heal, but it can eradicate the disease completely. Unlike other treatments in which patient needs to take lifetime medications, homeopathy will bless you with medicine free life after treatment. Homeopathy treatment never leads to unnatural changes and patient feels healthy and fit through this treatment." }), /* @__PURE__ */ jsx("p", { children: "There are wide array of Homeopathy hospitals in Bhavnagar but Dr.Neeta's Homeopathy Clinic run by Dr.Neeta has its own identity. She brings on the table her decades of experience in homeopathy and cures various diseases through her expertise. Whether you are looking for treatment of diabetes, thyroid, women health, arthritis, infertility, sinusitis, hypertension, hair, skin, allergy, asthma, migraine, spondylitis, or children diseases, everything is cured in this homeopathy hospital. Treatment involves complete health evaluation of the patients, thus catering nothing but healthy life to them. You can call this homeopathy hospital as one stop solution for all your health related problems." })]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-5 border-t border-[#29236E]/10 pt-6",
							children: [/* @__PURE__ */ jsx("div", {
								className: "overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
								children: /* @__PURE__ */ jsx("div", {
									className: "hero-ticker-track flex w-max items-center gap-2 hover:[animation-play-state:paused]",
									children: [...CONDITIONS, ...CONDITIONS].map((item, idx) => /* @__PURE__ */ jsxs("span", {
										"aria-hidden": idx >= CONDITIONS.length,
										className: "inline-flex items-center gap-1.5 rounded-full bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-semibold text-[#29236E] border border-[#8CC63E]/30 shrink-0",
										children: [/* @__PURE__ */ jsx("span", { className: "size-1.5 rounded-full bg-[#8CC63E]" }), item]
									}, `${item}-${idx}`))
								})
							}), /* @__PURE__ */ jsx("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ jsx(BrandButton, {
									href: "/about",
									variant: "primary",
									size: "md",
									children: "Know More"
								})
							})]
						})]
					})
				}), /* @__PURE__ */ jsx(motion.div, {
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
						delay: .08,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "lg:col-span-5 flex",
					children: /* @__PURE__ */ jsx("div", {
						className: "group relative min-h-[300px] sm:min-h-[360px] w-full overflow-hidden rounded-2xl",
						children: /* @__PURE__ */ jsx(Image, {
							src: "/gallery/hero-homeo-herbs.webp",
							alt: "Natural homeopathic botanicals in a mortar and pestle",
							fill: true,
							sizes: "(min-width: 1024px) 38vw, 94vw",
							className: "object-cover transition-transform duration-700 ease-out group-hover:scale-105"
						})
					})
				})]
			})]
		})
	});
}
// src/components/home/WhyHomeopathySection.tsx
var PILLARS = [
	{
		icon: ShieldCheck,
		label: "No Side Effects"
	},
	{
		icon: HeartHandshake,
		label: "Whole-Person Care"
	},
	{
		icon: Smile,
		label: "All Age Groups"
	}
];
function WhyHomeopathySection() {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ jsx("section", {
		className: "section relative overflow-hidden bg-[#F7F6F1] py-16 sm:py-20 lg:py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap",
			children: [/* @__PURE__ */ jsxs(motion.div, {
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
					margin: "-40px"
				},
				transition: {
					duration: .6,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]",
						children: "Gentle & Proven"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-2.5 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight leading-tight",
						children: /* @__PURE__ */ jsxs(BlurText, { children: [
							"Why to go with",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-[#557D2C]",
								children: "HOMEOPATHY"
							})
						] })
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 text-base sm:text-lg font-medium text-[#34443A]",
						children: /* @__PURE__ */ jsx(BlurText, {
							delay: .1,
							stagger: .03,
							duration: .48,
							children: "Homeopathic medicines are safe and acting very gently!"
						})
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-12 sm:mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14 items-center",
				children: [/* @__PURE__ */ jsx(motion.div, {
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
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "lg:col-span-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#29236E]/12 bg-white shadow-sm",
						children: /* @__PURE__ */ jsx(Image, {
							src: "/gallery/hero-homeo-apothecary.webp",
							alt: "Sunlit homeopathic apothecary sanctuary with botanical greenery and amber remedy bottles",
							fill: true,
							sizes: "(min-width: 1024px) 46vw, 94vw",
							className: "object-cover transition-transform duration-700 ease-out group-hover:scale-105"
						})
					})
				}), /* @__PURE__ */ jsxs(motion.div, {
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
						delay: .08,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "lg:col-span-6 space-y-6",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap items-center gap-3 pb-5 border-b border-[#29236E]/12",
							children: PILLARS.map((item) => {
								const Icon = item.icon;
								return /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-2 rounded-full border border-[#8CC63E]/35 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-[#29236E]",
									children: [/* @__PURE__ */ jsx(Icon, {
										className: "size-3.5 text-[#557D2C]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("span", { children: item.label })]
								}, item.label);
							})
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base sm:text-[17px] text-[#34443A] leading-[1.85]",
							children: "It is proven that it has no side effect as well no interaction with any other pathy like modern medicine. Homeopathy is a science in which we are giving medicine which affects the whole person not a single disease/problem. In many disease only modern medicine gives just temporary relief on the other hand homeopathy medicine are best work in reversible diseases and gives permanent cure......"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "rounded-2xl border border-[#8CC63E]/30 border-l-[3px] border-l-[#8CC63E] bg-[#EDF3E7] p-5 sm:p-6",
							children: /* @__PURE__ */ jsx("p", {
								className: "text-sm sm:text-base font-semibold text-[#29236E] leading-relaxed",
								children: "Homeopathic medicines are widely acceptable because it is suitable for all age group from pediatric to geriatric and it's sweet taste which gives attraction & acceptance towards this medicines."
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "pt-2",
							children: /* @__PURE__ */ jsx(BrandButton, {
								href: "/treatments",
								variant: "green",
								children: "View Treatments"
							})
						})
					]
				})]
			})]
		})
	});
}
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [meta, testimonials] = await Promise.all([buildMetadata({
		path: "/",
		title: "Dr. Neeta's Homeo Health Care | Bhavnagar & Ahmedabad",
		description: "Classical homeopathic clinic in Bhavnagar & Ahmedabad led by Dr. Neeta Parmar (BHMS, MD). Gentle, side-effect-free constitutional treatment for chronic & acute ailments."
	}), getTestimonials().catch(() => [])]);
	const reviews = testimonials.length > 0 ? testimonials.slice(0, 5) : TESTIMONIALS;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AloeHeroSection", AloeHeroSection, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/home/AloeHeroSection",
		"client:component-export": "AloeHeroSection"
	})}${renderComponent($$result, "ClinicIntroLive", ClinicIntroLive, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/home/ClinicIntroLive",
		"client:component-export": "ClinicIntroLive"
	})}${renderComponent($$result, "MythsVsFacts", MythsVsFacts, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/home/MythsVsFacts",
		"client:component-export": "MythsVsFacts"
	})}${renderComponent($$result, "WhyHomeopathySection", WhyHomeopathySection, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/home/WhyHomeopathySection",
		"client:component-export": "WhyHomeopathySection"
	})}${maybeRenderHead($$result)}<section class="relative overflow-hidden bg-gradient-to-b from-[#F5EFF7] via-[#F5EFF7] to-[#FAF9F4] py-20 lg:py-28 border-t border-[#8CC63E]/20" aria-labelledby="h-testimonials"><div aria-hidden="true" class="pointer-events-none absolute -top-36 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full bg-[#8CC63E]/10 blur-3xl"></div><div aria-hidden="true" class="pointer-events-none absolute -bottom-36 right-[-100px] h-72 w-72 rounded-full bg-[#29236E]/6 blur-3xl"></div><div class="wrap relative z-10"><div class="mx-auto max-w-2xl text-center mb-12 sm:mb-16"><span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#EC008C] mb-3">Patient Feedback</span><h2 id="h-testimonials" data-split class="font-serif text-[clamp(2.1rem,4.5vw,3.3rem)] font-bold leading-tight tracking-tight text-[#29236E]">Patient&apos;s Testimonials</h2><p class="mt-3 text-base text-ink-soft leading-relaxed">${TESTIMONIALS_INTRO}</p></div>${renderComponent($$result, "TestimonialSlider", TestimonialSlider, {
		"reviews": reviews,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/TestimonialSlider",
		"client:component-export": "TestimonialSlider"
	})}</div></section>` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
