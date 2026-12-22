import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, f as renderTemplate, p as maybeRenderHead, r as renderComponent } from "./server_DLWgjfqr.mjs";
import { t as createAstro } from "./compiler_Duu8C1b-.mjs";
import { ArrowRight, Building2, Calendar, Check, ClipboardList, Clock, Copy, ExternalLink, Loader2, Mail, MapPin, Moon, RotateCcw, Shield, Sun, Sunrise, User } from "lucide-react";
import { g as createComponent, i as buildMetadata, m as Link, t as $$Layout } from "./Layout_AVcaxLsa.mjs";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { i as CONSULTATION_TYPES, r as BRANCHES, s as TIME_SLOTS, u as appointmentSchema } from "./validators_CwIzsvQi.mjs";
import { t as ErrorBanner } from "./FormBits_Bebp7VFA.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { n as Disclaimer, o as PageHero, r as EmergencyNotice } from "./ui_CoPrkPLZ.mjs";
import { f as getSettings, n as defaultSettings, t as branchesFrom } from "./data_DEb0H6Mm.mjs";
// src/components/forms/AppointmentForm.tsx
function AppointmentForm({ defaultBranch = "bhavnagar" }) {
	const [result, setResult] = useState(null);
	const [serverError, setServerError] = useState(null);
	const [copied, setCopied] = useState(false);
	const inFlight = useRef(false);
	const { register, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } = useForm({
		resolver: zodResolver(appointmentSchema),
		defaultValues: {
			branch: defaultBranch,
			consultationType: "in-clinic",
			preferredTime: "Morning",
			message: "",
			website: ""
		}
	});
	const selectedBranch = watch("branch") || defaultBranch;
	const selectedType = watch("consultationType") || "in-clinic";
	const selectedTime = watch("preferredTime") || "Morning";
	const today = (/* @__PURE__ */ new Date(Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4)).toISOString().slice(0, 10);
	const { onChange: phoneOnChange, ...phoneRegister } = register("phone");
	if (result) return /* @__PURE__ */ jsxs("div", {
		className: "rounded-3xl bg-white p-7 sm:p-10 shadow-xl shadow-forest-950/5 border border-forest-800/10 animate-in fade-in-50 duration-300",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3.5",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700",
					children: /* @__PURE__ */ jsx(Check, { className: "size-6 stroke-[3]" })
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
					className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-500/20",
					children: "Request Received"
				}), /* @__PURE__ */ jsx("h2", {
					className: "font-serif text-2xl sm:text-3xl font-bold text-forest-950 mt-1",
					children: "Appointment Request Submitted"
				})] })]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-7 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-sand-50/60 to-sage-50/70 p-6 sm:p-7 border border-emerald-500/20",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "text-xs uppercase font-bold tracking-wider text-forest-800 flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsx(Shield, { className: "size-4 text-emerald-600" }), "Your Reference Number"]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-2 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "font-mono text-3xl sm:text-4xl font-extrabold tracking-wider text-forest-950",
							children: result.reference
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: async () => {
								try {
									await navigator.clipboard.writeText(result.reference);
									setCopied(true);
									setTimeout(() => setCopied(false), 2e3);
								} catch {}
							},
							className: "inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-emerald-600 active:scale-95 cursor-pointer",
							children: copied ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Check, {
								className: "size-3.5 text-emerald-300",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copied" })] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Copy, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copy ID" })] })
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 text-xs sm:text-sm text-ink-soft",
						children: "Please quote this reference number if you contact the clinic about your request."
					})
				]
			}),
			result.duplicate && /* @__PURE__ */ jsx("div", {
				className: "mt-4 rounded-xl bg-amber-50 p-4 border border-amber-200 text-xs sm:text-sm text-amber-900",
				children: "We already had a request from you for this date, so we have kept your existing slot active."
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 rounded-2xl bg-sand-50/70 p-5 border border-forest-900/10 text-xs sm:text-sm text-ink-soft space-y-2",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-semibold text-forest-950",
						children: "What happens next?"
					}),
					/* @__PURE__ */ jsxs("p", { children: [
						"This is an ",
						/* @__PURE__ */ jsx("strong", { children: "appointment request, not a confirmed booking" }),
						". The clinic will contact you by phone or email to agree a time and confirm your appointment."
					] }),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-ink-soft/80",
						children: "If your concern is urgent, please contact your doctor or local emergency services rather than waiting for a reply."
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-7 flex flex-wrap items-center gap-3.5",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setResult(null);
						reset();
					},
					className: "inline-flex items-center gap-2 rounded-full border border-forest-800/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-forest-900 transition-colors hover:bg-sage-50 cursor-pointer",
					children: [/* @__PURE__ */ jsx(RotateCcw, { className: "size-4" }), "Book another appointment"]
				}), /* @__PURE__ */ jsxs(Link, {
					href: "/",
					className: "inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-all hover:bg-emerald-600",
					children: ["Back to home", /* @__PURE__ */ jsx(ArrowRight, { className: "size-4" })]
				})]
			})
		]
	});
	const onSubmit = handleSubmit(async (values) => {
		if (inFlight.current) return;
		inFlight.current = true;
		setServerError(null);
		try {
			const res = await fetch("/api/appointments", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(values)
			});
			const data = await res.json().catch(() => null);
			if (res.ok && data?.reference) setResult({
				reference: data.reference,
				duplicate: !!data.duplicate
			});
			else setServerError(data?.error ?? "Something went wrong. Please try again.");
		} catch {
			setServerError("We could not reach the server. Check your connection and try again.");
		} finally {
			inFlight.current = false;
		}
	});
	return /* @__PURE__ */ jsxs("form", {
		onSubmit,
		noValidate: true,
		className: "relative space-y-6",
		"aria-label": "Appointment request",
		children: [
			serverError && /* @__PURE__ */ jsx(ErrorBanner, { message: serverError }),
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("label", {
					className: "label mb-2 flex items-center justify-between",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-forest-950 font-bold",
						children: "1. Select Preferred Branch"
					}), /* @__PURE__ */ jsx("span", {
						className: "text-xs font-normal text-ink-soft",
						children: "Choose clinic location"
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
					children: BRANCHES.map((b) => {
						const isChecked = selectedBranch === b;
						return /* @__PURE__ */ jsxs("label", {
							className: `relative flex items-center gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${isChecked ? "border-forest-700 bg-forest-950 text-white shadow-md ring-2 ring-forest-700/20" : "border-sage-200 bg-white hover:border-forest-600/40 hover:bg-sand-50/40 text-forest-950"}`,
							children: [
								/* @__PURE__ */ jsx("input", {
									type: "radio",
									value: b,
									className: "sr-only",
									...register("branch")
								}),
								/* @__PURE__ */ jsx("div", {
									className: `flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${isChecked ? "bg-emerald-500 text-forest-950" : "bg-sage-100 text-forest-800"}`,
									children: /* @__PURE__ */ jsx(MapPin, { className: "size-4.5" })
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ jsx("p", {
										className: `text-sm font-bold truncate ${isChecked ? "text-white" : "text-forest-950"}`,
										children: b === "bhavnagar" ? "Bhavnagar Clinic" : "Ahmedabad Branch"
									}), /* @__PURE__ */ jsx("p", {
										className: `text-xs truncate ${isChecked ? "text-white/70" : "text-ink-soft"}`,
										children: b === "bhavnagar" ? "Shastrinagar • Main Clinic" : "4D Square • Motera"
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: `size-4 rounded-full border flex items-center justify-center ${isChecked ? "border-emerald-400 bg-emerald-400" : "border-sage-300 bg-white"}`,
									children: isChecked && /* @__PURE__ */ jsx("div", { className: "size-1.5 rounded-full bg-forest-950" })
								})
							]
						}, b);
					})
				}),
				errors.branch && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "field-error",
					children: errors.branch.message
				})
			] }),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-4 pt-1",
				children: [
					/* @__PURE__ */ jsx("label", {
						className: "label mb-0 text-forest-950 font-bold",
						children: "2. Patient Details"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("label", {
								htmlFor: "name",
								className: "text-xs font-semibold text-ink-soft mb-1.5 block",
								children: ["Patient name ", /* @__PURE__ */ jsx("span", {
									className: "text-red-500",
									children: "*"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsx("input", {
									id: "name",
									className: "field pl-9.5 text-sm",
									placeholder: "Enter full name",
									autoComplete: "name",
									"aria-invalid": !!errors.name,
									...register("name")
								}), /* @__PURE__ */ jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-soft/50 pointer-events-none" })]
							}),
							errors.name && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "field-error",
								children: errors.name.message
							})
						] }), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("label", {
								htmlFor: "phone",
								className: "text-xs font-semibold text-ink-soft mb-1.5 block",
								children: ["Phone number ", /* @__PURE__ */ jsx("span", {
									className: "text-red-500",
									children: "*"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: `flex items-center rounded-xl border bg-white transition-[border-color,box-shadow] focus-within:border-forest-600 focus-within:ring-4 focus-within:ring-forest-600/15 ${errors.phone ? "!border-[#b4412f]" : "border-sage-200"}`,
								children: [/* @__PURE__ */ jsx("span", {
									className: "flex select-none items-center rounded-l-xl border-r border-sage-200 bg-sage-50/70 px-3 py-[0.8rem] text-sm font-semibold text-forest-900",
									children: "+91"
								}), /* @__PURE__ */ jsx("input", {
									id: "phone",
									type: "tel",
									inputMode: "numeric",
									pattern: "[0-9]{10}",
									maxLength: 10,
									placeholder: "10-digit mobile",
									autoComplete: "tel-national",
									className: "w-full bg-transparent px-3 py-[0.8rem] text-sm text-ink placeholder:text-ink-soft/40 focus:outline-none",
									"aria-invalid": !!errors.phone,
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
							}),
							errors.phone && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "field-error",
								children: errors.phone.message
							})
						] })]
					}),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsxs("label", {
							htmlFor: "email",
							className: "text-xs font-semibold text-ink-soft mb-1.5 block",
							children: ["Email address ", /* @__PURE__ */ jsx("span", {
								className: "text-red-500",
								children: "*"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx("input", {
								id: "email",
								type: "email",
								className: "field pl-9.5 text-sm",
								placeholder: "e.g. patient@example.com",
								autoComplete: "email",
								"aria-invalid": !!errors.email,
								...register("email")
							}), /* @__PURE__ */ jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-soft/50 pointer-events-none" })]
						}),
						errors.email && /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "field-error",
							children: errors.email.message
						})
					] })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-4 pt-1",
				children: [
					/* @__PURE__ */ jsx("label", {
						className: "label mb-0 text-forest-950 font-bold",
						children: "3. Consultation Type & Schedule"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: CONSULTATION_TYPES.filter((t) => t !== "online").map((t) => {
							const isChecked = selectedType === t;
							return /* @__PURE__ */ jsxs("label", {
								className: `relative flex items-center justify-center gap-2.5 p-3 rounded-xl border cursor-pointer text-xs font-medium transition-all ${isChecked ? "border-emerald-600 bg-emerald-50 text-forest-950 font-bold ring-1 ring-emerald-500/30" : "border-sage-200 bg-white hover:border-sage-300 text-ink-soft hover:text-ink"}`,
								children: [
									/* @__PURE__ */ jsx("input", {
										type: "radio",
										value: t,
										className: "sr-only",
										...register("consultationType")
									}),
									t === "in-clinic" && /* @__PURE__ */ jsx(Building2, { className: `size-4 ${isChecked ? "text-emerald-700" : "text-ink-soft"}` }),
									t === "follow-up" && /* @__PURE__ */ jsx(ClipboardList, { className: `size-4 ${isChecked ? "text-emerald-700" : "text-ink-soft"}` }),
									/* @__PURE__ */ jsx("span", { children: t === "in-clinic" ? "In-Clinic Consultation" : "Follow-Up Consultation" })
								]
							}, t);
						})
					}),
					errors.consultationType && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "field-error",
						children: errors.consultationType.message
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("label", {
								htmlFor: "preferredDate",
								className: "text-xs font-semibold text-ink-soft mb-1.5 block",
								children: ["Preferred date ", /* @__PURE__ */ jsx("span", {
									className: "text-red-500",
									children: "*"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsx("input", {
									id: "preferredDate",
									type: "date",
									min: today,
									className: "field pl-9.5 text-sm",
									"aria-invalid": !!errors.preferredDate,
									...register("preferredDate")
								}), /* @__PURE__ */ jsx(Calendar, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-soft/50 pointer-events-none" })]
							}),
							errors.preferredDate && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "field-error",
								children: errors.preferredDate.message
							})
						] }), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("label", {
								className: "text-xs font-semibold text-ink-soft mb-1.5 block",
								children: ["Preferred time of day ", /* @__PURE__ */ jsx("span", {
									className: "text-red-500",
									children: "*"
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-3 gap-2",
								children: TIME_SLOTS.map((slot) => {
									return /* @__PURE__ */ jsxs("label", {
										className: `flex flex-col items-center justify-center p-2 rounded-xl border cursor-pointer text-center transition-all ${selectedTime === slot ? "border-forest-800 bg-forest-900 text-white font-bold" : "border-sage-200 bg-white hover:border-sage-300 text-ink-soft hover:text-ink text-xs"}`,
										children: [
											/* @__PURE__ */ jsx("input", {
												type: "radio",
												value: slot,
												className: "sr-only",
												...register("preferredTime")
											}),
											slot === "Morning" && /* @__PURE__ */ jsx(Sunrise, { className: "size-3.5 mb-0.5 opacity-80" }),
											slot === "Afternoon" && /* @__PURE__ */ jsx(Sun, { className: "size-3.5 mb-0.5 opacity-80" }),
											slot === "Evening" && /* @__PURE__ */ jsx(Moon, { className: "size-3.5 mb-0.5 opacity-80" }),
											/* @__PURE__ */ jsx("span", {
												className: "text-[11px] leading-tight",
												children: slot
											})
										]
									}, slot);
								})
							}),
							errors.preferredTime && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "field-error",
								children: errors.preferredTime.message
							})
						] })]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("label", {
					htmlFor: "message",
					className: "label mb-1.5 flex items-center justify-between",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-forest-950 font-bold",
						children: "4. Message (optional)"
					}), /* @__PURE__ */ jsx("span", {
						className: "text-xs font-normal text-ink-soft",
						children: "Symptoms or health history"
					})]
				}),
				/* @__PURE__ */ jsx("textarea", {
					id: "message",
					rows: 3,
					className: "field text-sm resize-y",
					placeholder: "Briefly tell us what you would like to discuss. Please do not include detailed medical records.",
					"aria-invalid": !!errors.message,
					...register("message")
				}),
				errors.message && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "field-error",
					children: errors.message.message
				})
			] }),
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
			/* @__PURE__ */ jsxs("div", {
				className: "pt-1",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "submit",
					disabled: isSubmitting,
					className: "group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-900 px-9 py-4 text-sm sm:text-base font-semibold text-white shadow-xl shadow-forest-900/20 transition-all duration-200 hover:bg-emerald-500 hover:text-forest-950 hover:shadow-emerald-500/25 active:bg-emerald-600 active:text-forest-950 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer w-full sm:w-auto",
					children: [
						isSubmitting && /* @__PURE__ */ jsx(Loader2, {
							className: "size-4 animate-spin text-white group-hover:text-forest-950",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("span", { children: isSubmitting ? "Sending request…" : "Send appointment request" }),
						!isSubmitting && /* @__PURE__ */ jsx(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })
					]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-xs text-ink-soft",
					children: "Submitting this form does not book an appointment. The clinic will contact you to confirm a time."
				})]
			})
		]
	});
}
// src/pages/book-appointment.astro
var book_appointment_exports = /* @__PURE__ */ __exportAll({
	default: () => $$BookAppointment,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$BookAppointment = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BookAppointment;
	const [meta, settings] = await Promise.all([buildMetadata({
		path: "/book-appointment",
		title: "Request an Appointment | Dr. Neeta's Homeo Health Care",
		description: "Request a homeopathic consultation with Dr. Neeta Parmar in Bhavnagar or Ahmedabad. Immediate reference ID and prompt clinical confirmation."
	}), getSettings().catch(() => defaultSettings)]);
	const branches = branchesFrom(settings);
	const defaultBranch = Astro.url.searchParams.get("branch") === "ahmedabad" ? "ahmedabad" : "bhavnagar";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "meta": meta }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", PageHero, {
		"eyebrow": "Appointments",
		"title": "Request a consultation",
		"intro": "Tell us which clinic and when suits you. Your request is not a booking until the clinic confirms it with you.",
		"crumbs": [{ label: "Book an Appointment" }],
		"bannerImage": "/gallery/intro-homeo-care.webp"
	})}${maybeRenderHead($$result)}<section class="section py-12 lg:py-16 bg-gradient-to-b from-white via-sand-50/40 to-white"><div class="wrap"><div class="grid gap-8 lg:grid-cols-12 items-start"><div class="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-9 shadow-xl shadow-forest-950/5 border border-forest-800/10">${renderComponent($$result, "AppointmentForm", AppointmentForm, {
		"defaultBranch": defaultBranch,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/forms/AppointmentForm",
		"client:component-export": "AppointmentForm"
	})}</div><aside class="lg:col-span-5 space-y-5"><div class="rounded-3xl bg-[#EDF3E7] p-6 sm:p-7 border border-[#8CC63E]/25"><h2 data-split class="font-serif text-xl font-bold text-forest-950 flex items-center gap-2 mb-5">${renderComponent($$result, "Clock", Clock, { "className": "size-5 text-emerald-700" })}What happens next</h2><div class="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-300"><div class="relative"><span class="absolute -left-6 top-0.5 flex size-4.5 items-center justify-center rounded-full bg-forest-900 text-[10px] font-bold text-white shadow-xs">1</span><p class="text-xs sm:text-sm font-semibold text-forest-950">You receive a reference number straight away.</p></div><div class="relative"><span class="absolute -left-6 top-0.5 flex size-4.5 items-center justify-center rounded-full bg-forest-900 text-[10px] font-bold text-white shadow-xs">2</span><p class="text-xs sm:text-sm font-semibold text-forest-950">The clinic reviews your request.</p></div><div class="relative"><span class="absolute -left-6 top-0.5 flex size-4.5 items-center justify-center rounded-full bg-forest-900 text-[10px] font-bold text-white shadow-xs">3</span><p class="text-xs sm:text-sm font-semibold text-forest-950">We contact you by phone or email to agree a time.</p></div><div class="relative"><span class="absolute -left-6 top-0.5 flex size-4.5 items-center justify-center rounded-full bg-forest-900 text-[10px] font-bold text-white shadow-xs">4</span><p class="text-xs sm:text-sm font-semibold text-forest-950">Your appointment is confirmed only once we have spoken with you.</p></div></div></div>${branches.length > 0 && renderTemplate`<div class="rounded-3xl bg-white p-6 sm:p-7 border border-forest-800/10 shadow-xs"><h2 data-split class="font-serif text-xl font-bold text-forest-950 flex items-center gap-2 mb-4">${renderComponent($$result, "MapPin", MapPin, { "className": "size-5 text-emerald-700" })}Our clinics</h2><div class="space-y-4 divide-y divide-forest-900/10">${branches.map((b) => renderTemplate`<div${addAttribute(b.key === "ahmedabad" ? "pt-3.5" : "", "class")}><div class="flex items-center justify-between gap-2"><strong class="text-sm font-bold text-forest-950">${b.key === "ahmedabad" ? "Ahmedabad Branch" : "Bhavnagar Clinic"}</strong>${b.mapLinkUrl && renderTemplate`<a${addAttribute(b.mapLinkUrl, "href")} target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-forest-700 hover:text-emerald-700 underline inline-flex items-center gap-1">Directions ${renderComponent($$result, "ExternalLink", ExternalLink, { "className": "size-3" })}</a>`}</div><p class="mt-1 text-xs sm:text-sm text-ink-soft leading-relaxed font-normal">${b.address}</p></div>`)}</div></div>`}<div class="space-y-3.5">${renderComponent($$result, "EmergencyNotice", EmergencyNotice, {})}${renderComponent($$result, "Disclaimer", Disclaimer, {})}</div></aside></div></div></section>` })}`;
}, "/src/pages/book-appointment.astro", void 0);
var $$file = "/var/www/homeo-healing/src/pages/book-appointment.astro";
var $$url = "/book-appointment";
// \0virtual:astro:page:src/pages/book-appointment@_@astro
var page = () => book_appointment_exports;
export { page };
