"use client";

import Image from "@/lib/compat/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Hospital,
  Presentation,
  Stethoscope,
} from "lucide-react";
import { BlurText } from "@/components/BlurText";

const ICONS = { Stethoscope, Award, GraduationCap, Hospital, ClipboardList, Presentation };
export type JourneyItem = { title: string; year: string; text: string; icon: keyof typeof ICONS };

const MILESTONE_IMAGES: Record<string, { src: string; alt: string }> = {
  "Chief Homeo Consultant": {
    src: "/gallery/milestone-1.webp",
    alt: "Homeopathic consultation desk with sugar globules, stethoscope, and casebook",
  },
  "Advance Homeopathy": {
    src: "/gallery/milestone-2.webp",
    alt: "Amber glass homeopathic tincture bottles with chamomile and eucalyptus",
  },
  "Masters of Homeopathy": {
    src: "/gallery/milestone-3.webp",
    alt: "Stone mortar and pestle with dried calendula, sage, and homeopathic vials",
  },
  "Visiting Homeo Consultant": {
    src: "/gallery/milestone-4.webp",
    alt: "Glass dropper dispensing clear homeopathic remedy drops into pure water",
  },
  PCHM: {
    src: "/gallery/milestone-5.webp",
    alt: "Organized oak homeopathic apothecary shelf with amber bottles and herbs",
  },
  "Teaching Faculty": {
    src: "/gallery/milestone-6.webp",
    alt: "Homeopathic repertory reference books beside corked globule vials",
  },
};

function StackingMilestoneCard({
  item,
  index,
  total,
}: {
  item: JourneyItem;
  index: number;
  total: number;
}) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start center", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1, 1 - (total - 1 - index) * 0.012],
  );

  const Icon = ICONS[item.icon];
  const isPresent = item.year.toLowerCase().includes("present");
  const media = MILESTONE_IMAGES[item.title] ?? {
    src: "/gallery/best-achievements.webp",
    alt: item.title,
  };

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{
        top: `calc(7.5rem + ${index * 14}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale }}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#29236E]/12 shadow-lg shadow-[#29236E]/6 origin-top"
      >
        <div className="grid lg:grid-cols-12 items-stretch">
          {/* Left Unified Architectural Sidebar (4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-[#F7F6F1] border-b lg:border-b-0 lg:border-r border-[#29236E]/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${isPresent
                    ? "bg-[#EDF3E7] text-[#557D2C] border border-[#8CC63E]/40"
                    : "bg-white text-[#29236E] border border-[#29236E]/12"
                    }`}
                >
                  <Calendar className="size-3.5 text-[#8CC63E]" aria-hidden="true" />
                  <span>{item.year}</span>
                </span>

                <span className="font-heading text-xs font-bold text-[#29236E]/55">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>

              {/* Milestone Photograph Sliding Smoothly From Left */}
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -26, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#29236E]/12 bg-white"
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="object-cover object-top"
                />

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-2.5 bottom-2.5 rounded-xl border border-white/30 bg-[#16124A]/55 px-3.5 py-2 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-between gap-2"
                >
                  <p className="font-heading text-xs font-semibold text-white truncate">
                    <BlurText delay={0.2} stagger={0.03} duration={0.42}>
                      {item.title}
                    </BlurText>
                  </p>
                  <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#8CC63E]">
                    <span className="size-1.5 rounded-full bg-[#8CC63E]" aria-hidden="true" />
                    {item.year}
                  </span>
                </motion.div>
              </motion.div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#29236E]/10 flex items-center gap-2 text-xs text-[#34443A]">
              <CheckCircle2 className="size-4 text-[#8CC63E] shrink-0" aria-hidden="true" />
              <span className="font-medium">Verified Clinical Credential</span>
              <span className="text-xs font-semibold text-[#29236E]/80">
                Dr. Neeta Parmar
              </span>
            </div>
          </div>

          {/* Right Unified Editorial Content Area (8 cols) with Smooth Right-to-Left Text Reveal */}
          <div className="lg:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-between bg-white">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#557D2C] mb-3">
                <span className="h-px w-5 bg-[#8CC63E]" aria-hidden="true" />
                <span>Dr. Neeta Parmar&apos;s Professional Path</span>
              </div>

              <p className="text-base sm:text-[17px] text-[#34443A] font-normal leading-[1.8]">
                <BlurText delay={0.14} stagger={0.015} duration={0.42}>
                  &ldquo;{item.text}&rdquo;
                </BlurText>
              </p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 rounded-xl bg-[#EDF3E7]/65 p-4 border border-[#8CC63E]/25 border-l-[3px] border-l-[#8CC63E]"
              >
                <h4 className="text-[11px] font-bold text-[#29236E] uppercase tracking-[0.14em] mb-1">
                  Practice Scope &amp; Expertise
                </h4>
                <p className="text-xs sm:text-[13px] text-[#4e5f54] leading-relaxed">
                  Formal postgraduate certifications, institutional appointments, and specialized master homeopathy training across Gujarat and Maharashtra.
                </p>
              </motion.div>
            </motion.div>

            <div className="mt-5 pt-3.5 border-t border-[#29236E]/10 flex items-center justify-end text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#557D2C]">
                <span className="size-1.5 rounded-full bg-[#8CC63E]" aria-hidden="true" />
                {index < total - 1 ? "Scroll for next milestone" : "Final milestone"}
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function JourneyTimeline({ items }: { items: JourneyItem[] }) {
  return (
    <div className="relative mx-auto mt-10 sm:mt-14 w-full space-y-10 sm:space-y-14 pb-12">
      {items.map((item, idx) => (
        <StackingMilestoneCard
          key={item.title}
          item={item}
          index={idx}
          total={items.length}
        />
      ))}
    </div>
  );
}
