"use client";

import Image from "@/lib/compat/image";
import { motion, useReducedMotion } from "motion/react";
import { BestShowcase, type BestTab } from "@/components/BestShowcase";
import { JourneyTimeline, type JourneyItem } from "@/components/JourneyTimeline";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { AboutDoctorButtons } from "@/components/AboutDoctorButtons";
import { BlurText } from "@/components/BlurText";
import { TESTIMONIALS_INTRO } from "@/content/clinic";
import type { DoctorDoc } from "@/lib/data";

export type FeaturedPhoto = {
  src: string;
  alt: string;
  group: string;
};

export type ReviewItem = {
  name: string;
  location?: string;
  quote: string;
};

interface AboutAnimatedContentProps {
  doctor: DoctorDoc | null;
  reviews: ReviewItem[];
  featuredPhotos?: FeaturedPhoto[];
  journey: JourneyItem[];
  whatMakesUsBest: BestTab[];
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function AboutAnimatedContent({
  doctor,
  reviews,
  journey,
  whatMakesUsBest,
}: AboutAnimatedContentProps) {
  const reduce = useReducedMotion();

  return (
    <>
      {/* 1. Welcome & About Her — Editorial Warm Ivory & Royal Purple Showcase */}
      <section className="bg-[#F7F6F1] py-16 sm:py-20 lg:py-24 overflow-hidden" aria-labelledby="welcome-heading">
        <div className="wrap">
          <div className="rounded-3xl sm:rounded-[2.25rem] border border-[#29236E]/12 bg-white p-7 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column (7 cols): Welcome / About Her / Her Achievements */}
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, ease: EASE_OUT }}
                className="lg:col-span-7 space-y-6"
              >
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
                    <span className="h-px w-5 bg-[#8CC63E]" aria-hidden="true" />
                    Her Achievements
                  </span>
                  <h2
                    id="welcome-heading"
                    className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#29236E] leading-[1.14] tracking-tight"
                  >
                    <BlurText>
                      Welcome &middot; <span className="text-[#557D2C]">About Her</span>
                    </BlurText>
                  </h2>
                </div>

                {/* Structured Soft Sage Reading Blocks */}
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#8CC63E]/30 border-l-[3px] border-l-[#8CC63E] bg-[#EDF3E7] p-5 sm:p-6">
                    <p className="text-base sm:text-lg font-semibold text-[#29236E] leading-relaxed">
                      She has graduated from Swami Vivekananda Homoeopathic Medical College, Bhavnagar in 2011.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#29236E]/10 bg-[#F7F6F1] p-5 sm:p-6">
                    <p className="text-sm sm:text-base text-[#34443A] leading-[1.78]">
                      She has completed her post graduation at Ahmedabad Homeopathic Medical College which is affiliated with Hemchandracharya North Gujarat University, Patan in special subject of Repertory, June 2016.
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <AboutDoctorButtons />
                </div>
              </motion.div>

              {/* Right Column (5 cols): Refined Botanical & Soft Lavender Portrait Frame */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: EASE_OUT }}
                className="lg:col-span-5 mx-auto w-full max-w-md"
              >
                <div className="rounded-3xl border border-[#29236E]/12 bg-[#F0EEF7] p-4 sm:p-5">
                  <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-[#29236E]/10 bg-[#EDF3E7]">
                    <Image
                      src={doctor?.photo || "/gallery/doc.webp"}
                      alt={doctor?.photoAlt || doctor?.name || "Dr. Neeta Parmar - Chief Homoeopathic Consultant"}
                      fill
                      priority
                      sizes="(min-width: 1024px) 34vw, 90vw"
                      className="object-cover object-[50%_16%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-4 rounded-2xl bg-white px-5 py-4 border border-[#29236E]/10 text-center">
                    <p className="font-heading text-base sm:text-lg font-semibold text-[#29236E] leading-tight">
                      {doctor?.name || "Dr. Neeta Parmar"}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#557D2C] tracking-wide">
                      B.H.M.S. &middot; M.D. (Repertory)
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Experience & Qualifications Timeline */}
      <section
        className="section relative overflow-x-clip bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-y border-[#29236E]/8"
        aria-labelledby="journey-heading"
      >
        <div className="wrap">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
              <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
              Clinical Milestones
              <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
            </span>
            <h2
              id="journey-heading"
              className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight"
            >
              <BlurText>
                Experience &amp; <span className="text-[#557D2C]">Qualifications</span>
              </BlurText>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#34443A] leading-relaxed">
              Clinical practice, advanced postgraduate training, and academic faculty roles across Gujarat.
            </p>
          </motion.div>

          <JourneyTimeline items={journey} />
        </div>
      </section>

      {/* 3. What Makes Us Best */}
      <section className="section relative overflow-hidden bg-[#F7F6F1] py-16 sm:py-20 lg:py-24" aria-labelledby="best-heading">
        <div className="wrap">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
              <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
              Clinical Excellence
              <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
            </span>
            <h2
              id="best-heading"
              className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight"
            >
              <BlurText>
                What Makes Us <span className="text-[#557D2C]">Best</span>
              </BlurText>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#34443A] leading-relaxed">
              Medicine services, clinical practice, achievements, and vision &amp; mission.
            </p>
          </motion.div>

          <BestShowcase tabs={whatMakesUsBest} />
        </div>
      </section>

      {/* 4. Patient's Testimonials */}
      {reviews.length > 0 && (
        <section
          className="relative bg-[#F0EEF7] py-16 sm:py-20 lg:py-24 border-t border-[#29236E]/8"
          aria-labelledby="about-testimonials-heading"
        >
          <div className="wrap relative">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="mx-auto max-w-xl text-center"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC008C]">
                <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
                Patient Feedback
                <span className="h-px w-4 bg-[#8CC63E]" aria-hidden="true" />
              </span>
              <h2
                id="about-testimonials-heading"
                className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29236E] tracking-tight"
              >
                <BlurText>Patient&apos;s Testimonials</BlurText>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#34443A] leading-relaxed">
                {TESTIMONIALS_INTRO}
              </p>
            </motion.div>
            <div className="mt-8">
              <TestimonialSlider reviews={reviews} theme="light" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
