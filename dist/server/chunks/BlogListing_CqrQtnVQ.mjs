import { m as Link } from "./Layout_AVcaxLsa.mjs";
import { Search } from "lucide-react";
import { n as categoryLabel, t as BlogCard } from "./BlogCard_DewJJHqX.mjs";
import { n as Disclaimer, o as PageHero } from "./ui_CoPrkPLZ.mjs";
import { t as ARTICLE_CATEGORIES } from "./validators_CwIzsvQi.mjs";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/BlogListing.tsx
/** Listing shared by /blog and /blog/category/[category]. Search and paging use plain GET links/forms. */
function BlogListing({ category, q, items, total, pages, current, authorNames }) {
	const authorName = new Map(Object.entries(authorNames));
	const base = category ? `/blog/category/${category}` : "/blog";
	const href = (p) => {
		const s = new URLSearchParams();
		if (q) s.set("q", q);
		if (p > 1) s.set("page", String(p));
		const qs = s.toString();
		return qs ? `${base}?${qs}` : base;
	};
	const title = category ? categoryLabel(category) : "Health articles";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: "Articles",
		title,
		intro: "Educational reading, medically reviewed before publication. It is not medical advice and does not replace your doctor.",
		crumbs: category ? [{
			label: "Articles",
			href: "/blog"
		}, { label: title }] : [{ label: "Articles" }],
		bannerImage: "/gallery/hero-homeo-apothecary.webp"
	}), /* @__PURE__ */ jsx("section", {
		className: "section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ jsxs("nav", {
						"aria-label": "Article categories",
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ jsx(Link, {
							href: "/blog",
							"aria-current": !category ? "page" : void 0,
							className: `rounded-full px-4 py-2 text-sm font-medium ${!category ? "bg-forest-800 text-paper" : "text-forest-800 ring-1 ring-sage-200 hover:bg-sage-100"}`,
							children: "All"
						}), ARTICLE_CATEGORIES.map((c) => /* @__PURE__ */ jsx(Link, {
							href: `/blog/category/${c}`,
							"aria-current": category === c ? "page" : void 0,
							className: `rounded-full px-4 py-2 text-sm font-medium ${category === c ? "bg-forest-800 text-paper" : "text-forest-800 ring-1 ring-sage-200 hover:bg-sage-100"}`,
							children: categoryLabel(c)
						}, c))]
					}), /* @__PURE__ */ jsxs("form", {
						role: "search",
						action: base,
						method: "get",
						className: "relative w-full lg:w-80",
						children: [
							/* @__PURE__ */ jsx(Search, {
								className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-forest-600",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ jsx("label", {
								htmlFor: "blog-search",
								className: "sr-only",
								children: "Search articles"
							}),
							/* @__PURE__ */ jsx("input", {
								id: "blog-search",
								name: "q",
								type: "search",
								defaultValue: q,
								placeholder: "Search articles",
								className: "field !rounded-full !pl-11",
								maxLength: 80
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("p", {
					role: "status",
					className: "mt-8 text-sm text-ink-soft",
					children: [
						total,
						" article",
						total === 1 ? "" : "s",
						q && /* @__PURE__ */ jsxs(Fragment, { children: [
							" matching “",
							q,
							"” · ",
							/* @__PURE__ */ jsx(Link, {
								href: base,
								className: "underline",
								children: "clear search"
							})
						] })
					]
				}),
				items.length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: "mt-6 rounded-[2rem] border border-dashed border-sage-300 bg-sage-50 px-6 py-16 text-center",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-normal",
							children: q || category ? "No articles found" : "Articles are being prepared"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-3 max-w-md text-ink-soft",
							children: q || category ? "Try a different search or category." : "Medically reviewed health articles will be published here. In the meantime, our FAQ answers common questions about homeopathy."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-6 flex flex-wrap justify-center gap-3",
							children: [(q || category) && /* @__PURE__ */ jsx(Link, {
								href: "/blog",
								className: "btn btn-ghost",
								children: "All articles"
							}), /* @__PURE__ */ jsx(Link, {
								href: "/faq",
								className: "btn btn-primary",
								children: "Read the FAQ"
							})]
						})
					]
				}) : /* @__PURE__ */ jsx("ul", {
					className: "mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3",
					children: items.map((a, i) => /* @__PURE__ */ jsx("li", {
						"data-reveal": true,
						"data-delay": i % 3 * .08,
						children: /* @__PURE__ */ jsx(BlogCard, {
							a,
							authorName: authorName.get(a.authorSlug),
							priority: i < 3
						})
					}, a._id))
				}),
				pages > 1 && /* @__PURE__ */ jsxs("nav", {
					"aria-label": "Pagination",
					className: "mt-16 flex flex-wrap items-center justify-center gap-2",
					children: [
						current > 1 && /* @__PURE__ */ jsx(Link, {
							href: href(current - 1),
							rel: "prev",
							className: "btn btn-ghost !px-4 !py-2.5",
							children: "Previous"
						}),
						Array.from({ length: pages }, (_, i) => i + 1).map((p) => /* @__PURE__ */ jsx(Link, {
							href: href(p),
							"aria-current": p === current ? "page" : void 0,
							className: `grid size-10 place-items-center rounded-full text-sm font-medium ${p === current ? "bg-forest-800 text-paper" : "text-forest-800 hover:bg-sage-100"}`,
							children: p
						}, p)),
						current < pages && /* @__PURE__ */ jsx(Link, {
							href: href(current + 1),
							rel: "next",
							className: "btn btn-ghost !px-4 !py-2.5",
							children: "Next"
						})
					]
				}),
				/* @__PURE__ */ jsx(Disclaimer, { className: "mt-16" })
			]
		})
	})] });
}
export { BlogListing as t };
