import { AlertCircle, CheckCircle2 } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/forms/FormBits.tsx
function Field({ label, error, htmlFor, hint, children }) {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("label", {
			htmlFor,
			className: "label",
			children: label
		}),
		children,
		hint && !error && /* @__PURE__ */ jsx("p", {
			className: "mt-1.5 text-xs text-ink-soft",
			children: hint
		}),
		error && /* @__PURE__ */ jsx("p", {
			id: `${htmlFor}-err`,
			role: "alert",
			className: "field-error",
			children: error.message
		})
	] });
}
function SuccessPanel({ title, children }) {
	return /* @__PURE__ */ jsxs("div", {
		role: "status",
		className: "rounded-3xl border border-sage-300 bg-sage-50 p-8 md:p-10",
		children: [
			/* @__PURE__ */ jsx(CheckCircle2, {
				className: "size-9 text-forest-600",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "mt-4 text-3xl font-normal",
				children: title
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-3 space-y-3 text-ink-soft",
				children
			})
		]
	});
}
function ErrorBanner({ message }) {
	return /* @__PURE__ */ jsxs("div", {
		role: "alert",
		className: "flex gap-3 rounded-2xl border border-[#d9a99f] bg-[#fbeeea] p-4 text-sm text-[#6b2a1e]",
		children: [/* @__PURE__ */ jsx(AlertCircle, {
			className: "mt-0.5 size-5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("p", { children: message })]
	});
}
/** Posts JSON and returns a friendly error string or null on success. */
async function postJson(url, body) {
	try {
		const res = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		});
		if (res.ok) return null;
		return (await res.json().catch(() => null))?.error ?? "Something went wrong. Please try again.";
	} catch {
		return "We could not reach the server. Check your connection and try again.";
	}
}
export { postJson as i, Field as n, SuccessPanel as r, ErrorBanner as t };
