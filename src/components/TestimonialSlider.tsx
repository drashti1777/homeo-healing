"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play, Quote } from "lucide-react";

type Review = { name: string; location?: string; quote: string };

const INTERVAL = 8500;
const LONG = 420;

const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** Shortest signed offset around a circular ring of length `total`. */
function circularOffset(itemIndex: number, activeIndex: number, total: number): number {
  let diff = itemIndex - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function TestimonialSlider({
  reviews,
}: {
  reviews: Review[];
  theme?: "dark" | "light";
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  const total = reviews.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setExpanded(false);
      setProgress(0);
      setIndex(wrapped);
    },
    [total]
  );

  const step = useCallback(
    (dir: number) => {
      goTo(index + dir);
    },
    [goTo, index]
  );

  useEffect(() => {
    if (expanded || total < 2 || isPaused) return;

    const startTime = Date.now();
    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
      if (elapsed >= INTERVAL) {
        step(1);
      }
    }, 50);

    return () => clearInterval(intervalId);
  }, [index, expanded, step, total, isPaused]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total < 2) return;
    if (info.offset.x < -45 || info.velocity.x < -300) {
      step(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      step(-1);
    }
  };

  if (total === 0) return null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full"
      aria-roledescription="carousel"
      aria-label="Patient testimonials showcase"
    >
      {/* 3D Round-Robin Swipe Carousel Stage */}
      <motion.div
        drag={total > 1 ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={handleDragEnd}
        className="relative mx-auto w-full overflow-hidden py-8 cursor-grab active:cursor-grabbing [perspective:1200px]"
      >
        {/* Height Anchor (invisible spacer matching active card min-height, expands smoothly when Read full story is open) */}
        <div
          className={`relative mx-auto flex items-center justify-center transition-all duration-300 ${
            expanded ? "min-h-[490px] sm:min-h-[480px]" : "min-h-[395px] sm:min-h-[385px]"
          }`}
        >
          {reviews.map((rev, i) => {
            const offset = circularOffset(i, index, total);
            const isCenter = offset === 0;
            const isFlank = Math.abs(offset) === 1;
            const isOuterFlank = Math.abs(offset) === 2;
            const isVisibleDesktop = isCenter || isFlank || isOuterFlank;
            const isLong = rev.quote.length > LONG;

            // Compute circular 3D coordinates for all 5 visible cards around the ring
            let xPct = "0%";
            let scale = 1;
            let opacity = 1;
            let rotateY = 0;
            let zIndex = 30;

            if (!isCenter) {
              if (isFlank) {
                xPct = isDesktop ? (offset < 0 ? "-58%" : "58%") : offset < 0 ? "-105%" : "105%";
                scale = isDesktop ? 0.88 : 0.9;
                opacity = isDesktop ? 0.94 : 0;
                rotateY = isDesktop ? (offset < 0 ? 7 : -7) : 0;
                zIndex = 20;
              } else if (isOuterFlank) {
                xPct = isDesktop ? (offset < 0 ? "-109%" : "109%") : offset < 0 ? "-115%" : "115%";
                scale = isDesktop ? 0.76 : 0.75;
                opacity = isDesktop ? 0.88 : 0;
                rotateY = isDesktop ? (offset < 0 ? 12 : -12) : 0;
                zIndex = 10;
              } else {
                xPct = offset < 0 ? "-120%" : "120%";
                scale = 0.6;
                opacity = 0;
                rotateY = offset < 0 ? 18 : -18;
                zIndex = 0;
              }
            }

            return (
              <motion.div
                key={rev.name}
                initial={false}
                animate={{
                  x: xPct,
                  scale,
                  opacity,
                  rotateY: reduce ? 0 : rotateY,
                  zIndex,
                }}
                transition={
                  reduce
                    ? { duration: 0.15 }
                    : { type: "spring", stiffness: 230, damping: 28, mass: 0.9 }
                }
                onClick={() => {
                  if (!isCenter && (isFlank || isOuterFlank)) {
                    goTo(i);
                  }
                }}
                style={{
                  zIndex,
                  pointerEvents: isCenter || (isVisibleDesktop && isDesktop) ? "auto" : "none",
                }}
                aria-hidden={!isCenter && !(isVisibleDesktop && isDesktop)}
                className={`absolute w-[94%] sm:w-[86%] lg:w-[34%] ${
                  !isCenter && (isFlank || isOuterFlank) ? "cursor-pointer" : ""
                }`}
              >
                <div
                  className={`relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 transition-shadow duration-300 ${
                    isCenter
                      ? "border border-[#29236E]/18 bg-gradient-to-br from-[#FAF9F4] via-[#F5EFF7] to-[#FAF9F4] text-[#34443A] shadow-2xl shadow-[#29236E]/10 min-h-[340px]"
                      : "border border-forest-800/12 bg-[#EDF3E7] text-[#34443A] shadow-md hover:border-[#8CC63E]/50 min-h-[320px]"
                  }`}
                >
                  <div>
                    {/* Header Row */}
                    <div
                      className={`flex items-center justify-between gap-4 pb-4 border-b ${
                        isCenter ? "border-[#29236E]/12" : "border-forest-800/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-9 items-center justify-center rounded-xl shadow-xs ${
                            isCenter
                              ? "bg-[#EDF3E7] text-[#557D2C] border border-[#8CC63E]/35"
                              : "bg-[#8CC63E]/20 text-[#557D2C]"
                          }`}
                        >
                          <Quote className="size-4 fill-current" aria-hidden="true" />
                        </span>
                        <div>
                          <span
                            className={`block text-[11px] font-bold uppercase tracking-[0.16em] ${
                              isCenter ? "text-[#557D2C]" : "text-[#29236E]/65"
                            }`}
                          >
                            Patient Story
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              isCenter ? "text-[#4e5f54]" : "text-ink-soft"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {isCenter && total > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPaused((p) => !p);
                          }}
                          aria-label={isPaused ? "Resume auto play" : "Pause auto play"}
                          className="grid size-8 place-items-center rounded-full border border-[#29236E]/20 bg-white/80 text-[#29236E] transition-colors duration-200 hover:bg-[#557D2C] hover:border-[#557D2C] hover:text-white cursor-pointer"
                          title={isPaused ? "Play" : "Pause"}
                        >
                          {isPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                        </button>
                      )}
                    </div>

                    {/* Quote */}
                    <div className="mt-5">
                      <blockquote
                        onWheel={isCenter && expanded ? (e) => e.stopPropagation() : undefined}
                        onTouchStart={isCenter && expanded ? (e) => e.stopPropagation() : undefined}
                        onPointerDown={isCenter && expanded ? (e) => e.stopPropagation() : undefined}
                        className={`text-sm sm:text-base leading-[1.75] ${
                          isCenter ? "text-[#34443A]" : "text-ink-soft"
                        } ${
                          !isCenter
                            ? "line-clamp-4"
                            : isLong && !expanded
                              ? "line-clamp-5"
                              : isLong && expanded
                                ? "max-h-[210px] sm:max-h-[230px] overflow-y-auto pr-2 overscroll-contain touch-pan-y"
                                : ""
                        }`}
                      >
                        &ldquo;{rev.quote}&rdquo;
                      </blockquote>

                      {isCenter && isLong && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpanded((v) => !v);
                          }}
                          className="mt-2.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#557D2C] hover:text-[#29236E] hover:underline cursor-pointer"
                        >
                          <span>{expanded ? "Show less" : "Read full story"}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Attribution */}
                  <div
                    className={`mt-6 pt-4 border-t flex items-center gap-3 ${
                      isCenter ? "border-[#29236E]/12" : "border-forest-800/10"
                    }`}
                  >
                    <div className="flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-xl bg-[#29236E] font-heading text-xs sm:text-sm font-bold text-white">
                      {initials(rev.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-sm sm:text-base font-semibold leading-tight text-[#29236E]">
                        {rev.name}
                      </h3>
                      {rev.location && (
                        <p
                          className={`mt-0.5 flex items-center gap-1 text-xs truncate ${
                            isCenter ? "text-[#557D2C]" : "text-ink-soft"
                          }`}
                        >
                          <MapPin className="size-3 shrink-0" aria-hidden="true" />
                          <span>{rev.location}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Auto-Play Progress Line */}
                  {isCenter && !isPaused && !expanded && total > 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[3px] bg-[#8CC63E] transition-all duration-75"
                      style={{ width: `${progress}%` }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom Round Controls & Pill Selector */}
      {total > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous testimonial"
            className="grid size-10 place-items-center rounded-full border border-forest-800/20 bg-white text-forest-800 shadow-xs transition-all duration-200 hover:bg-forest-800 hover:border-forest-800 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {reviews.map((rev, idx) => {
              const active = idx === index;
              return (
                <button
                  key={rev.name}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View testimonial from ${rev.name}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-emerald-500 text-forest-950 shadow-sm scale-105"
                      : "bg-[#EDF3E7] text-forest-800 border border-forest-800/15 hover:border-emerald-500/60"
                  }`}
                >
                  {rev.name.replace(/\(.*?\)/g, "").trim()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next testimonial"
            className="grid size-10 place-items-center rounded-full border border-forest-800/20 bg-white text-forest-800 shadow-xs transition-all duration-200 hover:bg-forest-800 hover:border-forest-800 hover:text-white cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
