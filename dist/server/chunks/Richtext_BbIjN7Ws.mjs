import { Fragment } from "react";
import { h as Image, m as Link } from "./Layout_AVcaxLsa.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Richtext.tsx
/**
* Renders admin-authored text safely as React nodes (never as raw HTML).
* Supported: blank-line paragraphs, "## " / "### " headings, "- " bullet lists, **bold**,
* [text](https://… or /path) links, and ![alt](/media/… or https://…) images on their own line.
*/
var SAFE_URL = /^(https:\/\/|\/(?!\/))/;
function inline(text) {
	return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
		if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ jsx("strong", { children: part.slice(2, -2) }, i);
		const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
		if (m && SAFE_URL.test(m[2])) return m[2].startsWith("/") ? /* @__PURE__ */ jsx(Link, {
			href: m[2],
			children: m[1]
		}, i) : /* @__PURE__ */ jsx("a", {
			href: m[2],
			target: "_blank",
			rel: "noopener noreferrer",
			children: m[1]
		}, i);
		return /* @__PURE__ */ jsx(Fragment, { children: part }, i);
	});
}
function Richtext({ text }) {
	const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
	return /* @__PURE__ */ jsx("div", {
		className: "prose-hh",
		children: blocks.map((block, i) => {
			const img = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
			if (img && SAFE_URL.test(img[2])) return /* @__PURE__ */ jsxs("figure", {
				className: "!my-8",
				children: [/* @__PURE__ */ jsx("span", {
					className: "relative block aspect-[16/9] overflow-hidden rounded-2xl bg-sage-100",
					children: /* @__PURE__ */ jsx(Image, {
						src: img[2],
						alt: img[1],
						fill: true,
						sizes: "(min-width:768px) 46rem, 100vw",
						className: "object-cover"
					})
				}), img[1] && /* @__PURE__ */ jsx("figcaption", {
					className: "mt-2 text-center text-sm text-ink-soft",
					children: img[1]
				})]
			}, i);
			if (block.startsWith("### ")) return /* @__PURE__ */ jsx("h3", { children: block.slice(4) }, i);
			if (block.startsWith("## ")) return /* @__PURE__ */ jsx("h2", { children: block.slice(3) }, i);
			const lines = block.split("\n");
			if (lines.every((l) => l.startsWith("- "))) return /* @__PURE__ */ jsx("ul", { children: lines.map((l, j) => /* @__PURE__ */ jsx("li", { children: inline(l.slice(2)) }, j)) }, i);
			return /* @__PURE__ */ jsx("p", { children: lines.map((l, j) => /* @__PURE__ */ jsxs(Fragment, { children: [j > 0 && /* @__PURE__ */ jsx("br", {}), inline(l)] }, j)) }, i);
		})
	});
}
export { Richtext as t };
