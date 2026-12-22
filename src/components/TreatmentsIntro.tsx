"use client";

import { motion, useReducedMotion } from "motion/react";
import { Leaf, ShieldCheck, Stethoscope } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { BlurText } from "@/components/BlurText";

interface TreatmentsIntroProps {
  categoriesCount: number;
  conditionsCount: number;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function TreatmentsIntro({ categoriesCount, conditionsCount }: TreatmentsIntroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F6F1] pt-12 pb-6 lg:pt-16 lg:pb-8" aria-labelledby="intro-heading">
      {/* Subtle Ambient Brand Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduce
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.35, 0.55, 0.35],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent"
          >
            Clinical Specializations
          </motion.span>

          <h2
            id="intro-heading"
            className="mt-2.5 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest-800 leading-[1.15] tracking-tight"
          >
            <BlurText>
              Best Homeopathic Treatment{" "}
              <span className="text-emerald-600">Available for Various Disorders</span>
            </BlurText>
          </h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
            className="mt-4 text-base sm:text-[17px] text-ink-soft leading-relaxed"
          >
            Homeopathy is a medical system based on the belief that the body can cure itself. Those who practice it use tiny amounts of natural substances, like plants and minerals. They believe these stimulate the healing process.
          </motion.p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs"
            >
              <Stethoscope className="size-3.5 text-forest-800" aria-hidden="true" />
              <span>
                <AnimatedCounter end={categoriesCount} duration={1.4} /> Clinical Categories
              </span>
            </motion.span>

            <motion.span
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs"
            >
              <Leaf className="size-3.5 text-emerald-600" aria-hidden="true" />
              <span>
                <AnimatedCounter end={conditionsCount} suffix="+" duration={1.8} /> Conditions Listed
              </span>
            </motion.span>

            <motion.span
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
              transition={{ duration: 0.45, delay: 0.38, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/15 bg-[#F0EEF7] px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-2xs"
            >
              <ShieldCheck className="size-3.5 text-accent" aria-hidden="true" />
              Safe &amp; Natural Remedies
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
