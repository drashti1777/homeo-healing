import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { f as renderTemplate, r as renderComponent, y as unescapeHTML } from "./server_DLWgjfqr.mjs";
import "./compiler_Duu8C1b-.mjs";
import { a as jsonLdString, g as createComponent, i as buildMetadata, o as BrandButton, r as breadcrumbJsonLd, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, Loader2, Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { d as contactSchema } from "./validators_CwIzsvQi.mjs";
import { i as postJson, n as Field, r as SuccessPanel, t as ErrorBanner } from "./FormBits_Bebp7VFA.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { a as mapsLink } from "./clinic_CZ0Gg0Ow.mjs";
import { o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { f as getSettings, n as defaultSettings, t as branchesFrom } from "./data_DEb0H6Mm.mjs";
import { t as SITE_URL } from "./env_16tagyNi.mjs";
// src/components/forms/ContactForm.tsx
/** Fields match the previous website's form: Full Name, E-mail Address, Phone No, Message. */
function ContactForm() {
	const [done, setDone] = useState(false);
	const [serverError, setServerError] = useState(null);
	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
		resolver: zodResolver(contactSchema),
		defaultValues: {
			name: "",
			email: "",
			phone: "",
			message: "",
			branch: "either",
			subject: "",
			website: ""
		}
	});
	if (done) return /* @__PURE__ */ jsxs(SuccessPanel, {
		title: "Your message was sent successfully",
		children: [/* @__PURE__ */ jsx("p", { children: "Thank you for getting in touch. The clinic will reply using the email address or phone number you provided." }), /* @__PURE__ */ jsx("p", { children: "For urgent medical concerns, please contact your doctor or local emergency services." })]
	});
	const onSubmit = handleSubmit(async (values) => {
		setServerError(null);
		const error = await postJson("/api/contact", values);
		if (error) setServerError(error);
		else setDone(true);
	});
	const { onChange: phoneOnChange, ...phoneRegister } = register("phone");
	return /* @__PURE__ */ jsxs("form", {
		onSubmit,
		noValidate: true,
		className: "relative space-y-4",
		"aria-label": "Contact enquiry",
		children: [
			serverError && /* @__PURE__ */ jsx(ErrorBanner, { message: serverError }),
			/* @__PURE__ */ jsx(Field, {
				label: "Full Name",
				htmlFor: "c-name",
				error: errors.name,
				children: /* @__PURE__ */ jsx("input", {
					id: "c-name",
					placeholder: "Enter your full name",
					className: "field",
					autoComplete: "name",
					"aria-invalid": !!errors.name,
					"aria-describedby": errors.name ? "c-name-err" : void 0,
					...register("name")
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-6 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Field, {
					label: "E-mail Address",
					htmlFor: "c-email",
					error: errors.email,
					children: /* @__PURE__ */ jsx("input", {
						id: "c-email",
						type: "email",
						placeholder: "you@example.com",
						className: "field",
						autoComplete: "email",
						"aria-invalid": !!errors.email,
						"aria-describedby": errors.email ? "c-email-err" : void 0,
						...register("email")
					})
				}), /* @__PURE__ */ jsx(Field, {
					label: "Phone No",
					htmlFor: "c-phone",
					error: errors.phone,
					children: /* @__PURE__ */ jsxs("div", {
						className: `flex items-center rounded-xl border bg-white transition-[border-color,box-shadow] focus-within:border-forest-600 focus-within:ring-4 focus-within:ring-forest-600/15 ${errors.phone ? "!border-[#b4412f]" : "border-sage-200"}`,
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex select-none items-center rounded-l-xl border-r border-sage-200 bg-sage-50/60 px-3.5 py-[0.8rem] text-[0.95rem] font-medium text-forest-800",
							children: "+91"
						}), /* @__PURE__ */ jsx("input", {
							id: "c-phone",
							type: "tel",
							inputMode: "numeric",
							pattern: "[0-9]{10}",
							maxLength: 10,
							placeholder: "Enter 10-digit number",
							autoComplete: "tel-national",
							className: "w-full bg-transparent px-3 py-[0.8rem] text-[0.95rem] text-ink placeholder:text-ink-soft/50 focus:outline-none",
							"aria-invalid": !!errors.phone,
							"aria-describedby": errors.phone ? "c-phone-err" : void 0,
							...phoneRegister,
							onKeyDown: (e) => {
								if ([
									"Backspace",
									"Delete",
									"Tab",
									"Escape",
									"Enter",
									"ArrowLeft",
									"ArrowRight",
									"Home",
									"End"
								].includes(e.key) || e.ctrlKey || e.metaKey) return;
								if (!/^\d$/.test(e.key)) e.preventDefault();
							},
							onChange: (e) => {
								let val = e.target.value.replace(/\D/g, "");
								if (val.length > 10 && val.startsWith("91")) val = val.slice(2);
								e.target.value = val.slice(0, 10);
								phoneOnChange(e);
							}
						})]
					})
				})]
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Write a Message",
				htmlFor: "c-message",
				error: errors.message,
				hint: "Please do not share detailed medical records here.",
				children: /* @__PURE__ */ jsx("textarea", {
					id: "c-message",
					rows: 3,
					placeholder: "How can Dr. Neeta's team help you?",
					className: "field resize-y",
					"aria-invalid": !!errors.message,
					"aria-describedby": errors.message ? "c-message-err" : void 0,
					...register("message")
				})
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "absolute -left-[9999px] h-0 w-0 overflow-hidden",
				children: /* @__PURE__ */ jsxs("label", { children: ["Leave this field empty", /* @__PURE__ */ jsx("input", {
					type: "text",
					tabIndex: -1,
					autoComplete: "off",
					...register("website")
				})] })
			}),
			/* @__PURE__ */ jsx("div", {
				className: "pt-1",
				children: /* @__PURE__ */ jsx(BrandButton, {
					type: "submit",
					disabled: isSubmitting,
					variant: "primary",
					size: "md",
					icon: isSubmitting ? /* @__PURE__ */ jsx(Loader2, {
						className: "size-4 animate-spin",
						"aria-hidden": "true"
					}) : void 0,
					children: isSubmitting ? "Sending..." : "Send Message"
				})
			})
		]
	});
}
// src/components/ContactHub.tsx
var EASE_OUT = [
	.16,
	1,
	.3,
	1
];
var telHref = (p) => `tel:${p.replace(/[^+\d]/g, "")}`;
function ContactHub({ phone, email, branches }) {
	const reduce = useReducedMotion();
	const displayPhone = phone || "+91 81606 02060";
	const displayEmail = email || "drneetahomeohealing@gmail.com";
	return /* @__PURE__ */ jsxs("div", {
		id: "enquiry",
		children: [/* @__PURE__ */ jsx("section", {
			className: "bg-white py-10 sm:py-12 lg:py-14",
			children: /* @__PURE__ */ jsx("div", {
				className: "wrap",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid items-center gap-8 lg:grid-cols-12 lg:gap-10",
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
						className: "lg:col-span-5 flex flex-col gap-5",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("span", {
									className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent",
									children: "Get In Touch"
								}),
								/* @__PURE__ */ jsxs("h2", {
									className: "mt-1.5 font-heading text-3xl sm:text-4xl font-semibold text-forest-800 leading-[1.15]",
									children: [
										"Reach Out to",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-emerald-600",
											children: "Our Clinic"
										})
									]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2.5 text-sm text-ink-soft leading-relaxed",
									children: "Have a question about constitutional homeopathy or want to plan a consultation with Dr. Neeta Parmar? Connect with us directly."
								})
							] }),
							/* @__PURE__ */ jsxs("div", {
								className: "divide-y divide-forest-800/10 rounded-3xl border border-forest-800/10 bg-[#EDF3E7]/70 px-5 sm:px-6",
								children: [
									/* @__PURE__ */ jsxs("a", {
										href: telHref(displayPhone),
										className: "group flex items-center gap-4 py-4 transition-colors",
										children: [/* @__PURE__ */ jsx("span", {
											className: "grid size-10.5 shrink-0 place-items-center rounded-2xl bg-forest-800 text-emerald-300 shadow-xs transition-transform duration-300 group-hover:scale-105",
											children: /* @__PURE__ */ jsx(PhoneCall, {
												className: "size-4.5",
												"aria-hidden": "true"
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ jsx("span", {
												className: "block text-[11px] font-bold uppercase tracking-[0.16em] text-accent",
												children: "Phone No"
											}), /* @__PURE__ */ jsx("span", {
												className: "mt-0.5 block font-heading text-base font-semibold text-forest-800 group-hover:text-emerald-700 transition-colors",
												children: displayPhone
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("a", {
										href: `mailto:${displayEmail}`,
										className: "group flex items-center gap-4 py-4 transition-colors",
										children: [/* @__PURE__ */ jsx("span", {
											className: "grid size-10.5 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-xs transition-transform duration-300 group-hover:scale-105",
											children: /* @__PURE__ */ jsx(Mail, {
												className: "size-4.5",
												"aria-hidden": "true"
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ jsx("span", {
												className: "block text-[11px] font-bold uppercase tracking-[0.16em] text-accent",
												children: "E-mail Address"
											}), /* @__PURE__ */ jsx("span", {
												className: "mt-0.5 block truncate font-heading text-base font-semibold text-forest-800 group-hover:text-emerald-700 transition-colors",
												children: displayEmail
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-4 py-4",
										children: [/* @__PURE__ */ jsx("span", {
											className: "grid size-10.5 shrink-0 place-items-center rounded-2xl bg-white border border-forest-800/15 text-forest-800 shadow-xs",
											children: /* @__PURE__ */ jsx(Clock, {
												className: "size-4.5",
												"aria-hidden": "true"
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ jsx("span", {
												className: "block text-[11px] font-bold uppercase tracking-[0.16em] text-accent",
												children: "Opening Hours"
											}), /* @__PURE__ */ jsx("span", {
												className: "mt-0.5 block font-heading text-base font-semibold text-forest-800",
												children: "Mon – Sat · 8AM To 8PM"
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-forest-900 p-6 text-white shadow-lg shadow-forest-950/12",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-xs font-bold uppercase tracking-[0.18em] text-emerald-400",
										children: "Direct Appointment Request"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-1.5 text-sm text-white/85 leading-relaxed",
										children: "Choose your clinic branch, preferred date, and consultation time slot right away."
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15",
										children: [/* @__PURE__ */ jsx(BrandButton, {
											href: "/book-appointment",
											variant: "light",
											size: "sm",
											children: "Book an appointment"
										}), /* @__PURE__ */ jsx("span", {
											className: "text-xs font-semibold text-emerald-300",
											children: "Bhavnagar & Ahmedabad"
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ jsxs(motion.div, {
						initial: reduce ? false : {
							opacity: 0,
							x: 20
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
							delay: .08,
							ease: EASE_OUT
						},
						className: "lg:col-span-7 rounded-3xl sm:rounded-[2.25rem] border border-forest-800/12 bg-white p-6 sm:p-8 shadow-xl shadow-forest-950/6",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("span", {
								className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent",
								children: "Leave Reply"
							}),
							/* @__PURE__ */ jsxs("h2", {
								className: "mt-1.5 font-heading text-2xl sm:text-3xl font-semibold text-forest-800 leading-tight",
								children: ["Send Your ", /* @__PURE__ */ jsx("span", {
									className: "text-emerald-600",
									children: "Message"
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1.5 text-sm text-ink-soft leading-relaxed",
								children: "Fill in your details below and our clinical team will get back to you promptly."
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-5",
								children: /* @__PURE__ */ jsx(ContactForm, {})
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "mt-5 pt-4 border-t border-forest-800/10 flex items-center gap-2.5 text-xs text-ink-soft",
							children: [/* @__PURE__ */ jsx(ShieldCheck, {
								className: "size-4 text-emerald-600 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Your contact details and query remain strictly confidential with Dr. Neeta's clinic." })]
						})]
					})]
				})
			})
		}), branches.length > 0 && /* @__PURE__ */ jsx("section", {
			className: "border-y border-emerald-500/15 bg-[#F0EEF7]/85 py-12 sm:py-14 lg:py-16",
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
						ease: EASE_OUT
					},
					className: "mx-auto max-w-2xl text-center mb-10 sm:mb-12",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent",
							children: "Visit In Person"
						}),
						/* @__PURE__ */ jsxs("h2", {
							className: "mt-2 font-heading text-3xl sm:text-4xl font-semibold text-forest-800",
							children: ["Our Clinics in ", /* @__PURE__ */ jsx("span", {
								className: "text-emerald-600",
								children: "Bhavnagar & Ahmedabad"
							})]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2.5 text-sm sm:text-base text-ink-soft",
							children: "Find directions and explore both clinic centres across Gujarat."
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-7 md:grid-cols-2",
					children: branches.map((b, idx) => {
						const isAhmedabad = b.key === "ahmedabad";
						const mapSrc = b.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(b.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
						return /* @__PURE__ */ jsxs(motion.div, {
							initial: reduce ? false : {
								opacity: 0,
								y: 20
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
								duration: .55,
								delay: idx * .1,
								ease: EASE_OUT
							},
							className: "group flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-md shadow-forest-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl",
							children: [/* @__PURE__ */ jsx("div", {
								className: "relative h-64 sm:h-72 w-full bg-[#EDF3E7] border-b border-forest-800/10",
								children: /* @__PURE__ */ jsx("iframe", {
									src: mapSrc,
									title: `Map: ${isAhmedabad ? "Ahmedabad Clinic" : "Bhavnagar Main Clinic"}`,
									loading: "lazy",
									referrerPolicy: "no-referrer-when-downgrade",
									className: "absolute inset-0 size-full border-0",
									allowFullScreen: true
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex flex-1 flex-col justify-between p-6 sm:p-7",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700",
											children: [/* @__PURE__ */ jsx("span", {
												className: "flex size-6 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-xs",
												children: /* @__PURE__ */ jsx(MapPin, {
													className: "size-3.5",
													"aria-hidden": "true"
												})
											}), isAhmedabad ? "Ahmedabad Branch" : "Bhavnagar Main Clinic"]
										}), /* @__PURE__ */ jsxs("a", {
											href: b.mapLinkUrl || mapsLink(b.address),
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 rounded-full border border-forest-800/15 bg-[#F0EEF7] px-3 py-1 text-xs font-semibold text-forest-800 transition-colors hover:bg-[#557D2C] hover:text-white",
											children: ["Directions", /* @__PURE__ */ jsx(ArrowUpRight, {
												className: "size-3.5",
												"aria-hidden": "true"
											})]
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "mt-3 font-heading text-lg sm:text-xl font-semibold text-forest-800",
										children: isAhmedabad ? "Homeo Health Care & Pharmacy" : "Dr. Neeta's Homeo Health Care"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-2 text-xs sm:text-sm text-ink-soft leading-relaxed",
										children: b.address
									})
								] }), /* @__PURE__ */ jsxs("div", {
									className: "mt-5 pt-4 border-t border-forest-800/10 flex flex-wrap items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-forest-800",
										children: "Mon – Sat · 8AM – 8PM"
									}), /* @__PURE__ */ jsx("a", {
										href: `/book-appointment?branch=${b.key}`,
										className: "font-bold text-accent hover:underline underline-offset-4",
										children: "Book at this branch →"
									})]
								})]
							})]
						}, b.key);
					})
				})]
			})
		})]
	});
}
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const [meta, s] = await Promise.all([buildMetadata({
		path: "/contact",
		title: "Contact Us | Homeopathy Clinics in Bhavnagar & Ahmedabad",
		description: "Contact Dr. Neeta's Homeo Health Care in Bhavnagar and Ahmedabad. Phone +91 81606 02060, email, addresses and directions, or send an enquiry online."
	}), getSettings().catch(() => defaultSettings)]);
	const branches = branchesFrom(s);
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Contact",
		"title": "Contact Us",
		"intro": "Dr Neeta Homeopathy Clinic is a one and half decade old renowned clinic that offers the best quality, non-toxic and highly effective treatment in Bhavnagar & Ahmedabad.",
		"crumbs": [{ label: "Contact" }],
		"bannerImage": "/gallery/contact-banner-homeo.webp"
	})}${renderComponent($$result, "ContactHub", ContactHub, {
		"phone": s.phone || "+91 81606 02060",
		"email": s.email || "drneetahomeohealing@gmail.com",
		"branches": branches,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/ContactHub",
		"client:component-export": "ContactHub"
	})}<script type="application/ld+json">${unescapeHTML(jsonLdString([...branches.map((b) => ({
		"@context": "https://schema.org",
		"@type": "MedicalClinic",
		"@id": `${SITE_URL}/contact#${b.key}`,
		name: b.name || "Dr. Neeta's Homeo Health Care",
		medicalSpecialty: "Homeopathic",
		address: {
			"@type": "PostalAddress",
			streetAddress: b.address,
			addressLocality: b.key === "ahmedabad" ? "Ahmedabad" : "Bhavnagar",
			addressRegion: "Gujarat",
			addressCountry: "IN"
		},
		...b.phone && { telephone: b.phone },
		...s.email && { email: s.email },
		...b.hours.length && { openingHours: b.hours },
		parentOrganization: { "@id": `${SITE_URL}/#clinic` }
	})), breadcrumbJsonLd([{
		name: "Home",
		path: "/"
	}, {
		name: "Contact",
		path: "/contact"
	}])]))}<\/script>` })}`;
}, "/src/pages/contact.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/contact.astro";
var $$url = "/contact";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
