"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { BrandButton } from "@/components/BrandButton";
import { ContactForm } from "@/components/forms/ContactForm";
import { mapsLink } from "@/content/clinic";
import type { BranchDoc } from "@/lib/data";

interface ContactHubProps {
  phone: string;
  email: string;
  branches: BranchDoc[];
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export function ContactHub({ phone, email, branches }: ContactHubProps) {
  const reduce = useReducedMotion();

  const displayPhone = phone || "+91 81606 02060";
  const displayEmail = email || "drneetahomeohealing@gmail.com";

  return (
    <div id="enquiry" className="overflow-x-hidden">
      {/* Band 1: Clean Editorial Contact Details + Leave Reply Form (Tight, Naturally Balanced Heights) */}
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols): Direct Touchpoints & Quick Appointment */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="lg:col-span-5 min-w-0 flex flex-col gap-5"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Get In Touch
                </span>
                <h2 className="mt-1.5 font-heading text-3xl sm:text-4xl font-semibold text-forest-800 leading-[1.15]">
                  Reach Out to{" "}
                  <span className="text-emerald-600">Our Clinic</span>
                </h2>
                <p className="mt-2.5 text-sm text-ink-soft leading-relaxed">
                  Have a question about constitutional homeopathy or want to plan a consultation with Dr. Neeta Parmar? Connect with us directly.
                </p>
              </div>

              {/* Clean Bordered Direct Info List */}
              <div className="divide-y divide-forest-800/10 rounded-3xl border border-forest-800/10 bg-[#EDF3E7]/70 px-5 sm:px-6">
                <a
                  href={telHref(displayPhone)}
                  className="group flex items-center gap-4 py-4 transition-colors"
                >
                  <span className="grid size-10.5 shrink-0 place-items-center rounded-2xl bg-forest-800 text-emerald-300 shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <PhoneCall className="size-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                      Phone No
                    </span>
                    <span className="mt-0.5 block font-heading text-base font-semibold text-forest-800 group-hover:text-emerald-700 transition-colors">
                      {displayPhone}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${displayEmail}`}
                  className="group flex items-center gap-4 py-4 transition-colors"
                >
                  <span className="grid size-10.5 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Mail className="size-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                      E-mail Address
                    </span>
                    <span className="mt-0.5 block break-all sm:truncate font-heading text-sm sm:text-base font-semibold text-forest-800 group-hover:text-emerald-700 transition-colors">
                      {displayEmail}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 py-4">
                  <span className="grid size-10.5 shrink-0 place-items-center rounded-2xl bg-white border border-forest-800/15 text-forest-800 shadow-xs">
                    <Clock className="size-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                      Opening Hours
                    </span>
                    <span className="mt-0.5 block font-heading text-base font-semibold text-forest-800">
                      Mon – Sat · 8AM To 8PM
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Royal Indigo Callout Card (Zero Empty Middle Space) */}
              <div className="rounded-3xl bg-forest-900 p-6 text-white shadow-lg shadow-forest-950/12">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                  Direct Appointment Request
                </p>
                <p className="mt-1.5 text-sm text-white/85 leading-relaxed">
                  Choose your clinic branch, preferred date, and consultation time slot right away.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                  <BrandButton href="/book-appointment" variant="light" size="sm">
                    Book an appointment
                  </BrandButton>
                  <span className="text-xs font-semibold text-emerald-300">
                    Bhavnagar &amp; Ahmedabad
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column (7 cols): Leave Reply Form Card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-7 min-w-0 rounded-3xl sm:rounded-[2.25rem] border border-forest-800/12 bg-white p-5 sm:p-8 shadow-xl shadow-forest-950/6"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Leave Reply
                </span>
                <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-semibold text-forest-800 leading-tight">
                  Send Your <span className="text-emerald-600">Message</span>
                </h2>
                <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                  Fill in your details below and our clinical team will get back to you promptly.
                </p>

                <div className="mt-5">
                  <ContactForm />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-forest-800/10 flex items-center gap-2.5 text-xs text-ink-soft">
                <ShieldCheck className="size-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Your contact details and query remain strictly confidential with Dr. Neeta&apos;s clinic.</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Band 2: Both Clinics Side-by-Side with Individual Live Maps */}
      {branches.length > 0 && (
        <section className="border-y border-emerald-500/15 bg-[#F0EEF7]/85 py-12 sm:py-14 lg:py-16">
          <div className="wrap">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="mx-auto max-w-2xl text-center mb-10 sm:mb-12"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Visit In Person
              </span>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-forest-800">
                Our Clinics in <span className="text-emerald-600">Bhavnagar &amp; Ahmedabad</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-soft">
                Find directions and explore both clinic centres across Gujarat.
              </p>
            </motion.div>

            <div className="grid gap-7 md:grid-cols-2">
              {branches.map((b, idx) => {
                const isAhmedabad = b.key === "ahmedabad";
                const mapSrc =
                  b.mapEmbedUrl ||
                  `https://maps.google.com/maps?q=${encodeURIComponent(b.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

                return (
                  <motion.div
                    key={b.key}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_OUT }}
                    className="group min-w-0 flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-md shadow-forest-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl"
                  >
                    {/* Live Interactive Google Map for Each Clinic */}
                    <div className="relative h-64 sm:h-72 w-full bg-[#EDF3E7] border-b border-forest-800/10">
                      <iframe
                        src={mapSrc}
                        title={`Map: ${isAhmedabad ? "Ahmedabad Clinic" : "Bhavnagar Main Clinic"}`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 size-full border-0"
                        allowFullScreen
                      />
                    </div>

                    {/* Clinic Details */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                            <span className="flex size-6 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-xs">
                              <MapPin className="size-3.5" aria-hidden="true" />
                            </span>
                            {isAhmedabad ? "Ahmedabad Branch" : "Bhavnagar Main Clinic"}
                          </span>

                          <a
                            href={b.mapLinkUrl || mapsLink(b.address)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-forest-800/15 bg-[#F0EEF7] px-3 py-1 text-xs font-semibold text-forest-800 transition-colors hover:bg-[#557D2C] hover:text-white"
                          >
                            Directions
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        </div>

                        <h3 className="mt-3 font-heading text-lg sm:text-xl font-semibold text-forest-800">
                          {isAhmedabad
                            ? "Homeo Health Care & Pharmacy"
                            : "Dr. Neeta's Homeo Health Care"}
                        </h3>

                        <p className="mt-2 text-xs sm:text-sm text-ink-soft leading-relaxed">
                          {b.address}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-forest-800/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-forest-800">
                          Mon – Sat · 8AM – 8PM
                        </span>
                        <a
                          href={`/book-appointment?branch=${b.key}`}
                          className="font-bold text-accent hover:underline underline-offset-4"
                        >
                          Book at this branch →
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
