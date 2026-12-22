"use client";

import Image from "@/lib/compat/image";
import Link from "@/lib/compat/link";
import { motion, useReducedMotion } from "motion/react";
import { BrandButton } from "@/components/BrandButton";
import { BlurText } from "@/components/BlurText";

type HeroSlideImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

/** Cohesive Homeo-Healing photographs for the hero showcase strip */
const HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/gallery/hero-homeo-globules.webp",
    alt: "Homeopathic sugar globules in a wooden spoon with fresh mint and chamomile",
    objectPosition: "center center",
  },
  {
    src: "/gallery/hero-homeo-tinctures.webp",
    alt: "Amber glass homeopathic tincture dropper bottles surrounded by calendula and eucalyptus",
    objectPosition: "center center",
  },
  {
    src: "/gallery/best-medicine-services.webp",
    alt: "Natural homeopathic globules and botanical remedies on warm wood",
    objectPosition: "center center",
  },
  {
    src: "/gallery/hero-homeo-herbs.webp",
    alt: "Medicinal chamomile, calendula, and sage in a stone mortar and pestle",
    objectPosition: "center center",
  },
  {
    src: "/gallery/hero-homeo-dropper.webp",
    alt: "Homeopathic remedy drops gently dispensed into pure water",
    objectPosition: "center center",
  },
  {
    src: "/gallery/hero-homeo-apothecary.webp",
    alt: "Sunlit wooden homeopathic apothecary cabinet with remedy bottles and greenery",
    objectPosition: "center center",
  },
];

export function AloeHeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Hero Banner"
      className="relative w-full overflow-hidden bg-[#FAF9F4] pt-28 sm:pt-36 lg:pt-40"
    >
      {/* Centered Editorial Hero Copy */}
      <div className="wrap relative z-10 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Dr. Neeta&apos;s Homeo Health Care
          </span>

          <h1 className="mt-5 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-semibold leading-[1.12] tracking-tight text-forest-800">
            <BlurText immediate stagger={0.055} duration={0.6}>
              Prioritizing Your Health
              <br />
              For A <span className="text-emerald-600">Better Life</span>
            </BlurText>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base md:text-[17px] leading-relaxed text-ink-soft">
            <BlurText immediate delay={0.22} stagger={0.02} duration={0.48}>
              At Dr. Neeta&apos;s Homeo Health Care, we follow the natural principle of &ldquo;like cures like.&rdquo; Our mission of compassion and vision of excellence deliver holistic care.
            </BlurText>
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <BrandButton href="/about" variant="green" size="lg">
              Know More
            </BrandButton>
            <BrandButton href="/treatments" variant="outline" size="lg">
              View Treatments
            </BrandButton>
          </div>
        </motion.div>
      </div>

      {/* Curved Concave Top + Continuous Horizontal Image Strip */}
      <div className="relative mt-10 sm:mt-14 w-full bg-gradient-to-b from-[#FAF9F4] via-[#FAF9F4] to-[#FAF9F4]">
        {/* Top Concave Arc + Subtle Dashed Border Matching Logo Theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 sm:h-16 md:h-20 w-full overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <path
              d="M0,0 L1440,0 L1440,86 Q720,-8 0,86 Z"
              fill="#FAF9F4"
            />
            <path
              d="M0,84 Q720,-10 1440,84"
              fill="none"
              stroke="#8CC63E"
              strokeOpacity="0.55"
              strokeWidth="1.75"
              strokeDasharray="6 6"
            />
          </svg>
        </div>

        {/* Scrolling / Marquee Photo Track */}
        <div className="relative overflow-hidden pt-2 sm:pt-3 pb-4">
          <div className="hero-ticker-track flex w-max gap-2.5 sm:gap-3.5 hover:[animation-play-state:paused]">
            {[...HERO_IMAGES, ...HERO_IMAGES].map((img, idx) => (
              <div
                key={`${img.src}-${idx}`}
                className="relative h-[220px] w-[260px] sm:h-[265px] sm:w-[310px] md:h-[295px] md:w-[340px] lg:h-[320px] lg:w-[22vw] shrink-0 overflow-hidden rounded-xl border border-forest-800/10 bg-sage-100 shadow-sm"
              >
                <Image
                  src={img.src}
                  alt={idx < HERO_IMAGES.length ? img.alt : ""}
                  aria-hidden={idx >= HERO_IMAGES.length}
                  fill
                  priority={idx < 4}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 310px, 260px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  style={{ objectPosition: img.objectPosition ?? "center center" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
