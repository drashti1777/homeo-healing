"use client";

import Image from "@/lib/compat/image";
import { motion, useReducedMotion } from "motion/react";
import { HeartHandshake, ShieldCheck, Smile } from "lucide-react";
import { BrandButton } from "@/components/BrandButton";
import { BlurText } from "@/components/BlurText";

const PILLARS = [
  { icon: ShieldCheck, label: "No Side Effects" },
  { icon: HeartHandshake, label: "Whole-Person Care" },
  { icon: Smile, label: "All Age Groups" },
];

export function WhyHomeopathySection() {
  const reduce = useReducedMotion();

  return (
    <section className="section relative overflow-hidden bg-[#F7F6F1] py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        {/* Centered Editorial Heading */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
            Gentle &amp; Proven
          </span>
          <h2 className="mt-2.5 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight leading-tight">
            <BlurText>
              Why to go with{" "}
              <span className="text-[#557D2C]">HOMEOPATHY</span>
            </BlurText>
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-[#34443A]">
            <BlurText delay={0.1} stagger={0.03} duration={0.48}>
              Homeopathic medicines are safe and acting very gently!
            </BlurText>
          </p>
        </motion.div>

        {/* Creative 12-Col Asymmetric Collage + Open Editorial Narrative */}
        <div className="mt-12 sm:mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left (6 cols): Clean Single Sanctuary Photograph */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#29236E]/12 bg-white shadow-sm">
              <Image
                src="/gallery/hero-homeo-apothecary.webp"
                alt="Sunlit homeopathic apothecary sanctuary with botanical greenery and amber remedy bottles"
                fill
                sizes="(min-width: 1024px) 46vw, 94vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right (6 cols): Open Editorial Copy + Pillars + Pull-Quote + CTA */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Clean Hairline Pillar Bar */}
            <div className="flex flex-wrap items-center gap-3 pb-5 border-b border-[#29236E]/12">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#8CC63E]/35 bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-bold text-[#29236E]"
                  >
                    <Icon className="size-3.5 text-[#557D2C]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                );
              })}
            </div>

            <p className="text-base sm:text-[17px] text-[#34443A] leading-[1.85]">
              It is proven that it has no side effect as well no interaction with any other pathy like modern medicine. Homeopathy is a science in which we are giving medicine which affects the whole person not a single disease/problem. In many disease only modern medicine gives just temporary relief on the other hand homeopathy medicine are best work in reversible diseases and gives permanent cure......
            </p>

            <div className="rounded-2xl border border-[#8CC63E]/30 border-l-[3px] border-l-[#8CC63E] bg-[#EDF3E7] p-5 sm:p-6">
              <p className="text-sm sm:text-base font-semibold text-[#29236E] leading-relaxed">
                Homeopathic medicines are widely acceptable because it is suitable for all age group from pediatric to geriatric and it&apos;s sweet taste which gives attraction &amp; acceptance towards this medicines.
              </p>
            </div>

            <div className="pt-2">
              <BrandButton href="/treatments" variant="green">
                View Treatments
              </BrandButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
