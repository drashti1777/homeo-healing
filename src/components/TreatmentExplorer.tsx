"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "@/lib/compat/image";
import Link from "@/lib/compat/link";
import { usePathname, useRouter, useSearchParams } from "@/lib/compat/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, ShieldAlert, X } from "lucide-react";
import { TreatmentIcon } from "./TreatmentIcon";

export type ExplorerItem = {
  slug: string;
  title: string;
  summary: string;
  conditions: string[];
  group: string;
  icon: string;
  image: string;
  imageAlt: string;
  riskLevel: "standard" | "specialist";
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N} ]/gu, " ");
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function TreatmentExplorer({
  items,
  groups,
}: {
  items: ExplorerItem[];
  groups: { key: string; label: string }[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [group, setGroup] = useState(params.get("group") ?? "all");
  const deferred = useDeferredValue(query);

  const tabsRef = useRef<HTMLDivElement>(null);
  const groupBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isDragging = useRef(false);
  const dragged = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    const el = groupBtnRefs.current[group];
    const container = tabsRef.current;
    if (!el || !container) return;
    if (container.scrollWidth > container.clientWidth) {
      const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [group]);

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

  useEffect(() => {
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (group !== "all") p.set("group", group);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [query, group, pathname, router]);

  const results = useMemo(() => {
    const terms = norm(deferred).split(/\s+/).filter(Boolean);
    return items
      .filter((t) => group === "all" || t.group === group)
      .map((t) => {
        if (!terms.length) return { t, matched: [] as string[] };
        const hay = norm(`${t.title} ${t.summary} ${t.conditions.join(" ")}`);
        if (!terms.every((w) => hay.includes(w))) return null;
        return { t, matched: t.conditions.filter((c) => terms.some((w) => norm(c).includes(w))) };
      })
      .filter((x): x is { t: ExplorerItem; matched: string[] } => x !== null);
  }, [items, group, deferred]);

  const counts = useMemo(
    () => Object.fromEntries(groups.map((g) => [g.key, items.filter((i) => i.group === g.key).length])),
    [items, groups],
  );
  const reset = () => {
    setQuery("");
    setGroup("all");
  };

  return (
    <div>
      {/* Animated Search & Filter Bar with Sliding Spring Pill */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="rounded-3xl border border-forest-800/12 bg-[#EDF3E7]/85 p-3 sm:p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Pills with Sliding Pill */}
          <div
            ref={tabsRef}
            role="group"
            aria-label="Filter by category group"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            style={{ WebkitOverflowScrolling: "touch" }}
            className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x cursor-grab active:cursor-grabbing"
          >
            {[
              { key: "all", label: "All Categories", n: items.length },
              ...groups.filter((g) => counts[g.key]).map((g) => ({ ...g, n: counts[g.key] })),
            ].map((g) => {
              const active = group === g.key;
              return (
                <button
                  key={g.key}
                  ref={(el) => {
                    groupBtnRefs.current[g.key] = el;
                  }}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (!dragged.current) setGroup(g.key);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-white shadow-sm"
                      : "bg-white text-forest-800 border border-forest-800/12 hover:border-emerald-500/50 hover:bg-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="treatment-filter-pill"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest-800 -z-0"
                    />
                  )}
                  <span className="relative z-10">{g.label}</span>
                  <span
                    className={`relative z-10 ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-emerald-500 text-forest-950" : "bg-[#EDF3E7] text-forest-800"
                    }`}
                  >
                    {g.n}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-forest-700"
              aria-hidden="true"
            />
            <label htmlFor="treatment-search" className="sr-only">
              Search treatment categories and conditions
            </label>
            <input
              id="treatment-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search condition..."
              autoComplete="off"
              className="w-full rounded-full border border-forest-800/15 bg-white py-2 pl-10 pr-9 text-xs sm:text-sm text-ink placeholder:text-ink-soft/70 transition-shadow focus:border-forest-700 focus:outline-none focus:ring-3 focus:ring-emerald-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-sage-100 hover:text-forest-900"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Results Count Meta */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="mt-6 flex items-center justify-between text-xs sm:text-sm text-ink-soft"
      >
        <p role="status" aria-live="polite">
          Showing <span className="font-bold text-forest-950">{results.length}</span> of {items.length} categories
          {deferred.trim() && (
            <>
              {" "}
              matching &ldquo;<span className="text-forest-800 font-semibold">{deferred.trim()}</span>&rdquo;
            </>
          )}
        </p>
        {(query || group !== "all") && (
          <button
            type="button"
            onClick={reset}
            className="text-emerald-700 hover:text-emerald-800 font-semibold underline underline-offset-4 cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </motion.div>

      {/* Empty State */}
      {results.length === 0 ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="mt-6 rounded-3xl border border-dashed border-forest-800/20 bg-sage-50/50 p-12 text-center"
        >
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm text-forest-800 mb-4">
            <Search className="size-6 text-emerald-600" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-forest-950">No matching treatment category</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft leading-relaxed">
            We offer holistic constitutional care for a wide spectrum of acute and chronic disorders. Contact Dr. Neeta Parmar to discuss your specific symptoms.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn btn-ghost">
              Show All Categories
            </button>
            <Link href="/contact" className="btn btn-primary">
              Ask Dr. Neeta Directly
            </Link>
          </div>
        </motion.div>
      ) : (
        /* Animated Circular-Medallion Bento Cards */
        <motion.ul layout={!reduce} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map(({ t, matched }, i) => {
              const displayList = matched.length ? matched : t.conditions;
              return (
                <motion.li
                  key={t.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 26, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-35px" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -6, transition: { type: "spring", stiffness: 320, damping: 24 } }
                  }
                  transition={{
                    duration: 0.55,
                    delay: reduce ? 0 : (i < 6 ? i * 0.08 : (i % 3) * 0.09),
                    ease: EASE_OUT,
                  }}
                >
                  <div
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-forest-800/12 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-emerald-500/55 hover:shadow-xl hover:shadow-forest-900/10"
                  >
                    {/* Subtle Top Accent Bar on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-forest-800 to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div>
                      {/* Card Top: Circular Photo + Title + Category Eyebrow */}
                      <div className="flex items-start gap-4">
                        <div className="relative size-18 sm:size-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-500/45 bg-sage-50 shadow-sm transition-all duration-300 group-hover:scale-108 group-hover:rotate-3 group-hover:border-forest-800 group-hover:shadow-md">
                          {t.image ? (
                            <Image
                              src={t.image}
                              alt={t.imageAlt || t.title}
                              fill
                              sizes="80px"
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          ) : (
                            <span className="grid size-full place-items-center text-forest-700">
                              <TreatmentIcon name={t.icon} className="size-8" />
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                              <span className="size-1.5 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
                              {groups.find((g) => g.key === t.group)?.label ?? "Specialty"}
                            </span>
                            {t.riskLevel === "specialist" && (
                              <span
                                title="Specialist medical oversight recommended"
                                className="inline-flex items-center gap-1 rounded-full bg-[#F0EEF7] px-2 py-0.5 text-[10px] font-bold text-forest-800 transition-colors group-hover:bg-[#557D2C] group-hover:text-white"
                              >
                                <ShieldAlert className="size-3 text-accent group-hover:text-emerald-300" aria-hidden="true" />
                                Specialist
                              </span>
                            )}
                          </div>

                          <h3 className="mt-1 font-heading text-lg sm:text-xl font-semibold text-forest-800 leading-snug transition-colors group-hover:text-emerald-700">
                            {t.title}
                          </h3>
                        </div>
                      </div>

                      {/* Complete Live Conditions List with Subtle Hover/Enter Motion */}
                      {displayList.length > 0 && (
                        <ul
                          className="mt-5 flex flex-wrap gap-1.5"
                          aria-label={`Conditions listed under ${t.title}`}
                        >
                          {displayList.map((c, chipIdx) => (
                            <motion.li
                              key={c}
                              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.3,
                                delay: reduce ? 0 : Math.min(chipIdx * 0.025, 0.25),
                                ease: EASE_OUT,
                              }}
                              className={`rounded-lg px-2.5 py-1 text-xs font-medium leading-snug transition-all duration-200 ${
                                matched.includes(c)
                                  ? "bg-forest-800 text-white font-semibold"
                                  : "bg-[#EDF3E7] text-forest-900 border border-emerald-500/20 group-hover:border-emerald-500/45 group-hover:bg-[#e2ecd7]"
                              }`}
                            >
                              {c}
                            </motion.li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
