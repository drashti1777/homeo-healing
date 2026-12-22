import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, p as maybeRenderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { a as jsonLdString, g as createComponent, h as Image, i as buildMetadata, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/components/ClinicGallery.tsx
var EASE_OUT$1 = [
	.16,
	1,
	.3,
	1
];
function ClinicGallery({ sections }) {
	const reduce = useReducedMotion();
	const [activeTab, setActiveTab] = useState("all");
	const [index, setIndex] = useState(null);
	const [mounted, setMounted] = useState(false);
	const closeBtn = useRef(null);
	const opener = useRef(null);
	const touchX = useRef(null);
	useEffect(() => {
		setMounted(true);
	}, []);
	const allImages = useMemo(() => sections.flatMap((s) => s.images.map((img) => ({
		...img,
		sectionId: s.id,
		sectionTitle: s.title
	}))), [sections]);
	const visibleImages = useMemo(() => {
		if (activeTab === "all") return allImages;
		return allImages.filter((img) => img.sectionId === activeTab);
	}, [allImages, activeTab]);
	const current = index === null ? null : visibleImages[index];
	const close = useCallback(() => {
		setIndex(null);
		requestAnimationFrame(() => opener.current?.focus());
	}, []);
	const step = useCallback((d) => {
		setIndex((i) => i === null ? i : (i + d + visibleImages.length) % visibleImages.length);
	}, [visibleImages.length]);
	useEffect(() => {
		if (index === null) return;
		document.body.style.overflow = "hidden";
		closeBtn.current?.focus();
		const onKey = (e) => {
			if (e.key === "Escape") close();
			else if (e.key === "ArrowRight") step(1);
			else if (e.key === "ArrowLeft") step(-1);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [
		index,
		close,
		step
	]);
	const tabs = [{
		id: "all",
		label: "All Photos",
		count: allImages.length
	}, ...sections.map((s) => ({
		id: s.id,
		label: s.title,
		count: s.images.length
	}))];
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				y: -24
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
				ease: EASE_OUT$1
			},
			className: "mx-auto max-w-3xl text-center mb-12",
			children: [/* @__PURE__ */ jsx("h2", {
				id: "g-photos",
				className: "font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-forest-950 leading-tight",
				children: "A Modern, Healing Environment"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-3 text-base text-ink-soft",
				children: "Click on any category to view specific clinic areas, or tap any photograph to inspect in high resolution."
			})]
		}),
		/* @__PURE__ */ jsx(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				y: -16
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				margin: "-30px"
			},
			transition: {
				duration: .5,
				delay: .1,
				ease: EASE_OUT$1
			},
			className: "flex flex-wrap items-center justify-center gap-2.5 pb-12",
			children: tabs.map((tab) => {
				const isActive = activeTab === tab.id;
				return /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setActiveTab(tab.id);
						setIndex(null);
					},
					className: `relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${isActive ? "text-white shadow-lg shadow-forest-900/20 scale-105" : "bg-white text-forest-800 border border-forest-800/10 shadow-xs hover:border-emerald-500/40 hover:bg-emerald-50/50"}`,
					children: [
						isActive && /* @__PURE__ */ jsx(motion.span, {
							layoutId: "clinic-gallery-pill",
							transition: reduce ? { duration: 0 } : {
								type: "spring",
								stiffness: 420,
								damping: 34
							},
							className: "absolute inset-0 rounded-full bg-forest-800 -z-0"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "relative z-10",
							children: tab.label
						}),
						/* @__PURE__ */ jsx("span", {
							className: `relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive ? "bg-white/20 text-white" : "bg-sage-100 text-forest-800"}`,
							children: tab.count
						})
					]
				}, tab.id);
			})
		}),
		/* @__PURE__ */ jsx(motion.div, {
			layout: true,
			className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: /* @__PURE__ */ jsx(AnimatePresence, {
				mode: "popLayout",
				children: visibleImages.map((img, i) => /* @__PURE__ */ jsx(motion.div, {
					layout: !reduce,
					initial: reduce ? false : {
						opacity: 0,
						y: -25,
						scale: .95
					},
					whileInView: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					viewport: {
						once: true,
						margin: "-40px"
					},
					exit: reduce ? { opacity: 0 } : {
						opacity: 0,
						scale: .92,
						transition: { duration: .3 }
					},
					whileHover: reduce ? void 0 : {
						y: -8,
						scale: 1.01,
						transition: { duration: .25 }
					},
					transition: {
						duration: .75,
						delay: reduce ? 0 : i < 6 ? i * .14 : i % 3 * .18,
						ease: EASE_OUT$1
					},
					children: /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: (e) => {
							opener.current = e.currentTarget;
							setIndex(i);
						},
						"aria-label": `Open photo: ${img.alt}`,
						className: "group relative block w-full overflow-hidden rounded-[2rem] bg-sage-50 border border-forest-800/10 shadow-md shadow-forest-900/5 transition-all duration-500 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-950/10 text-left cursor-pointer",
						children: /* @__PURE__ */ jsxs("div", {
							className: "relative aspect-[4/3] w-full overflow-hidden",
							children: [
								/* @__PURE__ */ jsx(Image, {
									src: img.src,
									alt: img.alt,
									fill: true,
									sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
									className: "object-cover transition-transform duration-700 ease-out group-hover:scale-105",
									unoptimized: true
								}),
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "absolute top-4 left-4 z-10",
									children: /* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur-md shadow-md",
										children: [/* @__PURE__ */ jsx("span", { className: "size-1.5 rounded-full bg-emerald-500 animate-pulse" }), /* @__PURE__ */ jsx("span", { children: img.sectionTitle })]
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "absolute bottom-4 right-4 z-10 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0",
									children: /* @__PURE__ */ jsx("span", {
										className: "flex size-10 items-center justify-center rounded-full bg-emerald-500 text-forest-950 shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform",
										children: /* @__PURE__ */ jsx(Maximize2, { className: "size-4" })
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "absolute bottom-4 left-4 right-16 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none",
									children: /* @__PURE__ */ jsx("p", {
										className: "text-xs font-medium text-white/90 line-clamp-1",
										children: img.alt
									})
								})
							]
						})
					})
				}, img.src))
			})
		}),
		mounted && createPortal(/* @__PURE__ */ jsx(AnimatePresence, { children: current && index !== null && /* @__PURE__ */ jsxs(motion.div, {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Photo ${index + 1} of ${visibleImages.length}: ${current.alt}`,
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: reduce ? 0 : .25 },
			className: "fixed inset-0 z-[120] flex flex-col bg-forest-950/60 backdrop-blur-md",
			onClick: (e) => e.target === e.currentTarget && close(),
			onTouchStart: (e) => {
				touchX.current = e.touches[0].clientX;
			},
			onTouchEnd: (e) => {
				if (touchX.current === null) return;
				const dx = e.changedTouches[0].clientX - touchX.current;
				if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
				touchX.current = null;
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between px-6 py-4 text-white",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-semibold",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "rounded-full bg-white/10 px-3 py-1 text-white",
						children: [
							index + 1,
							" / ",
							visibleImages.length
						]
					}), /* @__PURE__ */ jsxs("span", { children: ["• ", current.sectionTitle] })]
				}), /* @__PURE__ */ jsx("button", {
					ref: closeBtn,
					type: "button",
					onClick: close,
					"aria-label": "Close photo viewer",
					className: "grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16",
				onClick: (e) => e.target === e.currentTarget && close(),
				children: [/* @__PURE__ */ jsx(AnimatePresence, {
					mode: "wait",
					initial: false,
					children: /* @__PURE__ */ jsxs(motion.figure, {
						initial: reduce ? { opacity: 1 } : {
							opacity: 0,
							scale: .96
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						exit: reduce ? { opacity: 0 } : {
							opacity: 0,
							scale: .96
						},
						transition: {
							duration: reduce ? 0 : .3,
							ease: EASE_OUT$1
						},
						className: "flex max-h-full flex-col items-center justify-center",
						children: [/* @__PURE__ */ jsx("div", {
							className: "relative overflow-hidden rounded-2xl shadow-2xl",
							children: /* @__PURE__ */ jsx(Image, {
								src: current.src,
								alt: current.alt,
								width: current.width,
								height: current.height,
								sizes: "100vw",
								className: "max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl",
								priority: true,
								unoptimized: true
							})
						}), /* @__PURE__ */ jsx("figcaption", {
							className: "mt-4 max-w-xl text-center text-xs sm:text-sm text-white/80",
							children: current.alt
						})]
					}, current.src)
				}), visibleImages.length > 1 && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => step(-1),
					"aria-label": "Previous photo",
					className: "absolute left-3 top-1/2 -translate-y-1/2 grid size-12 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all hover:bg-white/30 sm:left-6 cursor-pointer",
					children: /* @__PURE__ */ jsx(ChevronLeft, { className: "size-6" })
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => step(1),
					"aria-label": "Next photo",
					className: "absolute right-3 top-1/2 -translate-y-1/2 grid size-12 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all hover:bg-white/30 sm:right-6 cursor-pointer",
					children: /* @__PURE__ */ jsx(ChevronRight, { className: "size-6" })
				})] })]
			})]
		}) }), document.body)
	] });
}
// src/components/ClinicVideo.tsx
/**
* Video with a still poster. Hovering (or focusing) the poster plays a muted preview of the first few seconds;
* pressing play opens the full video with controls. The ~18 MB file is only requested after the visitor
* hovers or presses play, never on page load.
*/
function ClinicVideo({ src, poster, title }) {
	const reduce = useReducedMotion();
	const ref = useRef(null);
	const [started, setStarted] = useState(false);
	const [preview, setPreview] = useState(false);
	const [armed, setArmed] = useState(false);
	const wantPlay = useRef(null);
	const attach = (v) => {
		ref.current = v;
		if (!v) return;
		if (wantPlay.current === "preview") {
			v.muted = true;
			v.loop = true;
			v.play().catch(() => {});
		}
		if (wantPlay.current === "full") {
			v.muted = false;
			v.loop = false;
			v.currentTime = 0;
			v.play().catch(() => {});
		}
	};
	const startPreview = () => {
		if (reduce || started) return;
		wantPlay.current = "preview";
		setPreview(true);
		setArmed(true);
		const v = ref.current;
		if (v) {
			v.muted = true;
			v.loop = true;
			v.play().catch(() => {});
		}
	};
	const stopPreview = () => {
		if (wantPlay.current === "preview") wantPlay.current = null;
		setPreview(false);
		if (!started) ref.current?.pause();
	};
	const start = () => {
		wantPlay.current = "full";
		setStarted(true);
		setPreview(false);
		setArmed(true);
		const v = ref.current;
		if (v) {
			v.muted = false;
			v.loop = false;
			v.currentTime = 0;
			v.play().catch(() => {});
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "relative aspect-video overflow-hidden rounded-[2rem] bg-forest-900 shadow-2xl shadow-forest-900/20",
		children: [armed && /* @__PURE__ */ jsx("video", {
			ref: attach,
			src,
			poster,
			controls: started,
			playsInline: true,
			preload: "auto",
			"aria-label": title,
			className: "absolute inset-0 size-full object-cover"
		}), !started && /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: start,
			onPointerEnter: (e) => {
				if (e.pointerType === "mouse") startPreview();
			},
			onPointerLeave: stopPreview,
			onFocus: startPreview,
			onBlur: stopPreview,
			"aria-label": `Play video: ${title}`,
			className: "group absolute inset-0 grid place-items-center",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: poster,
					alt: "",
					loading: "lazy",
					className: `absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out-expo group-hover:scale-105 ${preview ? "opacity-0" : "opacity-100"}`
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-950/10 to-forest-950/20"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "relative grid place-items-center",
					children: [!reduce && !preview && /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "absolute size-24 animate-ping rounded-full bg-paper/25 [animation-duration:2.4s]"
					}), /* @__PURE__ */ jsx(motion.span, {
						whileHover: { scale: 1.1 },
						whileTap: { scale: .95 },
						className: "relative grid size-24 place-items-center rounded-full bg-paper text-forest-800 shadow-xl",
						children: /* @__PURE__ */ jsx(Play, {
							className: "ml-1 size-9 fill-current",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ jsx("span", {
					className: "absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-forest-950/50 px-4 py-1.5 text-sm font-medium tracking-wide text-paper backdrop-blur",
					children: preview ? "Click to watch the full video" : "Hover for a quick preview"
				})
			]
		})]
	});
}
// src/components/YouTubeEmbed.tsx
/**
* Click-to-load YouTube player. The YouTube iframe (and its cookies/scripts) is only requested after the visitor
* presses play. Uses the privacy-enhanced youtube-nocookie.com domain.
*/
function YouTubeEmbed({ id, title }) {
	const reduce = useReducedMotion();
	const [started, setStarted] = useState(false);
	return /* @__PURE__ */ jsx("div", {
		className: "relative aspect-video overflow-hidden rounded-[2rem] bg-forest-900 shadow-2xl shadow-forest-900/20",
		children: started ? /* @__PURE__ */ jsx("iframe", {
			src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
			title,
			allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
			allowFullScreen: true,
			referrerPolicy: "strict-origin-when-cross-origin",
			className: "absolute inset-0 size-full border-0"
		}) : /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => setStarted(true),
			"aria-label": `Play video: ${title}`,
			className: "group absolute inset-0 grid place-items-center",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
					alt: "",
					loading: "lazy",
					className: "absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-gradient-to-t from-forest-950/60 via-forest-950/10 to-forest-950/20"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "relative grid place-items-center",
					children: [!reduce && /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "absolute size-24 animate-ping rounded-full bg-paper/25 [animation-duration:2.4s]"
					}), /* @__PURE__ */ jsx(motion.span, {
						whileHover: { scale: 1.1 },
						whileTap: { scale: .95 },
						className: "relative grid size-24 place-items-center rounded-full bg-paper text-forest-800 shadow-xl",
						children: /* @__PURE__ */ jsx(Play, {
							className: "ml-1 size-9 fill-current",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ jsx("span", {
					className: "absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium tracking-wide text-paper",
					children: title
				})
			]
		})
	});
}
// src/components/GalleryVideoShowcase.tsx
var EASE_OUT = [
	.16,
	1,
	.3,
	1
];
function GalleryVideoShowcase() {
	const reduce = useReducedMotion();
	const fadeUp = (delay = 0) => reduce ? {
		initial: false,
		whileInView: { opacity: 1 },
		viewport: { once: true }
	} : {
		initial: {
			opacity: 0,
			y: -30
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
			duration: .75,
			delay,
			ease: EASE_OUT
		}
	};
	const cardAnim = (delay = 0) => reduce ? {
		initial: false,
		whileInView: { opacity: 1 },
		viewport: { once: true }
	} : {
		initial: {
			opacity: 0,
			y: -25,
			scale: .96
		},
		whileInView: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		viewport: {
			once: true,
			margin: "-40px"
		},
		transition: {
			duration: .8,
			delay,
			ease: EASE_OUT
		}
	};
	const glowAnimation = reduce ? void 0 : {
		scale: [
			1,
			1.15,
			1
		],
		opacity: [
			.35,
			.65,
			.35
		],
		transition: {
			duration: 7,
			repeat: 1e400,
			ease: "easeInOut"
		}
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "section relative overflow-hidden bg-gradient-to-b from-white via-sand-50/50 to-white py-16 lg:py-24",
		"aria-labelledby": "g-videos",
		children: [
			/* @__PURE__ */ jsx(motion.div, {
				"aria-hidden": "true",
				animate: glowAnimation,
				className: "pointer-events-none absolute -left-40 top-20 size-[28rem] rounded-full bg-emerald-100/40 blur-3xl -z-10"
			}),
			/* @__PURE__ */ jsx(motion.div, {
				"aria-hidden": "true",
				animate: glowAnimation,
				className: "pointer-events-none absolute -right-40 bottom-20 size-[28rem] rounded-full bg-sage-100/50 blur-3xl -z-10"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [/* @__PURE__ */ jsxs(motion.div, {
					...fadeUp(0),
					className: "mx-auto max-w-3xl text-center mb-12",
					children: [/* @__PURE__ */ jsx("h2", {
						id: "g-videos",
						className: "font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-forest-950 leading-tight",
						children: "Watch Our Clinic Tour & Patient Stories"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-3 text-base text-ink-soft",
						children: "Experience a walkthrough of our facilities and watch real patients speak about their homeopathic healing journey."
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ jsxs(motion.div, {
						...cardAnim(.25),
						whileHover: reduce ? void 0 : {
							y: -6,
							scale: 1.01,
							transition: { duration: .25 }
						},
						className: "flex flex-col justify-between rounded-[2.5rem] bg-white p-6 sm:p-8 shadow-xl shadow-forest-900/5 border border-forest-800/10 transition-colors duration-300 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-950/10",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-6",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800",
									children: "Virtual Walkthrough"
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-2 font-serif text-xl sm:text-2xl font-bold text-forest-950",
									children: "Dr. Neeta's Clinic Tour"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs sm:text-sm text-ink-soft",
									children: "Step inside our Bhavnagar clinic to see our patient reception, consult room, and clean dispensary."
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "w-full overflow-hidden rounded-2xl shadow-inner bg-sage-900/5",
							children: /* @__PURE__ */ jsx(ClinicVideo, {
								src: "/gallery/clinic-tour.mp4",
								poster: "/gallery/clinic-tour-poster.webp",
								title: "Watch the clinic tour"
							})
						})]
					}), /* @__PURE__ */ jsxs(motion.div, {
						...cardAnim(.55),
						whileHover: reduce ? void 0 : {
							y: -6,
							scale: 1.01,
							transition: { duration: .25 }
						},
						className: "flex flex-col justify-between rounded-[2.5rem] bg-white p-6 sm:p-8 shadow-xl shadow-forest-900/5 border border-forest-800/10 transition-colors duration-300 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-950/10",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-6",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-500/20",
									children: "Patient Story"
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-2 font-serif text-xl sm:text-2xl font-bold text-forest-950",
									children: "Video Testimonials & Recovery"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs sm:text-sm text-ink-soft",
									children: "Hear firsthand experiences of permanent relief and holistic recovery from treated patients."
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "w-full overflow-hidden rounded-2xl shadow-inner bg-sage-900/5",
							children: /* @__PURE__ */ jsx(YouTubeEmbed, {
								id: "MmN6xSjrdtk",
								title: "Video Testimonials: Dr. Neeta's Homeo Healing"
							})
						})]
					})]
				})]
			})
		]
	});
}
// src/pages/gallery.astro
var gallery_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Gallery,
	file: () => $$file,
	url: () => $$url
});
var $$Gallery = createComponent(async ($$result, $$props, $$slots) => {
	const meta = await buildMetadata({
		path: "/gallery",
		title: "Clinic Gallery & Tour | Dr. Neeta's Homeo Health Care",
		description: "Photographs and a video tour of Dr. Neeta's Homeo Health Care: clinical team, consultation chambers, dispensing area, and patient recovery stories in Bhavnagar & Ahmedabad."
	});
	const SECTIONS = [
		{
			id: "team",
			title: "Clinic Team",
			images: [
				1,
				2,
				3
			].map((n) => ({
				src: `/gallery/team-${n}.webp`,
				alt: `Dr. Neeta's Homeo Health Team, photo ${n}`,
				width: 1800,
				height: 1200
			}))
		},
		{
			id: "consultation",
			title: "Consultation Chambers",
			images: [
				1,
				2,
				3,
				4
			].map((n) => ({
				src: `/gallery/consultation-${n}.webp`,
				alt: `Consultation chamber, photo ${n}`,
				width: 450,
				height: 300
			}))
		},
		{
			id: "dispensing",
			title: "Dispensing & Pharmacy",
			images: [
				1,
				2,
				3,
				4
			].map((n) => ({
				src: `/gallery/dispensing-${n}.webp`,
				alt: `Dispensing and natural medicine area, photo ${n}`,
				width: 1800,
				height: 1350
			}))
		},
		{
			id: "reception",
			title: "Reception Area",
			images: [{
				src: "/gallery/reception-1.webp",
				alt: "Reception area of Dr. Neeta's Homeo Health Care",
				width: 1800,
				height: 1600
			}]
		},
		{
			id: "success",
			title: "Success Stories",
			images: [{
				src: "/gallery/success-story.webp",
				alt: "Patient recovery & success story moment",
				width: 1280,
				height: 900
			}]
		}
	];
	const images = SECTIONS.flatMap((s) => s.images);
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Clinic Showcase",
		"title": "Our Clinic Tour & Gallery",
		"intro": "Explore our healing environment in Bhavnagar and Ahmedabad: consultation chambers, natural medicine dispensing, caring staff, and patient stories.",
		"crumbs": [{ label: "Gallery" }],
		"bannerImage": "/gallery/banner-homepathic03.webp"
	})}${maybeRenderHead($$result)}<section class="section py-16 lg:py-24 bg-[#F7F6F1]" aria-labelledby="g-photos"><div class="wrap">${renderComponent($$result, "ClinicGallery", ClinicGallery, {
		"sections": SECTIONS,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/ClinicGallery",
		"client:component-export": "ClinicGallery"
	})}</div></section>${renderComponent($$result, "GalleryVideoShowcase", GalleryVideoShowcase, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/GalleryVideoShowcase",
		"client:component-export": "GalleryVideoShowcase"
	})}<script type="application/ld+json">${unescapeHTML(jsonLdString([{
		"@context": "https://schema.org",
		"@type": "ImageGallery",
		name: "Clinic gallery",
		url: `${SITE_URL}/gallery`,
		image: images.map((i) => ({
			"@type": "ImageObject",
			contentUrl: `${SITE_URL}${i.src}`,
			description: i.alt
		}))
	}, breadcrumbJsonLd([{
		name: "Home",
		path: "/"
	}, {
		name: "Gallery",
		path: "/gallery"
	}])]))}<\/script>` })}`;
}, "/src/pages/gallery.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/gallery.astro";
var $$url = "/gallery";
// \0virtual:astro:page:src/pages/gallery@_@astro
var page = () => gallery_exports;
export { page };
