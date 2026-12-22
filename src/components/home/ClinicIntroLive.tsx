"use client";

import Image from "@/lib/compat/image";
import { motion } from "motion/react";
import { BrandButton } from "@/components/BrandButton";
import { BlurText } from "@/components/BlurText";

export function ClinicIntroLive() {
  return (
    <section className="bg-[#F7F6F1] py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl sm:rounded-[2.25rem] border border-[#29236E]/12 bg-white p-7 sm:p-10 lg:p-12 shadow-sm"
        >
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Authentic Doctor Portrait */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#29236E]/10 bg-[#EDF3E7]">
                <Image
                  src="/gallery/doc.webp"
                  alt="Dr. Neeta Parmar (BHMS, MD) at Dr. Neeta's Homeo Health Care"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Right Column: Editorial Header + Content, Stats & Secondary Clinic Photo */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10 py-1">
              {/* Top Title Block */}
              <div>
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EC008C]">
                  <span className="h-px w-6 bg-[#EC008C]" aria-hidden="true" />
                  <span>Dr. Neeta&apos;s Homeo Health Care</span>
                </span>
                <h2 className="mt-3.5 font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold text-[#29236E] leading-[1.16] tracking-tight">
                  <BlurText>
                    Yes! Homeopathy treatment is highly effective.
                  </BlurText>
                </h2>
              </div>

              {/* Lower Split Row: Copy + CTA + Stats on Left, Clinic Team Photo on Right */}
              <div className="grid gap-7 sm:grid-cols-12 items-end">
                <div className="sm:col-span-7 space-y-5">
                  <div className="space-y-3.5 text-sm sm:text-[15px] text-[#34443A] leading-[1.72]">
                    <p className="font-semibold text-[#29236E]">
                      <BlurText delay={0.1} stagger={0.025} duration={0.48}>
                        Want to know why? Because it boosts immune system and body&apos;s healing power.
                      </BlurText>
                    </p>
                    <p>
                      The aspect which makes Homeopathy different from other conventional medications is its way of treatment. A Homeopathy doctor understands the personality and emotions of the patient for knowing the complete nature of his body.
                    </p>
                    <p>
                      The main goal of this treatment is to cure the complete body, instead of emphasizing on any single problem.
                    </p>
                  </div>

                  <div className="pt-1">
                    <BrandButton href="/book-appointment" variant="primary">
                      Booked an appointment
                    </BrandButton>
                  </div>

                  {/* Factual Clinic Highlights */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#29236E]/10">
                    <div className="rounded-2xl bg-[#EDF3E7] px-4 py-3.5 border border-[#8CC63E]/25">
                      <p className="font-heading text-2xl sm:text-3xl font-semibold text-[#29236E] leading-none">
                        2
                      </p>
                      <p className="mt-1.5 text-xs text-[#34443A] font-medium">
                        Bhavnagar &amp; Ahmedabad Clinics
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#F0EEF7] px-4 py-3.5 border border-[#29236E]/10">
                      <p className="font-heading text-2xl sm:text-3xl font-semibold text-[#29236E] leading-none">
                        16
                      </p>
                      <p className="mt-1.5 text-xs text-[#34443A] font-medium">
                        Treatment Categories
                      </p>
                    </div>
                  </div>
                </div>

                {/* Secondary Authentic Clinic Team Photo */}
                <div className="sm:col-span-5">
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#29236E]/10 bg-[#F0EEF7]">
                    <Image
                      src="/gallery/consultation-2.webp"
                      alt="Dr. Neeta Parmar with clinical team during homeopathic consultation"
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 38vw, 90vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
