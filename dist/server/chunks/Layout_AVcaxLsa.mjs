import { _ as InvalidComponentArgs, t as AstroError } from "./errors_BzAfz279.mjs";
import { _ as addAttribute, f as renderTemplate, l as renderSlot, m as renderHead, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
import { d as getSeoPage, f as getSettings, n as defaultSettings } from "./data_DEb0H6Mm.mjs";
import { Children, Fragment, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, ArrowUp, Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// src/lib/compat/image.tsx
function Image({ src, alt, fill = false, priority = false, className = "", style, sizes: _sizes, quality: _quality, unoptimized: _unoptimized, placeholder: _placeholder, blurDataURL: _blurDataURL, width, height, ...rest }) {
	return /* @__PURE__ */ jsx("img", {
		src,
		alt,
		width: fill ? void 0 : width,
		height: fill ? void 0 : height,
		loading: priority ? "eager" : "lazy",
		decoding: priority ? "sync" : "async",
		className: `${fill ? "absolute inset-0 h-full w-full" : ""} ${className}`.trim(),
		style,
		...rest
	});
}
// src/lib/compat/link.tsx
function Link({ href, children, prefetch: _prefetch, ...rest }) {
	return /* @__PURE__ */ jsx("a", {
		href,
		...rest,
		children
	});
}
// src/components/BlurText.tsx
var EASE_OUT_EXPO = [
	.16,
	1,
	.3,
	1
];
/**
* Smooth Blur-By-Word text reveal animation.
* Splits text nodes (including inside inline <span> elements) into words that
* transition from slightly blurred & transparent to sharp focus with staggered timing.
* Respects `prefers-reduced-motion` and causes zero layout shift.
*/
function BlurText({ children, className, delay = 0, stagger = .045, duration = .55, immediate = false }) {
	if (useReducedMotion()) return className ? /* @__PURE__ */ jsx("span", {
		className,
		children
	}) : /* @__PURE__ */ jsx(Fragment$1, { children });
	let wordIndex = 0;
	const renderNode = (node, keyPrefix) => {
		if (typeof node === "string" || typeof node === "number") return String(node).split(/(\s+)/).map((token, idx) => {
			if (!token) return null;
			if (/^\s+$/.test(token)) return /* @__PURE__ */ jsx(Fragment, { children: token }, `${keyPrefix}-sp-${idx}`);
			const currentDelay = delay + wordIndex * stagger;
			wordIndex += 1;
			return /* @__PURE__ */ jsx(motion.span, {
				className: "blur-word",
				initial: {
					opacity: 0,
					filter: "blur(8px)",
					y: 5
				},
				...immediate ? { animate: {
					opacity: 1,
					filter: "blur(0px)",
					y: 0
				} } : {
					whileInView: {
						opacity: 1,
						filter: "blur(0px)",
						y: 0
					},
					viewport: {
						once: true,
						amount: .2
					}
				},
				transition: {
					duration,
					delay: currentDelay,
					ease: EASE_OUT_EXPO
				},
				children: token
			}, `${keyPrefix}-w-${idx}`);
		});
		if (Array.isArray(node)) return node.map((child, idx) => /* @__PURE__ */ jsx(Fragment, { children: renderNode(child, `${keyPrefix}-${idx}`) }, `${keyPrefix}-arr-${idx}`));
		if (isValidElement(node)) {
			const childContent = node.props.children;
			if (childContent === void 0 || childContent === null) return node;
			return cloneElement(node, { key: node.key ?? keyPrefix }, Children.map(childContent, (c, idx) => renderNode(c, `${keyPrefix}-el-${idx}`)));
		}
		return node;
	};
	const rendered = Children.map(children, (child, idx) => renderNode(child, `bt-${idx}`));
	return className ? /* @__PURE__ */ jsx("span", {
		className,
		children: rendered
	}) : /* @__PURE__ */ jsx(Fragment$1, { children: rendered });
}
// src/components/Footer.tsx
var CATEGORIES_COL_1 = [
	{
		label: "Home",
		href: "/"
	},
	{
		label: "About Us",
		href: "/about"
	},
	{
		label: "Treatment",
		href: "/treatments"
	},
	{
		label: "FAQ",
		href: "/faq"
	}
];
var CATEGORIES_COL_2 = [
	{
		label: "Gallery",
		href: "/gallery"
	},
	{
		label: "Pay Now",
		href: "/pay-now"
	},
	{
		label: "Contact Us",
		href: "/contact"
	}
];
var LINKEDIN_URL = "https://www.linkedin.com/";
var ICONS = {
	facebook: /* @__PURE__ */ jsx("path", { d: "M13.5 22v-8h2.8l.5-3.5h-3.3V8.4c0-1 .4-1.7 1.8-1.7h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.8H7.600V14h2.8v8z" }),
	youtube: /* @__PURE__ */ jsx("path", { d: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.200.4 4.8a2.600 2.600 0 0 0 1.8 1.8C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.600 2.600 0 0 0 1.800-1.800C22 15.2 22 12 22 12s0-3.200-.4-4.8zM10 15V9l5.200 3z" }),
	whatsapp: /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("path", {
		fill: "#25D366",
		d: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"
	}), /* @__PURE__ */ jsx("path", {
		fill: "#FFFFFF",
		d: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"
	})] }),
	instagram: /* @__PURE__ */ jsxs("g", {
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		children: [
			/* @__PURE__ */ jsx("rect", {
				x: "3.5",
				y: "3.5",
				width: "17",
				height: "17",
				rx: "5"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "4"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "17",
				cy: "7",
				r: "0.6",
				fill: "currentColor"
			})
		]
	}),
	linkedin: /* @__PURE__ */ jsx("path", { d: "M4 9h3.600v11H4zM5.800 3.500a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200zM10 9h3.400v1.500c.5-.9 1.700-1.800 3.400-1.800 3.600 0 4.200 2.300 4.200 5.3v6h-3.600v-5.300c0-1.300 0-2.900-1.800-2.900s-2 1.400-2 2.800V20H10z" }),
	phone: /* @__PURE__ */ jsx("path", { d: "M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.700-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z" }),
	mail: /* @__PURE__ */ jsx("path", { d: "M3 5h18a1 1 0 0 1 1 1v.500l-10 6-10-6V6a1 1 0 0 1 1-1zM2 8.800l10 6 10-6V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" })
};
var SOCIAL_COLOR = {
	facebook: "text-[#1877F2]",
	youtube: "text-[#FF0000]",
	whatsapp: "text-[#25D366]",
	instagram: "text-[#E4405F]",
	linkedin: "text-[#0A66C2]"
};
function Icon({ name, className = "size-5" }) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		className,
		children: ICONS[name]
	});
}
function Leaf({ className }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 100 200",
		"aria-hidden": "true",
		className: `pointer-events-none absolute ${className}`,
		children: [/* @__PURE__ */ jsx("path", {
			d: "M50 0C105 55 100 140 50 190C0 140-5 55 50 0Z",
			fill: "currentColor"
		}), /* @__PURE__ */ jsx("path", {
			d: "M50 20V200M50 70L22 45M50 70L78 45M50 115L15 85M50 115L85 85M50 155L22 128M50 155L78 128",
			stroke: "#8f86e0",
			strokeOpacity: "0.35",
			fill: "none"
		})]
	});
}
function Heading({ children }) {
	return /* @__PURE__ */ jsxs("h4", {
		className: "font-heading text-[length:calc(var(--u)*30)] font-semibold tracking-wide leading-none text-white",
		children: [/* @__PURE__ */ jsx(BlurText, { children }), /* @__PURE__ */ jsx("span", {
			className: "mt-[calc(var(--u)*16)] block h-[calc(var(--u)*3)] w-[calc(var(--u)*62)] bg-[#8CC63E]",
			"aria-hidden": "true"
		})]
	});
}
function Clinic({ name, address }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex gap-[calc(var(--u)*18)]",
		children: [/* @__PURE__ */ jsx("svg", {
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			className: "size-[calc(var(--u)*34)] shrink-0 text-[#c5d6b0]",
			fill: "currentColor",
			children: /* @__PURE__ */ jsx("path", {
				fillRule: "evenodd",
				d: "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
			})
		}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
			className: "block text-[length:calc(var(--u)*18)] font-bold uppercase text-[#8CC63E]",
			children: name
		}), /* @__PURE__ */ jsx("span", {
			className: "mt-[calc(var(--u)*13)] block text-[length:calc(var(--u)*17)] leading-[1.56] text-white",
			children: address
		})] })]
	});
}
function LinkList({ links }) {
	return /* @__PURE__ */ jsx("ul", {
		className: "space-y-[calc(var(--u)*22)]",
		children: links.map((l) => /* @__PURE__ */ jsx("li", {
			className: "leading-[calc(var(--u)*36)]",
			children: /* @__PURE__ */ jsxs(Link, {
				href: l.href,
				className: "inline-flex items-center gap-[calc(var(--u)*16)] whitespace-nowrap transition-colors hover:text-[#8CC63E]",
				children: [/* @__PURE__ */ jsx("span", {
					className: "size-[calc(var(--u)*9)] rotate-45 border-r-2 border-t-2 border-[#8CC63E]",
					"aria-hidden": "true"
				}), l.label]
			})
		}, l.href))
	});
}
function Footer({ settings }) {
	const reduce = useReducedMotion();
	const facebookUrl = settings.facebookUrl || "https://www.facebook.com/Dr-Neetss-Homeo-Health-Care-107686881068210";
	const instagramUrl = settings.instagramUrl || "https://www.instagram.com/drneetahomeoheathcare/";
	const youtubeUrl = settings.youtubeUrl || "https://www.youtube.com/embed/MmN6xSjrdtk";
	const phone = settings.phone || "+91 81606 02060";
	const email = settings.email || "drneetahomeohealing@gmail.com";
	const bhavnagarAddress = settings.addressLine && settings.city ? `${settings.addressLine}, ${settings.city}, ${settings.state || "Gujarat"}` : "2nd Floor, Ratna Plaza complex, R.T.O, Vithalwadi Road, Above R.K travels, Opposite Madhav Complex, Shastrinagar, Bhavnagar, Gujarat";
	const ahmedabadAddress = settings.otherAddresses?.[0] || "32_FF, 1st Floor, 4D Square, Opp IIT Eng. College, Nr.Visat Petrol Pump to Gandhinagar Highway, Motera, Ahmedabad, Gujarat";
	const socials = [
		{
			name: "facebook",
			label: "Facebook",
			href: facebookUrl
		},
		{
			name: "youtube",
			label: "YouTube",
			href: youtubeUrl
		},
		{
			name: "whatsapp",
			label: "WhatsApp",
			href: "https://wa.me/918160602060"
		},
		{
			name: "instagram",
			label: "Instagram",
			href: instagramUrl
		},
		{
			name: "linkedin",
			label: "LinkedIn",
			href: LINKEDIN_URL
		}
	];
	const pill = "inline-flex h-[calc(var(--u)*51)] items-center gap-[calc(var(--u)*18)] rounded-full border border-white/40 pl-[calc(var(--u)*20)] pr-[calc(var(--u)*20)] text-[length:calc(var(--u)*21)] text-white transition-colors hover:border-[#8CC63E] hover:bg-white/10";
	return /* @__PURE__ */ jsxs("footer", {
		className: "relative overflow-hidden bg-[#16124A] font-body text-white [--u:0.75px] xl:[--u:min(calc(100vw/2170),1px)]",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "relative z-10 w-full bg-[#F7F6F1] leading-none",
				children: /* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 2170 96",
					preserveAspectRatio: "none",
					className: "block h-10 sm:h-14 md:h-16 w-full",
					children: [
						/* @__PURE__ */ jsx("path", {
							d: "M0,34 C360,86 720,10 1085,46 C1450,82 1810,18 2170,54 L2170,96 L0,96 Z",
							fill: "#2c2078",
							fillOpacity: "0.45"
						}),
						/* @__PURE__ */ jsx("path", {
							d: "M0,54 C420,12 780,82 1180,44 C1580,6 1880,74 2170,32 L2170,96 L0,96 Z",
							fill: "#1f195d"
						}),
						/* @__PURE__ */ jsx("path", {
							d: "M0,54 C420,12 780,82 1180,44 C1580,6 1880,74 2170,32",
							fill: "none",
							stroke: "#8CC63E",
							strokeWidth: "2.5"
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative bg-[radial-gradient(ellipse_at_top_right,#3a2b8c_0%,transparent_40%),radial-gradient(ellipse_at_top_left,#2d2275_0%,transparent_35%)]",
				children: [
					/* @__PURE__ */ jsx(Leaf, { className: "-left-[calc(var(--u)*40)] top-[calc(var(--u)*150)] h-[calc(var(--u)*330)] w-[calc(var(--u)*150)] rotate-[28deg] text-[#2c2378]" }),
					/* @__PURE__ */ jsx(Leaf, { className: "-left-[calc(var(--u)*70)] top-[calc(var(--u)*120)] h-[calc(var(--u)*300)] w-[calc(var(--u)*130)] -rotate-[15deg] text-[#241d6a]" }),
					/* @__PURE__ */ jsx(Leaf, { className: "-right-[calc(var(--u)*40)] top-[calc(var(--u)*170)] h-[calc(var(--u)*300)] w-[calc(var(--u)*140)] -rotate-[18deg] text-[#1f1960]" }),
					/* @__PURE__ */ jsxs("svg", {
						viewBox: "0 440 2170 157",
						preserveAspectRatio: "none",
						"aria-hidden": "true",
						className: "absolute inset-x-0 bottom-0 h-[calc(var(--u)*157)] w-full",
						children: [/* @__PURE__ */ jsx("path", {
							d: "M0,525 C200,548 500,590 700,588 C880,585 1040,522 1220,522 C1420,522 1520,558 1660,555 C1850,550 2000,485 2170,458 V597 H0 Z",
							fill: "#2c2078"
						}), /* @__PURE__ */ jsx("path", {
							d: "M0,545 C250,575 500,600 750,596 C1000,590 1250,538 1450,545 C1620,552 1720,580 1860,565 C2000,548 2080,505 2170,492 V597 H0 Z",
							fill: "#3a2a8e"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mx-auto grid grid-cols-1 gap-10 px-6 pb-24 pt-12 xl:w-[calc(var(--u)*2170)] xl:grid-cols-[calc(var(--u)*781)_calc(var(--u)*510)_calc(var(--u)*558)] xl:gap-0 xl:pb-[calc(var(--u)*85)] xl:pl-[calc(var(--u)*161)] xl:pr-0 xl:pt-[calc(var(--u)*94)]",
						children: [
							/* @__PURE__ */ jsxs(motion.div, {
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
									amount: .15
								},
								transition: {
									duration: .55,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								children: [
									/* @__PURE__ */ jsxs(Link, {
										href: "/",
										"aria-label": `${settings.clinicName} home`,
										className: "inline-block leading-none",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "font-heading flex items-center gap-[calc(var(--u)*13)] text-[length:calc(var(--u)*58)] font-semibold tracking-tight",
											children: [/* @__PURE__ */ jsx("span", {
												className: "rounded-[calc(var(--u)*5)] bg-[#8CC63E] px-[calc(var(--u)*6)] leading-[calc(var(--u)*66)]",
												children: "Dr."
											}), /* @__PURE__ */ jsx("span", {
												className: "leading-[calc(var(--u)*66)]",
												children: "Neeta’s"
											})]
										}), /* @__PURE__ */ jsx("span", {
											className: "font-heading mt-[calc(var(--u)*8)] block text-[length:calc(var(--u)*29)] leading-none text-[#EC3FA8]",
											children: "HOMEOPATHIC CARE"
										})]
									}),
									/* @__PURE__ */ jsx("div", { className: "mt-[calc(var(--u)*13)] w-[calc(var(--u)*363)] border-t border-white/30" }),
									/* @__PURE__ */ jsx("p", {
										className: "mt-[calc(var(--u)*13)] whitespace-nowrap text-[length:calc(var(--u)*27)] italic",
										children: "Healing Naturally. Living Better."
									}),
									/* @__PURE__ */ jsxs("address", {
										className: "mt-[calc(var(--u)*36)] grid gap-5 not-italic sm:grid-cols-[calc(var(--u)*365)_1fr] sm:gap-0",
										children: [/* @__PURE__ */ jsx("div", {
											className: "sm:border-r sm:border-white/30 sm:pr-[calc(var(--u)*16)]",
											children: /* @__PURE__ */ jsx(Clinic, {
												name: "Bhavnagar Clinic",
												address: bhavnagarAddress
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "sm:pl-[calc(var(--u)*26)] sm:pr-[calc(var(--u)*30)]",
											children: /* @__PURE__ */ jsx(Clinic, {
												name: "Ahmedabad Clinic",
												address: ahmedabadAddress
											})
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-[calc(var(--u)*38)] flex flex-wrap gap-[calc(var(--u)*32)]",
										children: [/* @__PURE__ */ jsxs("a", {
											href: `tel:${phone.replace(/[^+\d]/g, "")}`,
											className: pill,
											children: [/* @__PURE__ */ jsx(Icon, {
												name: "phone",
												className: "size-[calc(var(--u)*26)] text-[#8CC63E]"
											}), phone]
										}), /* @__PURE__ */ jsxs("a", {
											href: `mailto:${email}`,
											className: `${pill} max-w-full`,
											children: [/* @__PURE__ */ jsx(Icon, {
												name: "mail",
												className: "size-[calc(var(--u)*26)] shrink-0 text-[#8CC63E]"
											}), /* @__PURE__ */ jsx("span", {
												className: "truncate",
												children: email
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs(motion.div, {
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
									amount: .15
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
								className: "xl:h-[calc(var(--u)*410)] xl:border-x xl:border-white/30 xl:pl-[calc(var(--u)*56)]",
								children: [/* @__PURE__ */ jsx(Heading, { children: "Categories" }), /* @__PURE__ */ jsxs("div", {
									className: "mt-[calc(var(--u)*34)] grid grid-cols-[calc(var(--u)*230)_1fr] text-[length:calc(var(--u)*24)]",
									children: [/* @__PURE__ */ jsx(LinkList, { links: CATEGORIES_COL_1 }), /* @__PURE__ */ jsx(LinkList, { links: CATEGORIES_COL_2 })]
								})]
							}),
							/* @__PURE__ */ jsxs(motion.div, {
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
									amount: .15
								},
								transition: {
									duration: .55,
									delay: .16,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "xl:pl-[calc(var(--u)*49)]",
								children: [
									/* @__PURE__ */ jsx(Heading, { children: "Web Presence" }),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-[calc(var(--u)*31)] flex flex-wrap gap-[calc(var(--u)*26)] pl-[calc(var(--u)*12)]",
										children: [socials.map((s) => /* @__PURE__ */ jsx("a", {
											href: s.href,
											target: "_blank",
											rel: "noopener noreferrer",
											"aria-label": s.label,
											className: `flex size-[calc(var(--u)*49)] items-center justify-center rounded-[calc(var(--u)*8)] bg-white shadow-xs transition-transform hover:-translate-y-0.5 ${SOCIAL_COLOR[s.name] ?? "text-[#29236E]"}`,
											children: /* @__PURE__ */ jsx(Icon, {
												name: s.name,
												className: "size-[calc(var(--u)*28)]"
											})
										}, s.name)), /* @__PURE__ */ jsxs(Link, {
											href: "/pay-now",
											"aria-label": "Google Pay",
											className: "flex size-[calc(var(--u)*49)] items-center justify-center whitespace-nowrap rounded-[calc(var(--u)*8)] bg-white text-[length:calc(var(--u)*16)] font-medium text-[#5f6368] transition-transform hover:-translate-y-0.5",
											children: [/* @__PURE__ */ jsx("span", {
												className: "mr-0.5 font-bold text-[#4285F4]",
												children: "G"
											}), "Pay"]
										})]
									}),
									/* @__PURE__ */ jsxs(motion.div, {
										whileHover: reduce ? void 0 : { y: -3 },
										transition: {
											duration: .25,
											ease: [
												.16,
												1,
												.3,
												1
											]
										},
										className: "mt-[calc(var(--u)*36)] flex w-full max-w-[calc(var(--u)*475)] items-center gap-[calc(var(--u)*14)] rounded-[calc(var(--u)*18)] bg-[#F7F6F1] p-[calc(var(--u)*16)] text-[#29236E]",
										children: [/* @__PURE__ */ jsx("div", {
											className: "size-[calc(var(--u)*153)] shrink-0 overflow-hidden rounded-[calc(var(--u)*14)] bg-white",
											children: /* @__PURE__ */ jsx(Image, {
												src: "/pay/footer-qr.webp",
												alt: "UPI QR Code — dr.parmar788@okaxis",
												width: 130,
												height: 138,
												className: "size-full scale-[1.15] object-contain"
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0 border-l border-[#29236E]/10 pl-[calc(var(--u)*14)]",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "block text-[length:calc(var(--u)*21)] font-bold uppercase text-[#8CB83E]",
													children: "Instant UPI Payment"
												}),
												/* @__PURE__ */ jsx("p", {
													className: "font-heading mt-[calc(var(--u)*8)] text-[length:calc(var(--u)*26)] font-bold",
													children: "Scan to Pay"
												}),
												/* @__PURE__ */ jsx("p", {
													className: "mt-[calc(var(--u)*6)] truncate text-[length:calc(var(--u)*21)] text-[#6b6b73]",
													children: "dr.parmar788@okaxis"
												}),
												/* @__PURE__ */ jsx(Link, {
													href: "/pay-now",
													className: "mt-[calc(var(--u)*8)] inline-block text-[length:calc(var(--u)*21)] font-medium underline underline-offset-4",
													children: "View payment details →"
												})
											]
										})]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "border-t border-white/40 bg-[#16124A]",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wrap flex flex-col items-center justify-between gap-2 py-5 text-center text-xs sm:flex-row sm:text-left sm:text-sm text-white/85",
					children: [/* @__PURE__ */ jsx("p", { children: "Copyright ©2026 Dr. Neeta's Homeo Health Care. All rights reserved." }), /* @__PURE__ */ jsxs("p", {
						className: "sm:text-right",
						children: [
							"Designed & Powered By",
							" ",
							/* @__PURE__ */ jsx("a", {
								href: "https://midnightdigital.in/",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-[#8CC63E] font-semibold hover:underline",
								children: "Midnight Digital Pvt. Ltd."
							})
						]
					})]
				})
			})
		]
	});
}
// src/lib/compat/navigation.ts
function usePathname() {
	const [pathname, setPathname] = useState(() => typeof window !== "undefined" ? window.location.pathname : "/");
	useEffect(() => {
		const sync = () => setPathname(window.location.pathname);
		sync();
		window.addEventListener("popstate", sync);
		document.addEventListener("astro:after-swap", sync);
		return () => {
			window.removeEventListener("popstate", sync);
			document.removeEventListener("astro:after-swap", sync);
		};
	}, []);
	return pathname;
}
function useSearchParams() {
	if (typeof window === "undefined") return new URLSearchParams();
	return new URLSearchParams(window.location.search);
}
function useRouter() {
	return {
		push: (url, _options) => {
			if (typeof window !== "undefined") window.location.href = url;
		},
		replace: (url, _options) => {
			if (typeof window !== "undefined") window.history.replaceState({}, "", url);
		},
		refresh: () => {
			if (typeof window !== "undefined") window.location.reload();
		}
	};
}
// src/content/site.ts
var NAV = [
	{
		href: "/",
		label: "Home"
	},
	{
		href: "/about",
		label: "About"
	},
	{
		href: "/treatments",
		label: "Treatments"
	},
	{
		href: "/gallery",
		label: "Gallery"
	},
	{
		href: "/faq",
		label: "FAQ"
	},
	{
		href: "/pay-now",
		label: "Pay Now"
	},
	{
		href: "/contact",
		label: "Contact"
	}
];
var DISCLAIMER_SHORT = "The information on this website is for education only. It is not medical advice and does not replace care from a qualified healthcare professional. In an emergency, contact your local emergency services.";
var HOMEOPATHY_SECTIONS = [
	{
		title: "What is homeopathy?",
		body: ["Homeopathy is a system of complementary medicine developed in the late 18th century by Samuel Hahnemann. Its central idea, often summarised as \"like cures like\", is that a substance that causes certain symptoms in a healthy person may be used in a very dilute form to address similar symptoms in someone who is unwell.", "Remedies are made from plant, mineral and animal sources through repeated dilution and shaking, a process called potentisation."]
	},
	{
		title: "What does the scientific evidence say?",
		body: ["Homeopathy remains scientifically controversial. Major health bodies and systematic reviews have not found reliable evidence that homeopathic remedies work better than placebo for treating health conditions. Some people nonetheless report feeling better after a consultation, and the time and attention involved may play a part.", "We share this openly because you deserve to make informed choices. Homeopathy should not be used in place of evidence-based treatment for serious or long-term conditions."]
	},
	{
		title: "How a homeopathic consultation works",
		body: ["A first consultation is usually longer than a typical medical appointment. The practitioner asks about your symptoms, medical history, sleep, energy, appetite, emotional wellbeing and daily life. Based on this conversation, a remedy and a follow-up plan may be suggested.", "Follow-up appointments review how you are feeling and whether anything should change."]
	},
	{
		title: "Using homeopathy safely",
		body: ["Tell your doctor and your homeopath about everything you are taking, including prescribed medicines and supplements.", "Never stop or reduce prescribed medication because of anything you have read here. Do not delay seeing a doctor for new, severe, worsening or persistent symptoms. Vaccination and other preventive care should follow advice from qualified medical professionals."]
	}
];
var EMERGENCY_NOTE = "If you or someone else has chest pain, difficulty breathing, signs of stroke, severe bleeding, a serious injury, thoughts of self-harm or any sudden severe symptom, contact your local emergency services immediately. Do not wait for a homeopathic consultation.";
// src/components/BrandButton.tsx
var VARIANT_STYLES = {
	primary: {
		outerGlow: "shadow-[0_10px_26px_-8px_rgba(41,35,110,0.45)] hover:shadow-[0_14px_32px_-6px_rgba(140,198,62,0.5)]",
		pillBg: "bg-gradient-to-r from-[#38318c] via-[#29236e] to-[#201b59]",
		rim: "ring-1 ring-inset ring-[#8cc63e]/75 group-hover:ring-[#9fd252]",
		waveLeftColor: "rgba(140, 198, 62, 0.36)",
		waveRightColor: "rgba(235, 0, 139, 0.24)",
		divider: "bg-white/30",
		text: "text-white",
		medallion: "bg-[#ffffff] text-[#29236e] shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
		iconColor: "text-[#ffffff]"
	},
	green: {
		outerGlow: "shadow-[0_10px_26px_-8px_rgba(117,172,43,0.45)] hover:shadow-[0_14px_32px_-6px_rgba(41,35,110,0.4)]",
		pillBg: "bg-gradient-to-r from-[#8cc63e] via-[#75ac2b] to-[#5c8a1f]",
		rim: "ring-1 ring-inset ring-[#d3eba9]/80 group-hover:ring-white/80",
		waveLeftColor: "rgba(211, 235, 169, 0.38)",
		waveRightColor: "rgba(41, 35, 110, 0.24)",
		divider: "bg-white/35",
		text: "text-white",
		medallion: "bg-[#ffffff] text-[#29236e] shadow-sm group-hover:bg-[#29236e] group-hover:text-white",
		iconColor: "text-[#ffffff]"
	},
	light: {
		outerGlow: "shadow-[0_10px_26px_-8px_rgba(30,25,89,0.3)] hover:shadow-[0_14px_32px_-6px_rgba(140,198,62,0.55)]",
		pillBg: "bg-gradient-to-r from-white via-[#f5faec] to-[#e9f5d4]",
		rim: "ring-1 ring-inset ring-[#8cc63e]/80",
		waveLeftColor: "rgba(140, 198, 62, 0.28)",
		waveRightColor: "rgba(41, 35, 110, 0.1)",
		divider: "bg-[#29236e]/20",
		text: "text-[#29236e]",
		medallion: "bg-[#29236e] text-white shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
		iconColor: "text-[#29236e]"
	},
	outline: {
		outerGlow: "shadow-[0_8px_20px_-8px_rgba(41,35,110,0.2)] hover:shadow-[0_14px_30px_-6px_rgba(41,35,110,0.4)]",
		pillBg: "bg-gradient-to-r from-white via-[#f4f5fb] to-[#eaecf8] group-hover:from-[#38318c] group-hover:via-[#29236e] group-hover:to-[#201b59]",
		rim: "ring-1 ring-inset ring-[#29236e]/25 group-hover:ring-[#8cc63e]/80",
		waveLeftColor: "rgba(140, 198, 62, 0.2)",
		waveRightColor: "rgba(235, 0, 139, 0.1)",
		divider: "bg-[#29236e]/20 group-hover:bg-white/30",
		text: "text-[#29236e] group-hover:text-white",
		medallion: "bg-[#29236e] text-white shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
		iconColor: "text-[#29236e] group-hover:text-[#ffffff]"
	}
};
var SIZE_STYLES = {
	sm: {
		pill: "gap-2.5 pl-3.5 pr-1.5 py-1.5",
		mortar: "size-6",
		divider: "h-5",
		label: "text-xs sm:text-sm",
		medallion: "size-7",
		arrow: "size-3.5",
		sprig: "-top-2.5 right-2.5 w-7 h-5"
	},
	md: {
		pill: "gap-3.5 pl-4.5 pr-2 py-2",
		mortar: "size-8",
		divider: "h-7",
		label: "text-sm sm:text-base",
		medallion: "size-9",
		arrow: "size-4",
		sprig: "-top-3 right-3 w-9 h-6"
	},
	lg: {
		pill: "gap-3.5 pl-5 pr-2.5 py-2.5",
		mortar: "size-8 sm:size-9",
		divider: "h-7 sm:h-8",
		label: "text-sm sm:text-base",
		medallion: "size-9 sm:size-10",
		arrow: "size-4",
		sprig: "-top-3 right-3.5 w-10 h-6"
	}
};
/** Refined Mortar & Pestle with botanical leaves for Homeopathic healing. */
function MortarPestleMark({ className = "size-8" }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 40 40",
		fill: "none",
		"aria-hidden": "true",
		className,
		children: [
			/* @__PURE__ */ jsx("path", {
				d: "M17.2 17.5C12.5 16.8 8.2 13.6 7.5 9.2C12 8.8 16.2 12.2 17.2 17.5Z",
				fill: "#8cc63e",
				className: "origin-bottom-right transition-transform duration-300 group-hover:-rotate-6"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M17.2 17.5C14.2 14.8 11.4 12.6 9.5 10.8",
				stroke: "#eef8df",
				strokeWidth: "0.9",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M18.4 16.8C17.6 12.6 19.2 8.4 22.8 6.4C24.2 10.4 22.2 14.8 18.4 16.8Z",
				fill: "#a3d36b",
				className: "origin-bottom transition-transform duration-300 group-hover:scale-105"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M22.5 18.2L28.8 8.6C29.6 7.4 31.3 7.1 32.5 7.9C33.6 8.7 33.8 10.4 32.9 11.6L26.2 19",
				fill: "currentColor",
				className: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			}),
			/* @__PURE__ */ jsx("rect", {
				x: "8",
				y: "17",
				width: "24",
				height: "3.8",
				rx: "1.9",
				fill: "currentColor"
			}),
			/* @__PURE__ */ jsx("rect", {
				x: "9.5",
				y: "17.7",
				width: "21",
				height: "1",
				rx: "0.5",
				fill: "#8cc63e",
				fillOpacity: "0.45"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M10.4 20.8H29.6C29 26.8 25.1 30.6 20 30.6C14.9 30.6 11 26.8 10.4 20.8Z",
				fill: "currentColor",
				fillOpacity: "0.92"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M14.2 30.2H25.8L26.8 32.8C26.9 33.2 26.6 33.5 26.2 33.5H13.8C13.4 33.5 13.1 33.2 13.2 32.8L14.2 30.2Z",
				fill: "currentColor"
			})
		]
	});
}
/** Three veined botanical leaves sprouting from the top-right curve of the pill. */
function TopRightLeafSprig({ className = "" }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 46 30",
		fill: "none",
		"aria-hidden": "true",
		className: `pointer-events-none absolute z-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-6 group-hover:-translate-y-0.5 ${className}`,
		children: [
			/* @__PURE__ */ jsx("path", {
				d: "M22 27C15.5 25 10 20.5 7.5 14C14 13 20 17.5 22 27Z",
				fill: "#74a82f"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M21 26C16.5 22.5 13 19 10 15.8",
				stroke: "#eaf5db",
				strokeWidth: "0.9",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M24.5 26C21.5 17.5 23.5 8.5 30 3C33 10.5 30.5 19.5 24.5 26Z",
				fill: "#8cc63e"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M25 24.5C25 18 26.8 11.5 29.2 6",
				stroke: "#f6faf0",
				strokeWidth: "0.9",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M26 27C29 20 35 15.5 42.5 14.5C40.5 21.5 34.5 26 26 27Z",
				fill: "#5c8625"
			}),
			/* @__PURE__ */ jsx("path", {
				d: "M27 26.2C31.5 22.5 35.5 19.5 39.8 16.5",
				stroke: "#eaf5db",
				strokeWidth: "0.9",
				strokeLinecap: "round"
			})
		]
	});
}
function BrandButton({ href, children, variant = "primary", size = "md", icon, showArrow = true, className = "", onClick, type = "button", disabled = false }) {
	const reduce = useReducedMotion();
	const v = VARIANT_STYLES[variant];
	const s = SIZE_STYLES[size];
	const isNativeLink = !!href && (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http"));
	const inner = /* @__PURE__ */ jsxs("span", {
		className: "relative inline-flex items-center",
		children: [/* @__PURE__ */ jsx(TopRightLeafSprig, { className: s.sprig }), /* @__PURE__ */ jsxs("span", {
			className: `relative inline-flex items-center overflow-hidden rounded-full transition-all duration-300 ${s.pill} ${v.pillBg} ${v.rim} ${v.outerGlow} ${className}`,
			children: [
				/* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 240 64",
					preserveAspectRatio: "none",
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 h-full w-full",
					children: [/* @__PURE__ */ jsx("path", {
						d: "M0 36C28 56 58 60 96 64H0V36Z",
						fill: v.waveLeftColor
					}), /* @__PURE__ */ jsx("path", {
						d: "M150 64C185 52 215 36 240 18V64H150Z",
						fill: v.waveRightColor
					})]
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: `relative z-10 inline-flex shrink-0 items-center justify-center transition-colors duration-300 ${v.iconColor}`,
					children: icon ?? /* @__PURE__ */ jsx(MortarPestleMark, { className: s.mortar })
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: `relative z-10 w-px shrink-0 transition-colors duration-300 ${s.divider} ${v.divider}`
				}),
				/* @__PURE__ */ jsxs("span", {
					className: `relative z-10 block overflow-hidden leading-snug ${s.label} ${v.text} transition-colors duration-300`,
					children: [/* @__PURE__ */ jsx("span", {
						className: "block font-semibold tracking-[0.01em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full",
						children
					}), /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "absolute inset-0 block translate-y-full font-semibold tracking-[0.01em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
						children
					})]
				}),
				showArrow && /* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: `relative z-10 flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${s.medallion} ${v.medallion}`,
					children: /* @__PURE__ */ jsx(ArrowRight, { className: `${s.arrow} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5` })
				})
			]
		})]
	});
	return /* @__PURE__ */ jsx(motion.div, {
		whileHover: reduce || disabled ? void 0 : { y: -2 },
		whileTap: reduce || disabled ? void 0 : { scale: .98 },
		className: "inline-block",
		children: !href ? /* @__PURE__ */ jsx("button", {
			type,
			disabled,
			onClick,
			className: "group inline-block cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
			children: inner
		}) : isNativeLink ? /* @__PURE__ */ jsx("a", {
			href,
			onClick,
			className: "group inline-block cursor-pointer",
			children: inner
		}) : /* @__PURE__ */ jsx(Link, {
			href,
			onClick,
			className: "group inline-block cursor-pointer",
			children: inner
		})
	});
}
// src/components/Header.tsx
function Header({ clinicName, initialPath }) {
	const clientPath = usePathname();
	const pathname = initialPath && typeof window === "undefined" ? initialPath : clientPath;
	const reduce = useReducedMotion();
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const closeRef = useRef(null);
	const { scrollY } = useScroll();
	useMotionValueEvent(scrollY, "change", (latest) => {
		setScrolled(latest > 24);
	});
	useEffect(() => {
		if (!open) return;
		document.body.style.overflow = "hidden";
		closeRef.current?.focus();
		const onKey = (e) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	const isActive = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href);
	const transparentHeader = !scrolled;
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${transparentHeader ? "bg-gradient-to-b from-forest-950/85 via-forest-950/45 to-transparent" : "bg-white/25 backdrop-blur-lg backdrop-saturate-150 shadow-[0_4px_20px_-4px_rgba(40,36,109,0.08)]"}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap flex h-[4.75rem] items-center justify-between gap-6",
			children: [
				/* @__PURE__ */ jsx(Link, {
					href: "/",
					className: "flex items-center shrink-0",
					"aria-label": `${clinicName} home`,
					children: /* @__PURE__ */ jsx("div", {
						className: `transition-all ${transparentHeader ? "opacity-90 hover:opacity-100" : "opacity-100"}`,
						children: /* @__PURE__ */ jsx(Image, {
							src: "/logo.webp",
							alt: clinicName,
							width: 483,
							height: 184,
							priority: true,
							className: "h-8 sm:h-10 md:h-11 w-auto"
						})
					})
				}),
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Main",
					className: `hidden items-center gap-7 text-[1.05rem] font-semibold transition-colors lg:flex ${transparentHeader ? "text-white" : "text-forest-800"}`,
					children: NAV.map((item) => /* @__PURE__ */ jsx(Link, {
						href: item.href,
						className: `link-line py-1 transition-colors ${transparentHeader ? "hover:text-emerald-300 text-white/90" : "hover:text-emerald-700 text-forest-800"}`,
						"aria-current": isActive(item.href) ? "page" : void 0,
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("div", {
						className: "hidden sm:inline-flex",
						children: /* @__PURE__ */ jsx(BrandButton, {
							href: "/book-appointment",
							variant: "primary",
							size: "sm",
							children: "Book a consultation"
						})
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setOpen(true),
						"aria-expanded": open,
						"aria-controls": "mobile-menu",
						"aria-label": "Open menu",
						className: `grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${transparentHeader ? "border-white/30 text-white hover:bg-white/10" : "border-forest-800/20 text-forest-800 hover:bg-forest-50"}`,
						children: /* @__PURE__ */ jsx(Menu, {
							className: "size-5",
							"aria-hidden": "true"
						})
					})]
				})
			]
		})
	}), /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxs(motion.div, {
		id: "mobile-menu",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Menu",
		initial: reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" },
		animate: reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.5rem) 2.25rem)" },
		exit: reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" },
		transition: {
			duration: .6,
			ease: [
				.76,
				0,
				.24,
				1
			]
		},
		className: "fixed inset-0 z-[70] flex flex-col bg-forest-900 text-paper",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "wrap flex h-[4.5rem] shrink-0 items-center justify-between",
			children: [/* @__PURE__ */ jsx(Link, {
				href: "/",
				onClick: () => setOpen(false),
				className: "flex items-center",
				"aria-label": `${clinicName} home`,
				children: /* @__PURE__ */ jsx("div", {
					className: "flex items-center justify-center",
					children: /* @__PURE__ */ jsx(Image, {
						src: "/logo.webp",
						alt: clinicName,
						width: 483,
						height: 184,
						className: "h-9 sm:h-10 w-auto",
						priority: true
					})
				})
			}), /* @__PURE__ */ jsx("button", {
				ref: closeRef,
				type: "button",
				onClick: () => setOpen(false),
				"aria-label": "Close menu",
				className: "grid size-11 place-items-center rounded-full border border-paper/30",
				children: /* @__PURE__ */ jsx(X, {
					className: "size-5",
					"aria-hidden": "true"
				})
			})]
		}), /* @__PURE__ */ jsxs("nav", {
			"aria-label": "Mobile",
			className: "wrap flex flex-1 flex-col justify-start pt-6 sm:pt-8 gap-1 overflow-y-auto pb-10",
			children: [NAV.map((item, i) => /* @__PURE__ */ jsx(motion.div, {
				initial: reduce ? false : {
					opacity: 0,
					y: 24
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					delay: reduce ? 0 : .25 + i * .05,
					duration: .6,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				children: /* @__PURE__ */ jsx(Link, {
					href: item.href,
					onClick: () => setOpen(false),
					"aria-current": isActive(item.href) ? "page" : void 0,
					className: "block py-2 font-serif text-[2rem] leading-tight text-paper aria-[current=page]:text-sage-300",
					children: item.label
				})
			}, item.href)), /* @__PURE__ */ jsx("div", {
				className: "mt-8 self-start",
				children: /* @__PURE__ */ jsx(BrandButton, {
					href: "/book-appointment",
					variant: "light",
					onClick: () => setOpen(false),
					children: "Book a consultation"
				})
			})]
		})]
	}) })] });
}
// src/components/NavigationScrollReset.tsx
/**
* Ensures that on route changes (e.g. clicking Treatments, Gallery, FAQ, Pay Now, Contact
* from the bottom of About Us or any page), the browser immediately starts at the top
* without laggy smooth-scrolling upward from the previous page's scroll position.
*/
function NavigationScrollReset() {
	const pathname = usePathname();
	useEffect(() => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		});
		document.documentElement.scrollTop = 0;
		document.body.scrollTop = 0;
	}, [pathname]);
	return null;
}
// src/components/ScrollEffects.tsx
/**
* One place for all GSAP scroll animation across every page:
*   - Explicit attributes: [data-reveal], [data-split], [data-clip], [data-parallax], [data-count]
*   - Global font & image scroll-reveal enhancement across all pages without mutating React-managed text nodes.
*/
function ScrollEffects() {
	const pathname = usePathname();
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		gsap.registerPlugin(ScrollTrigger);
		const restore = [];
		let ctx;
		const raf = requestAnimationFrame(() => {
			ctx = gsap.context(() => {
				document.querySelectorAll("[data-split], [data-blur-words]").forEach((el) => {
					const original = el.innerHTML;
					const words = [];
					const wrapTextNodes = (node) => {
						if (node.nodeType === Node.TEXT_NODE) {
							const text = node.textContent ?? "";
							if (!text.trim()) return;
							const frag = document.createDocumentFragment();
							text.split(/(\s+)/).forEach((token) => {
								if (!token) return;
								if (/^\s+$/.test(token)) frag.append(document.createTextNode(token));
								else {
									const inner = document.createElement("span");
									inner.className = "blur-word";
									inner.textContent = token;
									frag.append(inner);
									words.push(inner);
								}
							});
							node.parentNode?.replaceChild(frag, node);
						} else if (node.nodeType === Node.ELEMENT_NODE) Array.from(node.childNodes).forEach(wrapTextNodes);
					};
					wrapTextNodes(el);
					el.style.visibility = "visible";
					if (words.length === 0) return;
					gsap.fromTo(words, {
						opacity: 0,
						filter: "blur(8px)",
						y: 5
					}, {
						opacity: 1,
						filter: "blur(0px)",
						y: 0,
						duration: .6,
						ease: "power3.out",
						stagger: .045,
						scrollTrigger: {
							trigger: el,
							start: "top 92%",
							once: true
						},
						clearProps: "filter,transform"
					});
					restore.push(() => {
						el.innerHTML = original;
					});
				});
				document.querySelectorAll("[data-reveal]").forEach((el, i) => {
					const shift = window.innerWidth < 768 ? 20 : 40;
					const rect = el.getBoundingClientRect();
					const screenMid = window.innerWidth / 2;
					const elMid = rect.left + rect.width / 2;
					let fromX = -shift;
					if (elMid > screenMid + 40) fromX = shift;
					else if (elMid < screenMid - 40) fromX = -shift;
					else fromX = i % 2 === 0 ? -shift : shift;
					gsap.fromTo(el, {
						opacity: 0,
						x: fromX
					}, {
						opacity: 1,
						x: 0,
						duration: .85,
						ease: "power3.out",
						delay: Number(el.dataset.delay ?? 0),
						scrollTrigger: {
							trigger: el,
							start: "top 92%",
							once: true
						},
						clearProps: "transform"
					});
				});
				document.querySelectorAll("[data-clip]").forEach((el, i) => {
					const initialClip = i % 2 === 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";
					gsap.fromTo(el, { clipPath: initialClip }, {
						clipPath: "inset(0% 0% 0% 0%)",
						duration: 1.1,
						ease: "power4.inOut",
						delay: Number(el.dataset.delay ?? 0),
						scrollTrigger: {
							trigger: el,
							start: "top 90%",
							once: true
						},
						onComplete: () => {
							el.style.clipPath = "none";
						}
					});
				});
				document.querySelectorAll("[data-parallax]").forEach((el) => {
					const amount = Number(el.dataset.parallax ?? .1) * 100;
					gsap.fromTo(el, { yPercent: -amount }, {
						yPercent: amount,
						ease: "none",
						scrollTrigger: {
							trigger: el.parentElement ?? el,
							start: "top bottom",
							end: "bottom top",
							scrub: true
						}
					});
				});
				document.querySelectorAll("[data-count]").forEach((el) => {
					const end = Number(el.dataset.count);
					const suffix = el.dataset.suffix ?? "";
					if (!Number.isFinite(end)) return;
					const state = { v: 0 };
					el.textContent = `0${suffix}`;
					gsap.to(state, {
						v: end,
						duration: 1.8,
						ease: "power2.out",
						onUpdate: () => {
							el.textContent = `${Math.round(state.v).toLocaleString("en")}${suffix}`;
						},
						scrollTrigger: {
							trigger: el,
							start: "top 92%",
							once: true
						}
					});
				});
				document.querySelectorAll("main h1, main h2, main h3, main section p").forEach((el) => {
					if (el.hasAttribute("data-split") || el.hasAttribute("data-blur-words") || el.hasAttribute("data-reveal") || el.closest("[data-reveal], [data-split], [data-blur-words], [style*='opacity'], [style*='transform'], nav, button, [role='region'], [role='dialog']")) return;
					const cs = window.getComputedStyle(el);
					if (Number(cs.opacity) < .95 || cs.transform !== "none") return;
					gsap.fromTo(el, {
						opacity: 0,
						y: 16
					}, {
						opacity: 1,
						y: 0,
						duration: .7,
						ease: "power3.out",
						scrollTrigger: {
							trigger: el,
							start: "top 94%",
							once: true
						},
						clearProps: "transform,opacity"
					});
				});
				document.querySelectorAll("main img").forEach((img) => {
					if (img.closest(".hero-ticker-track, [style*='opacity'], [style*='transform'], button, nav, [role='dialog'], [role='region']") || img.hasAttribute("data-clip") || img.src.includes("/pay/")) return;
					const cs = window.getComputedStyle(img);
					if (Number(cs.opacity) < .95) return;
					gsap.fromTo(img, {
						opacity: 0,
						scale: 1.06
					}, {
						opacity: 1,
						scale: 1,
						duration: .85,
						ease: "power3.out",
						scrollTrigger: {
							trigger: img,
							start: "top 95%",
							once: true
						},
						onStart: () => {
							img.dataset.animating = "1";
						},
						onComplete: () => {
							delete img.dataset.animating;
						},
						clearProps: "transform,opacity"
					});
				});
			});
			ScrollTrigger.refresh();
		});
		const refresh = () => ScrollTrigger.refresh();
		window.addEventListener("load", refresh);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("load", refresh);
			ctx?.revert();
			restore.forEach((fn) => fn());
		};
	}, [pathname]);
	return null;
}
// src/components/ScrollProgress.tsx
function ScrollProgress() {
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 28,
		restDelta: .001
	});
	if (reduce) return null;
	return /* @__PURE__ */ jsx(motion.div, {
		"aria-hidden": "true",
		style: { scaleX },
		className: "fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#8CC63E] via-[#29236E] to-[#EC008C]"
	});
}
// src/components/ScrollToTop.tsx
function ScrollToTop() {
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const handleScroll = () => {
			setVisible(window.scrollY > 300);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ jsx(AnimatePresence, { children: visible && /* @__PURE__ */ jsx(motion.button, {
		type: "button",
		onClick: scrollToTop,
		"aria-label": "Scroll to top",
		title: "Scroll to top",
		initial: {
			opacity: 0,
			scale: .7,
			y: 16
		},
		animate: {
			opacity: 1,
			scale: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			scale: .7,
			y: 16
		},
		transition: {
			duration: .25,
			ease: "easeOut"
		},
		whileHover: { scale: 1.1 },
		whileTap: { scale: .95 },
		className: "fixed bottom-22 right-6 sm:bottom-24 sm:right-7 z-40 grid size-11 sm:size-12 place-items-center rounded-full bg-forest-800 text-white shadow-xl shadow-forest-900/30 ring-2 ring-white/60 hover:bg-forest-700 transition-colors cursor-pointer",
		children: /* @__PURE__ */ jsx(ArrowUp, {
			className: "size-5 sm:size-6",
			strokeWidth: 2.5,
			"aria-hidden": "true"
		})
	}) });
}
// src/components/WhatsAppChat.tsx
function WhatsAppIcon({ className = "size-6" }) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		width: "24",
		height: "24",
		fill: "currentColor",
		className,
		children: /* @__PURE__ */ jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
	});
}
function WhatsAppChat() {
	const [isOpen, setIsOpen] = useState(false);
	const [isTyping, setIsTyping] = useState(true);
	const [timeStr, setTimeStr] = useState("16:38");
	useEffect(() => {
		setTimeStr((/* @__PURE__ */ new Date()).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		}));
	}, []);
	const handleOpen = () => {
		setIsOpen(true);
		setIsTyping(true);
	};
	useEffect(() => {
		if (!isOpen) return;
		const timer = setTimeout(() => {
			setIsTyping(false);
		}, 900);
		return () => clearTimeout(timer);
	}, [isOpen]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
		className: "fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50",
		suppressHydrationWarning: true,
		children: /* @__PURE__ */ jsxs(motion.button, {
			type: "button",
			onClick: () => isOpen ? setIsOpen(false) : handleOpen(),
			"aria-label": "Open WhatsApp chat",
			whileHover: { scale: 1.08 },
			whileTap: { scale: .94 },
			className: "relative grid size-14 place-items-center rounded-full bg-white shadow-2xl border border-gray-100 hover:shadow-green-500/20 text-[#25D366] transition-shadow cursor-pointer",
			children: [/* @__PURE__ */ jsx(WhatsAppIcon, { className: "size-8" }), /* @__PURE__ */ jsx("span", { className: "absolute top-1 right-1 size-3 rounded-full bg-[#25D366] border-2 border-white" })]
		})
	}), /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxs(motion.div, {
		initial: {
			opacity: 0,
			y: 20,
			scale: .95
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: 20,
			scale: .95
		},
		transition: {
			duration: .25,
			ease: "easeOut"
		},
		className: "fixed bottom-22 right-4 sm:bottom-24 sm:right-6 z-50 w-[90vw] max-w-[340px] sm:w-[350px] overflow-hidden rounded-2xl shadow-2xl border border-gray-200/80 bg-[#ece5dd]",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between bg-[#075e54] px-4 py-3.5 text-white",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("div", {
					className: "relative size-10 overflow-hidden rounded-full border border-white/30 bg-gray-200",
					children: /* @__PURE__ */ jsx(Image, {
						src: "/gallery/doc.webp",
						alt: "Dr. Neeta",
						fill: true,
						className: "object-cover",
						sizes: "40px"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "text-sm font-semibold leading-tight text-white",
					children: "Dr. Neeta"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-white/80",
					children: "Typically replies within a day"
				})] })]
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setIsOpen(false),
				"aria-label": "Close chat",
				className: "grid size-7 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer",
				children: /* @__PURE__ */ jsx(X, { className: "size-4" })
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "p-4 flex flex-col min-h-[220px] justify-between relative bg-[#efeae2]",
			style: {
				backgroundImage: "radial-gradient(#00000007 1px, transparent 1px), radial-gradient(#00000007 1px, #efeae2 1px)",
				backgroundSize: "20px 20px",
				backgroundPosition: "0 0, 10px 10px"
			},
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "text-center my-1",
					children: /* @__PURE__ */ jsx("span", {
						className: "text-[11px] font-medium text-gray-500 bg-white/70 px-2 py-0.5 rounded-md shadow-xs",
						children: timeStr
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "my-3",
					children: /* @__PURE__ */ jsx(AnimatePresence, {
						mode: "wait",
						children: isTyping ? /* @__PURE__ */ jsxs(motion.div, {
							initial: {
								opacity: 0,
								scale: .9
							},
							animate: {
								opacity: 1,
								scale: 1
							},
							exit: {
								opacity: 0,
								scale: .9
							},
							transition: { duration: .15 },
							className: "bg-white rounded-2xl rounded-tl-xs px-4 py-3 shadow-sm inline-flex items-center gap-1.5 w-fit",
							children: [
								/* @__PURE__ */ jsx("span", { className: "size-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]" }),
								/* @__PURE__ */ jsx("span", { className: "size-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]" }),
								/* @__PURE__ */ jsx("span", { className: "size-2 rounded-full bg-gray-400 animate-bounce" })
							]
						}, "typing") : /* @__PURE__ */ jsxs(motion.div, {
							initial: {
								opacity: 0,
								y: 8,
								scale: .95
							},
							animate: {
								opacity: 1,
								y: 0,
								scale: 1
							},
							transition: { duration: .2 },
							className: "bg-white rounded-2xl rounded-tl-xs p-3.5 shadow-sm max-w-[85%] text-gray-800 text-[13.5px] leading-relaxed relative",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "font-semibold text-gray-900",
									children: "Hi there 👋"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-gray-700",
									children: "How can I help you?"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "block text-[10px] text-gray-400 text-right mt-1",
									children: timeStr
								})
							]
						}, "message")
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-4 pt-2",
					children: [/* @__PURE__ */ jsxs("a", {
						href: "https://api.whatsapp.com/send/?phone=918160602060&text=&type=phone_number&app_absent=0",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer",
						children: [/* @__PURE__ */ jsx(WhatsAppIcon, { className: "size-5" }), /* @__PURE__ */ jsx("span", { children: "Start Chat" })]
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-[11px] text-gray-500 text-center flex items-center justify-center gap-1 mt-2.5",
						children: [/* @__PURE__ */ jsx("span", { children: "⚡" }), " Free WhatsApp Chat Widget"]
					})]
				})
			]
		})]
	}) })] });
}
// src/lib/seo.ts
var SITE_NAME = "Dr. Neeta's Homeo Health Care";
var DEFAULT_DESCRIPTION = "Dr. Neeta's Homeo Health Care offers unhurried, whole-person homeopathic consultations and honest, educational health information.";
/** Builds metadata for an Astro page. An SEO override saved in MongoDB for the same path wins. */
async function buildMetadata(meta) {
	let override = null;
	try {
		override = await getSeoPage(meta.path);
	} catch {}
	const rawTitle = override?.title ?? meta.title;
	const title = meta.path === "/" ? rawTitle : rawTitle.includes("Dr. Neeta's Homeo Health Care") ? rawTitle : `${rawTitle} | ${SITE_NAME}`;
	const description = override?.description ?? meta.description;
	const image = override?.ogImage || meta.image;
	const noIndex = override?.noIndex ?? meta.noIndex ?? false;
	return {
		title,
		description,
		canonical: `${SITE_URL}${meta.path === "/" ? "" : meta.path}`,
		image,
		type: meta.type ?? "website",
		noIndex
	};
}
function clinicJsonLd(s) {
	const hasAddress = s.addressLine || s.city;
	return {
		"@context": "https://schema.org",
		"@type": "MedicalBusiness",
		"@id": `${SITE_URL}/#clinic`,
		name: s.clinicName || "Dr. Neeta's Homeo Health Care",
		url: SITE_URL,
		description: DEFAULT_DESCRIPTION,
		medicalSpecialty: "Homeopathy",
		...s.phone && { telephone: s.phone },
		...s.email && { email: s.email },
		...hasAddress && { address: {
			"@type": "PostalAddress",
			streetAddress: s.addressLine,
			addressLocality: s.city,
			addressRegion: s.state,
			postalCode: s.postalCode,
			addressCountry: s.country
		} },
		...s.openingHours.length && { openingHours: s.openingHours },
		sameAs: [
			s.instagramUrl,
			s.facebookUrl,
			s.youtubeUrl
		].filter(Boolean)
	};
}
function breadcrumbJsonLd(items) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((it, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: it.name,
			item: `${SITE_URL}${it.path}`
		}))
	};
}
/** Escapes "<" so stored content can never close the script tag. */
function jsonLdString(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
// src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { meta, title, description } = Astro.props;
	const settings = await getSettings().catch(() => defaultSettings);
	const pathname = Astro.url.pathname;
	const pageTitle = meta?.title ?? (title ? `${title} | Dr. Neeta's Homeo Health Care` : `Dr. Neeta's Homeo Health Care | Homeopathy & Wellness Consultations`);
	const pageDesc = meta?.description ?? description ?? "Dr. Neeta's Homeo Health Care offers unhurried, whole-person homeopathic consultations and honest, educational health information.";
	const canonical = meta?.canonical ?? Astro.url.href;
	const ogType = meta?.type ?? "website";
	const ogImage = meta?.image;
	const noIndex = meta?.noIndex ?? false;
	settings.whatsapp || settings.phone;
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#29236E"><title>${pageTitle}</title><meta name="description"${addAttribute(pageDesc, "content")}><link rel="canonical"${addAttribute(canonical, "href")}><link rel="icon" href="/icon.png">${noIndex && renderTemplate`<meta name="robots" content="noindex, nofollow">`}<meta property="og:title"${addAttribute(pageTitle, "content")}><meta property="og:description"${addAttribute(pageDesc, "content")}><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:site_name"${addAttribute(SITE_NAME, "content")}>${ogImage && renderTemplate`<meta property="og:image"${addAttribute(ogImage, "content")}>`}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(pageTitle, "content")}><meta name="twitter:description"${addAttribute(pageDesc, "content")}>${ogImage && renderTemplate`<meta name="twitter:image"${addAttribute(ogImage, "content")}>`}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">${renderHead($$result)}</head><body>${renderComponent($$result, "NavigationScrollReset", NavigationScrollReset, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/NavigationScrollReset",
		"client:component-export": "NavigationScrollReset"
	})}${renderComponent($$result, "ScrollProgress", ScrollProgress, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/ScrollProgress",
		"client:component-export": "ScrollProgress"
	})}${renderComponent($$result, "Header", Header, {
		"clinicName": settings.clinicName,
		"initialPath": pathname,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/Header",
		"client:component-export": "Header"
	})}<main id="main" class="page-enter">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", Footer, {
		"settings": settings,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/Footer",
		"client:component-export": "Footer"
	})}${renderComponent($$result, "ScrollEffects", ScrollEffects, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/ScrollEffects",
		"client:component-export": "ScrollEffects"
	})}${renderComponent($$result, "ScrollToTop", ScrollToTop, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/ScrollToTop",
		"client:component-export": "ScrollToTop"
	})}${renderComponent($$result, "WhatsAppChat", WhatsAppChat, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/WhatsAppChat",
		"client:component-export": "WhatsAppChat"
	})}<div class="fixed inset-x-0 bottom-0 z-30 border-t border-[#29236E]/10 bg-[#F7F6F1]/95 px-4 py-2.5 md:hidden"><a href="/book-appointment" class="btn btn-primary w-full justify-center text-sm">Book a consultation</a></div><script type="application/ld+json">${unescapeHTML(jsonLdString(clinicJsonLd(settings)))}<\/script></body></html>`;
}, "/src/layouts/Layout.astro", void 0);
export { jsonLdString as a, EMERGENCY_NOTE as c, useRouter as d, useSearchParams as f, createComponent as g, Image as h, buildMetadata as i, HOMEOPATHY_SECTIONS as l, Link as m, SITE_NAME as n, BrandButton as o, BlurText as p, breadcrumbJsonLd as r, DISCLAIMER_SHORT as s, $$Layout as t, usePathname as u };
