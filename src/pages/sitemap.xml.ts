import type { APIRoute } from "astro";
import { getArticles, getConditions, getTreatments } from "@/lib/data";
import { SITE_URL } from "@/lib/env";

const STATIC = [
  "",
  "/about",
  "/about-homeopathy",
  "/treatments",
  "/health-conditions",
  "/gallery",
  "/blog",
  "/faq",
  "/contact",
  "/book-appointment",
  "/privacy-policy",
  "/terms-and-conditions",
  "/medical-disclaimer",
];

type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
};

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async () => {
  const entries: SitemapUrl[] = STATIC.map((p) => ({
    loc: `${SITE_URL}${p}`,
    changefreq: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.7,
  }));

  try {
    const [treatments, conditions, articles] = await Promise.all([
      getTreatments(),
      getConditions(),
      getArticles(),
    ]);
    for (const t of treatments) {
      entries.push({ loc: `${SITE_URL}/treatments/${t.slug}`, lastmod: t.updatedAt, priority: 0.7 });
    }
    for (const c of conditions) {
      entries.push({ loc: `${SITE_URL}/health-conditions/${c.slug}`, lastmod: c.updatedAt, priority: 0.6 });
    }
    for (const a of articles) {
      entries.push({ loc: `${SITE_URL}/blog/${a.slug}`, lastmod: a.updatedAt, priority: 0.6 });
    }
    for (const c of new Set(articles.map((a) => a.category).filter(Boolean))) {
      entries.push({ loc: `${SITE_URL}/blog/category/${c}`, priority: 0.5 });
    }
  } catch (err) {
    console.error("[sitemap] dynamic entries unavailable", err);
  }

  const urlsXml = entries
    .map((e) => {
      const parts = [`<loc>${xmlEscape(e.loc)}</loc>`];
      if (e.lastmod) parts.push(`<lastmod>${xmlEscape(e.lastmod)}</lastmod>`);
      if (e.changefreq) parts.push(`<changefreq>${xmlEscape(e.changefreq)}</changefreq>`);
      if (e.priority !== undefined) parts.push(`<priority>${e.priority}</priority>`);
      return `<url>${parts.join("")}</url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlsXml}</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
