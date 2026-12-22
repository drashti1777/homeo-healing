import { m as Link } from "./Layout_AVcaxLsa.mjs";
import { a as MediaImage, t as BotanicalPlaceholder } from "./ui_CoPrkPLZ.mjs";
import { n as ARTICLE_CATEGORY_LABELS } from "./validators_CwIzsvQi.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/BlogCard.tsx
var categoryLabel = (c) => ARTICLE_CATEGORY_LABELS[c] ?? c;
var formatDate = (d) => d ? (/* @__PURE__ */ new Date(`${d}T00:00:00`)).toLocaleDateString("en-IN", {
	day: "numeric",
	month: "long",
	year: "numeric"
}) : "";
function BlogCard({ a, authorName, priority = false }) {
	return /* @__PURE__ */ jsxs(Link, {
		href: `/blog/${a.slug}`,
		className: "group block",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-sage-100",
				children: a.image ? /* @__PURE__ */ jsx(MediaImage, {
					src: a.image,
					alt: a.imageAlt,
					priority,
					className: "absolute inset-0 transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105",
					sizes: "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
				}) : /* @__PURE__ */ jsx(BotanicalPlaceholder, { className: "absolute inset-0" })
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-sage-500",
				children: [a.category ? categoryLabel(a.category) : "Article", a.publishedAt && /* @__PURE__ */ jsxs("span", {
					className: "font-normal normal-case tracking-normal text-ink-soft",
					children: [" · ", formatDate(a.publishedAt)]
				})]
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "mt-2 text-2xl font-normal transition-colors group-hover:text-forest-600",
				children: a.title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-ink-soft",
				children: a.excerpt
			}),
			authorName && /* @__PURE__ */ jsxs("p", {
				className: "mt-3 text-sm text-ink-soft",
				children: ["By ", authorName]
			})
		]
	});
}
export { categoryLabel as n, formatDate as r, BlogCard as t };
