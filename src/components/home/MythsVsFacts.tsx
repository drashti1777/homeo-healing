"use client";

import Image from "@/lib/compat/image";
import { motion, useReducedMotion } from "motion/react";
import { BrandButton } from "@/components/BrandButton";
import { BlurText } from "@/components/BlurText";

const CONDITIONS = [
  "Diabetes",
  "Thyroid",
  "Women Health",
  "Arthritis",
  "Infertility",
  "Sinusitis",
  "Hypertension",
  "Hair & Skin",
  "Allergy",
  "Asthma",
  "Migraine",
  "Spondylitis",
  "Children Diseases",
];

export function MythsVsFacts() {
  const reduce = useReducedMotion();

  return (
    <section className="section relative overflow-hidden bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-y border-[#29236E]/8">
      <div className="wrap">
        {/* Centered Editorial Header matching WhyHomeopathySection */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
            Truth &amp; Awareness
          </span>
          <h2 className="mt-2.5 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight leading-tight">
            <BlurText>
              Myths and Facts about{" "}
              <span className="text-[#557D2C]">HOMEOPATHY</span>
            </BlurText>
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-[#34443A]">
            <BlurText delay={0.1} stagger={0.022} duration={0.45}>
              Take advantage of homeopathy for living a healthy life and stop your search for the best Homeopathy Hospital in Bhavnagar.
            </BlurText>
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Left Column (7 cols): Editorial Magazine Reading Folio */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#29236E]/12 bg-white shadow-xs"
          >
            {/* Editorial Reading Content */}
            <div className="p-7 sm:p-9 lg:p-10 flex-1 flex flex-col justify-between gap-7">
              <div className="space-y-5 text-[15px] sm:text-base text-[#34443A] leading-[1.82]">
                <p>
                  It is believed that Homeopathy treatment is slowly acting, But in many diseases like diarrhea, minor infection and fever it acts faster than other treatments. In chronic diseases like diabetes, high or low blood pressure etc, Homeopathy medicines may take time to heal, but it can eradicate the disease completely. Unlike other treatments in which patient needs to take lifetime medications, homeopathy will bless you with medicine free life after treatment. Homeopathy treatment never leads to unnatural changes and patient feels healthy and fit through this treatment.
                </p>

                <p>
                  There are wide array of Homeopathy hospitals in Bhavnagar but Dr.Neeta&apos;s Homeopathy Clinic run by Dr.Neeta has its own identity. She brings on the table her decades of experience in homeopathy and cures various diseases through her expertise. Whether you are looking for treatment of diabetes, thyroid, women health, arthritis, infertility, sinusitis, hypertension, hair, skin, allergy, asthma, migraine, spondylitis, or children diseases, everything is cured in this homeopathy hospital. Treatment involves complete health evaluation of the patients, thus catering nothing but healthy life to them. You can call this homeopathy hospital as one stop solution for all your health related problems.
                </p>
              </div>

              <div className="space-y-5 border-t border-[#29236E]/10 pt-6">
                <div className="overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                  <div className="hero-ticker-track flex w-max items-center gap-2 hover:[animation-play-state:paused]">
                    {[...CONDITIONS, ...CONDITIONS].map((item, idx) => (
                      <span
                        key={`${item}-${idx}`}
                        aria-hidden={idx >= CONDITIONS.length}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3E7] px-3.5 py-1.5 text-xs font-semibold text-[#29236E] border border-[#8CC63E]/30 shrink-0"
                      >
                        <span className="size-1.5 rounded-full bg-[#8CC63E]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <BrandButton href="/about" variant="primary" size="md">
                    Know More
                  </BrandButton>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Borderless Botanical Photograph */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="group relative min-h-[300px] sm:min-h-[360px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/gallery/hero-homeo-herbs.webp"
                alt="Natural homeopathic botanicals in a mortar and pestle"
                fill
                sizes="(min-width: 1024px) 38vw, 94vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
