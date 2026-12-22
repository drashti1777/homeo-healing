import { c as EMERGENCY_NOTE, h as Image, m as Link, s as DISCLAIMER_SHORT } from "./Layout_AVcaxLsa.mjs";
import { ChevronRight, Info, Siren } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ui.tsx
function PageHero({ eyebrow, title, intro, crumbs, bannerImage = "/gallery/subpage-banner-homeo.webp" }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-beige-100 pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-44",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "absolute inset-0 pointer-events-none -z-0",
			children: [/* @__PURE__ */ jsx(Image, {
				src: bannerImage,
				alt: "",
				fill: true,
				priority: true,
				className: "object-cover object-right md:object-center opacity-90",
				sizes: "100vw"
			}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-beige-100/95 via-beige-100/75 to-transparent md:from-beige-100/85 md:via-transparent" })]
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap relative z-10",
			children: [
				crumbs && /* @__PURE__ */ jsx("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-4 sm:mb-6 text-xs sm:text-sm text-[#29236E]",
					children: /* @__PURE__ */ jsxs("ol", {
						className: "flex flex-wrap items-center gap-1.5 font-semibold",
						children: [/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							href: "/",
							className: "link-line text-[#29236E]",
							children: "Home"
						}) }), crumbs.map((c) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ jsx(ChevronRight, {
								className: "size-3.5 text-[#29236E]",
								"aria-hidden": "true"
							}), c.href ? /* @__PURE__ */ jsx(Link, {
								href: c.href,
								className: "link-line text-[#29236E]",
								children: c.label
							}) : /* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								className: "text-[#29236E]",
								children: c.label
							})]
						}, c.label))]
					})
				}),
				eyebrow && /* @__PURE__ */ jsx("p", {
					className: "eyebrow mb-3 sm:mb-4 text-xs font-bold uppercase tracking-wider",
					children: eyebrow
				}),
				/* @__PURE__ */ jsx("h1", {
					"data-split": true,
					className: "max-w-3xl text-3xl sm:text-4xl md:text-5xl font-semibold font-serif text-forest-950 leading-tight tracking-tight",
					children: title
				}),
				intro && /* @__PURE__ */ jsx("p", {
					className: "mt-4 sm:mt-5 max-w-2xl text-base text-[#1F2922] leading-relaxed font-medium",
					"data-reveal": true,
					"data-delay": "0.15",
					children: intro
				})
			]
		})]
	});
}
function Disclaimer({ className = "" }) {
	return /* @__PURE__ */ jsxs("aside", {
		className: `flex gap-3 rounded-2xl border border-beige-300 bg-beige-100 p-5 text-sm text-ink-soft ${className}`,
		"aria-label": "Medical disclaimer",
		children: [/* @__PURE__ */ jsx(Info, {
			className: "mt-0.5 size-5 shrink-0 text-forest-600",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsxs("p", { children: [
			DISCLAIMER_SHORT,
			" ",
			/* @__PURE__ */ jsx(Link, {
				href: "/medical-disclaimer",
				className: "font-medium text-forest-700 underline underline-offset-4",
				children: "Read the full disclaimer"
			}),
			"."
		] })]
	});
}
function EmergencyNotice({ className = "" }) {
	return /* @__PURE__ */ jsxs("aside", {
		role: "note",
		className: `flex gap-3 rounded-2xl border border-[#d9a99f] bg-[#fbeeea] p-5 text-sm text-[#6b2a1e] ${className}`,
		children: [/* @__PURE__ */ jsx(Siren, {
			className: "mt-0.5 size-5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsxs("p", { children: [
			/* @__PURE__ */ jsx("strong", {
				className: "font-semibold",
				children: "In an emergency:"
			}),
			" ",
			EMERGENCY_NOTE
		] })]
	});
}
function EmptyState({ title, text, action }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-3xl border border-dashed border-sage-300 bg-sage-50 px-6 py-14 text-center",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "text-2xl font-normal",
				children: title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mx-auto mt-3 max-w-md text-ink-soft",
				children: text
			}),
			action && /* @__PURE__ */ jsx(Link, {
				href: action.href,
				className: "btn btn-ghost mt-6",
				children: action.label
			})
		]
	});
}
function MediaImage({ src, alt, className = "", sizes = "(min-width: 1024px) 40vw, 100vw", priority = false, parallax = false }) {
	return /* @__PURE__ */ jsx("div", {
		className: `relative overflow-hidden bg-sage-100 ${className}`,
		children: /* @__PURE__ */ jsx(Image, {
			src,
			alt,
			fill: true,
			sizes,
			priority,
			"data-parallax": parallax ? "0.06" : void 0,
			className: `object-cover ${parallax ? "scale-[1.18]" : ""}`
		})
	});
}
/** Decorative organic shape for placeholders where no photo has been uploaded yet. */
function BotanicalPlaceholder({ className = "" }) {
	return /* @__PURE__ */ jsx("div", {
		"aria-hidden": "true",
		className: `relative grid place-items-center overflow-hidden bg-sage-100 ${className}`,
		children: /* @__PURE__ */ jsxs("svg", {
			viewBox: "0 0 200 200",
			className: "w-1/2 text-sage-400",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.2",
			strokeLinecap: "round",
			children: [
				/* @__PURE__ */ jsx("path", { d: "M100 185V70" }),
				/* @__PURE__ */ jsx("path", { d: "M100 150c-34 0-50-22-52-52 30 0 50 18 52 52Z" }),
				/* @__PURE__ */ jsx("path", { d: "M100 120c34 0 50-22 52-52-30 0-50 18-52 52Z" }),
				/* @__PURE__ */ jsx("path", { d: "M100 85c-22-8-30-28-26-52 20 6 30 26 26 52Z" })
			]
		})
	});
}
export { MediaImage as a, EmptyState as i, Disclaimer as n, PageHero as o, EmergencyNotice as r, BotanicalPlaceholder as t };
