"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Link2, Plus, Search, X } from "lucide-react";

export type FaqItem = { slug: string; question: string; answer: string; category: string; relatedSlugs: string[] };

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N} ]/gu, " ");
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Wraps search terms in <mark>. Text-only, never HTML. */
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="rounded bg-sage-200 px-1 text-forest-900">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function FaqExplorer({
  items,
  categories,
}: {
  items: FaqItem[];
  categories: { key: string; label: string }[];
}) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<string | null>(items[0]?.slug ?? null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const deferred = useDeferredValue(query);
  const bySlug = useMemo(() => new Map(items.map((f) => [f.slug, f])), [items]);
  const categoryLabels = useMemo(
    () => new Map(categories.map((c) => [c.key, c.label])),
    [categories],
  );

  // Open the question in the URL hash (/faq#what-is-homeopathy) and follow hash changes.
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (!bySlug.has(h)) return;
      setCategory("all");
      setQuery("");
      setOpen(h);
      requestAnimationFrame(() =>
        document.getElementById(`faq-${h}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }),
      );
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [bySlug, reduce]);

  const terms = useMemo(() => norm(deferred).split(/\s+/).filter((w) => w.length > 1), [deferred]);
  const results = useMemo(
    () =>
      items.filter(
        (f) =>
          (category === "all" || f.category === category) &&
          (!terms.length || terms.every((w) => norm(`${f.question} ${f.answer}`).includes(w))),
      ),
    [items, category, terms],
  );
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.key, items.filter((f) => f.category === c.key).length])),
    [items, categories],
  );

  const tabsRef = useRef<HTMLDivElement>(null);
  const categoryBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isDragging = useRef(false);
  const dragged = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    const el = categoryBtnRefs.current[category];
    const container = tabsRef.current;
    if (!el || !container) return;
    if (container.scrollWidth > container.clientWidth) {
      const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [category]);

  const onMouseDown = (e: React.MouseEvent) => {
    const el = tabsRef.current;
    if (!el) return;
    isDragging.current = true;
    dragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeft.current = el.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const el = tabsRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - startX.current;
    if (Math.abs(walk) > 4) dragged.current = true;
    el.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    setTimeout(() => {
      dragged.current = false;
    }, 50);
  };

  const toggle = (slug: string) => {
    const next = open === slug ? null : slug;
    setOpen(next);
    history.replaceState(null, "", next ? `#${next}` : window.location.pathname + window.location.search);
  };

  const openRelated = (slug: string) => {
    setCategory("all");
    setQuery("");
    setOpen(slug);
    history.replaceState(null, "", `#${slug}`);
    requestAnimationFrame(() =>
      document.getElementById(`faq-${slug}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }),
    );
  };

  const copyLink = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/faq#${slug}`);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div>
      {/* Modern Logo-Themed Filter & Search Bar */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="rounded-3xl border border-forest-800/12 bg-[#EDF3E7]/85 p-3 sm:p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-forest-700"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, e.g. steroids, medicines, homeopath..."
              autoComplete="off"
              className="w-full rounded-full border border-forest-800/15 bg-white py-3 pl-11 pr-10 text-sm sm:text-base text-ink placeholder:text-ink-soft/70 focus:border-forest-700 focus:outline-none focus:ring-3 focus:ring-emerald-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-sage-100 cursor-pointer"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            ref={tabsRef}
            role="group"
            aria-label="Filter questions by topic"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            style={{ WebkitOverflowScrolling: "touch" }}
            className="flex min-w-0 w-full max-w-full gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x cursor-grab active:cursor-grabbing"
          >
            {[
              { key: "all", label: "All Questions", n: items.length },
              ...categories.filter((c) => counts[c.key]).map((c) => ({ ...c, n: counts[c.key] })),
            ].map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  ref={(el) => {
                    categoryBtnRefs.current[c.key] = el;
                  }}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (!dragged.current) setCategory(c.key);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-white shadow-sm"
                      : "bg-white text-forest-800 border border-forest-800/12 hover:border-emerald-500/50"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-pill"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest-800 -z-0"
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                  <span
                    className={`relative z-10 ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-emerald-500 text-forest-950" : "bg-[#EDF3E7] text-forest-800"
                    }`}
                  >
                    {c.n}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      <p role="status" aria-live="polite" className="mt-6 text-xs sm:text-sm font-medium text-ink-soft">
        {results.length === items.length
          ? `Showing all ${items.length} questions`
          : `Showing ${results.length} of ${items.length} questions`}
        {deferred.trim() && (
          <>
            {" "}
            matching &ldquo;<span className="font-semibold text-forest-800">{deferred.trim()}</span>&rdquo;
          </>
        )}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-forest-800/20 bg-[#EDF3E7]/65 px-6 py-14 text-center">
          <h2 className="font-heading text-2xl font-semibold text-forest-800">No matching question</h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-ink-soft">Try another word, or ask the clinic directly.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="btn btn-ghost mt-6"
          >
            Show all questions
          </button>
        </div>
      ) : (
        <ul className="mt-5 space-y-4">
          <AnimatePresence initial={false}>
            {results.map((f, idx) => {
              const isOpen = open === f.slug;
              const related = f.relatedSlugs.map((s) => bySlug.get(s)).filter((r): r is FaqItem => !!r);
              const panelId = `faq-panel-${f.slug}`;
              const btnId = `faq-${f.slug}`;
              const parts = f.answer.split(/\n{2,}/).filter(Boolean);
              const isMultiPoint = parts.length > 2;

              return (
                <motion.li
                  key={f.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-25px" }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: reduce ? 0 : Math.min(idx * 0.05, 0.25), ease: EASE_OUT }}
                  className={`scroll-mt-36 overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isOpen
                      ? "border-emerald-500/60 bg-white shadow-lg shadow-forest-900/8"
                      : "border-forest-800/10 bg-white hover:border-emerald-500/40 hover:shadow-md"
                  }`}
                >
                  <h2 className="!font-sans">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(f.slug)}
                      className="group flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                    >
                      <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                        <span
                          className={`grid size-9 sm:size-10 shrink-0 place-items-center rounded-2xl text-xs font-bold transition-colors duration-300 ${
                            isOpen
                              ? "bg-forest-800 text-white shadow-sm"
                              : "bg-[#EDF3E7] text-forest-800 border border-emerald-500/30 group-hover:bg-[#557D2C] group-hover:text-white"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-accent mb-0.5">
                            {categoryLabels.get(f.category) ?? "Homeopathy FAQ"}
                          </span>
                          <span className="font-heading text-base sm:text-xl font-semibold leading-snug text-forest-800 transition-colors group-hover:text-emerald-700">
                            <Highlight text={f.question} terms={terms} />
                          </span>
                        </div>
                      </div>

                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-forest-800 bg-forest-800 text-white"
                            : "border-forest-800/20 bg-[#F0EEF7] text-forest-800 group-hover:border-[#557D2C] group-hover:bg-[#557D2C] group-hover:text-white"
                        }`}
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h2>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.4, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-forest-800/8 px-5 pb-6 pt-5 sm:px-6 sm:pl-20">
                          {isMultiPoint ? (
                            <ul className="space-y-2.5 text-sm sm:text-base leading-relaxed text-ink-soft">
                              {parts.map((p) => (
                                <li key={p} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 size-2 shrink-0 rounded-full bg-emerald-500"
                                  />
                                  <span>
                                    <Highlight text={p} terms={terms} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-ink-soft">
                              {parts.map((p) => (
                                <p key={p}>
                                  <Highlight text={p} terms={terms} />
                                </p>
                              ))}
                            </div>
                          )}

                          {related.length > 0 && (
                            <div className="mt-6 rounded-2xl bg-[#EDF3E7]/85 p-4 border border-emerald-500/20">
                              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest-800/70">
                                Related Questions
                              </p>
                              <ul className="mt-2.5 flex flex-wrap gap-2">
                                {related.map((r) => (
                                  <li key={r.slug}>
                                    <button
                                      type="button"
                                      onClick={() => openRelated(r.slug)}
                                      className="group/rel inline-flex items-center gap-1.5 rounded-full bg-white border border-forest-800/12 px-3.5 py-1.5 text-left text-xs sm:text-sm font-medium text-forest-800 transition-colors hover:border-emerald-500 hover:bg-emerald-500 hover:text-white cursor-pointer"
                                    >
                                      <span>{r.question}</span>
                                      <ArrowRight
                                        className="size-3.5 shrink-0 transition-transform group-hover/rel:translate-x-0.5"
                                        aria-hidden="true"
                                      />
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="mt-4 flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => copyLink(f.slug)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-forest-800 cursor-pointer"
                            >
                              {copiedSlug === f.slug ? (
                                <>
                                  <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
                                  <span className="text-emerald-700">Link copied</span>
                                </>
                              ) : (
                                <>
                                  <Link2 className="size-3.5" aria-hidden="true" />
                                  <span>Copy link to question</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
