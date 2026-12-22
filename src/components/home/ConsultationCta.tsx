"use client";

import { motion } from "motion/react";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { BrandButton } from "@/components/BrandButton";
import { BlurText } from "@/components/BlurText";

export function ConsultationCta() {
  return (
    <section className="section py-14 lg:py-20 bg-[#FAF9F4] text-forest-950 relative overflow-hidden">
      <div className="wrap relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center space-y-6"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Dr. Neeta&apos;s Homeo Health Care
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-800 leading-tight">
            <BlurText>Consult Us Now</BlurText>
          </h2>

          <p className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
            <BlurText delay={0.1} stagger={0.025} duration={0.48}>
              Our Mission Of Compassion. Our Vision Of Excellence. Book an appointment or contact Dr. Neeta Parmar directly.
            </BlurText>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <BrandButton href="/book-appointment" variant="primary" size="lg">
              Book an appointment
            </BrandButton>

            <BrandButton
              href="tel:+918160602060"
              variant="outline"
              size="lg"
              icon={<PhoneCall className="size-4" />}
              showArrow={false}
            >
              +91 81606 02060
            </BrandButton>

            <BrandButton
              href="mailto:drneetahomeohealing@gmail.com"
              variant="outline"
              size="lg"
              icon={<Mail className="size-4" />}
              showArrow={false}
            >
              drneetahomeohealing@gmail.com
            </BrandButton>
          </div>

          {/* Quick Clinic Branches Info Cards */}
          <div className="grid gap-6 sm:grid-cols-2 pt-10 text-left">
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-3xl border border-[#29236E]/12 bg-[#EDF3E7] p-6 sm:p-7 transition-all hover:border-[#8CC63E]/50 hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <div className="flex size-6 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-xs">
                  <MapPin className="size-3.5" />
                </div>
                <span>Bhavnagar Clinic</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-ink-soft leading-relaxed">
                2nd Floor, Ratna Plaza complex, R.T.O, Vithalwadi Road, Above R.K travels, Opposite Madhav Complex, Shastrinagar, Bhavnagar, Gujarat
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-3xl border border-[#29236E]/12 bg-[#EDF3E7] p-6 sm:p-7 transition-all hover:border-[#8CC63E]/50 hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <div className="flex size-6 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-xs">
                  <MapPin className="size-3.5" />
                </div>
                <span>Ahmedabad Clinic</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-ink-soft leading-relaxed">
                32_FF, 1st Floor, 4D Square, Opp IIT Eng. College, Nr.Visat Petrol Pump to Gandhinagar Highway, Motera, Ahmedabad, Gujarat
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
