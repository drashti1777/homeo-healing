"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "@/lib/compat/image";
import Link from "@/lib/compat/link";
import { BlurText } from "@/components/BlurText";
import type { SettingsDoc } from "@/lib/data";

const CATEGORIES_COL_1 = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatment", href: "/treatments" },
  { label: "FAQ", href: "/faq" },
];

const CATEGORIES_COL_2 = [
  { label: "Gallery", href: "/gallery" },
  { label: "Pay Now", href: "/pay-now" },
  { label: "Contact Us", href: "/contact" },
];

// TODO: apna LinkedIn page link yahan daalein
const LINKEDIN_URL = "https://www.linkedin.com/";

const ICONS: Record<string, ReactNode> = {
  facebook: <path d="M13.5 22v-8h2.8l.5-3.5h-3.3V8.4c0-1 .4-1.7 1.8-1.7h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.8H7.600V14h2.8v8z" />,
  youtube: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.200.4 4.8a2.600 2.600 0 0 0 1.8 1.8C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.600 2.600 0 0 0 1.800-1.800C22 15.2 22 12 22 12s0-3.200-.4-4.8zM10 15V9l5.200 3z" />,
  whatsapp: (
    <g>
      <path
        fill="#25D366"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"
      />
      <path
        fill="#FFFFFF"
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"
      />
    </g>
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </g>
  ),
  linkedin: <path d="M4 9h3.600v11H4zM5.800 3.500a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200zM10 9h3.400v1.500c.5-.9 1.700-1.800 3.400-1.800 3.600 0 4.200 2.300 4.200 5.3v6h-3.600v-5.300c0-1.300 0-2.900-1.800-2.900s-2 1.400-2 2.800V20H10z" />,
  phone: <path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.700-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z" />,
  mail: <path d="M3 5h18a1 1 0 0 1 1 1v.500l-10 6-10-6V6a1 1 0 0 1 1-1zM2 8.800l10 6 10-6V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />,
};

const SOCIAL_COLOR: Record<string, string> = {
  facebook: "text-[#1877F2]",
  youtube: "text-[#FF0000]",
  whatsapp: "text-[#25D366]",
  instagram: "text-[#E4405F]",
  linkedin: "text-[#0A66C2]",
};

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      {ICONS[name]}
    </svg>
  );
}

function Leaf({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 200" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <path d="M50 0C105 55 100 140 50 190C0 140-5 55 50 0Z" fill="currentColor" />
      <path d="M50 20V200M50 70L22 45M50 70L78 45M50 115L15 85M50 115L85 85M50 155L22 128M50 155L78 128" stroke="#8f86e0" strokeOpacity="0.35" fill="none" />
    </svg>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h4 className="font-heading text-[length:calc(var(--u)*30)] font-semibold tracking-wide leading-none text-white">
      <BlurText>{children}</BlurText>
      <span className="mt-[calc(var(--u)*16)] block h-[calc(var(--u)*3)] w-[calc(var(--u)*62)] bg-[#8CC63E]" aria-hidden="true" />
    </h4>
  );
}

function Clinic({ name, address }: { name: string; address: string }) {
  return (
    <div className="flex gap-[calc(var(--u)*18)]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[calc(var(--u)*34)] shrink-0 text-[#c5d6b0]" fill="currentColor">
        <path fillRule="evenodd" d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
      </svg>
      <div>
        <span className="block text-[length:calc(var(--u)*18)] font-bold uppercase text-[#8CC63E]">{name}</span>
        <span className="mt-[calc(var(--u)*13)] block text-[length:calc(var(--u)*17)] leading-[1.56] text-white">{address}</span>
      </div>
    </div>
  );
}

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-[calc(var(--u)*22)]">
      {links.map((l) => (
        <li key={l.href} className="leading-[calc(var(--u)*36)]">
          <Link href={l.href} className="inline-flex items-center gap-[calc(var(--u)*16)] whitespace-nowrap transition-colors hover:text-[#8CC63E]">
            <span className="size-[calc(var(--u)*9)] rotate-45 border-r-2 border-t-2 border-[#8CC63E]" aria-hidden="true" />
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ settings }: { settings: SettingsDoc }) {
  const reduce = useReducedMotion();
  const facebookUrl = settings.facebookUrl || "https://www.facebook.com/Dr-Neetss-Homeo-Health-Care-107686881068210";
  const instagramUrl = settings.instagramUrl || "https://www.instagram.com/drneetahomeoheathcare/";
  const youtubeUrl = settings.youtubeUrl || "https://www.youtube.com/embed/MmN6xSjrdtk";
  const phone = settings.phone || "+91 81606 02060";
  const email = settings.email || "drneetahomeohealing@gmail.com";

  const bhavnagarAddress =
    settings.addressLine && settings.city
      ? `${settings.addressLine}, ${settings.city}, ${settings.state || "Gujarat"}`
      : "2nd Floor, Ratna Plaza complex, R.T.O, Vithalwadi Road, Above R.K travels, Opposite Madhav Complex, Shastrinagar, Bhavnagar, Gujarat";

  const ahmedabadAddress =
    settings.otherAddresses?.[0] ||
    "32_FF, 1st Floor, 4D Square, Opp IIT Eng. College, Nr.Visat Petrol Pump to Gandhinagar Highway, Motera, Ahmedabad, Gujarat";

  const socials = [
    { name: "facebook", label: "Facebook", href: facebookUrl },
    { name: "youtube", label: "YouTube", href: youtubeUrl },
    { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/918160602060" },
    { name: "instagram", label: "Instagram", href: instagramUrl },
    { name: "linkedin", label: "LinkedIn", href: LINKEDIN_URL },
  ];

  const pill =
    "inline-flex h-[calc(var(--u)*51)] items-center gap-[calc(var(--u)*18)] rounded-full border border-white/40 pl-[calc(var(--u)*20)] pr-[calc(var(--u)*20)] text-[length:calc(var(--u)*21)] text-white transition-colors hover:border-[#8CC63E] hover:bg-white/10";

  return (
    <footer className="relative overflow-hidden bg-[#16124A] font-body text-white [--u:0.75px] xl:[--u:min(calc(100vw/2170),1px)]">
      {/* Creative Layered Botanical Top Wave Transition */}
      <div aria-hidden="true" className="relative z-10 w-full bg-[#F7F6F1] leading-none">
        <svg
          viewBox="0 0 2170 96"
          preserveAspectRatio="none"
          className="block h-10 sm:h-14 md:h-16 w-full"
        >
          <path
            d="M0,34 C360,86 720,10 1085,46 C1450,82 1810,18 2170,54 L2170,96 L0,96 Z"
            fill="#2c2078"
            fillOpacity="0.45"
          />
          <path
            d="M0,54 C420,12 780,82 1180,44 C1580,6 1880,74 2170,32 L2170,96 L0,96 Z"
            fill="#1f195d"
          />
          <path
            d="M0,54 C420,12 780,82 1180,44 C1580,6 1880,74 2170,32"
            fill="none"
            stroke="#8CC63E"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Main area */}
      <div className="relative bg-[radial-gradient(ellipse_at_top_right,#3a2b8c_0%,transparent_40%),radial-gradient(ellipse_at_top_left,#2d2275_0%,transparent_35%)]">
        <Leaf className="-left-[calc(var(--u)*40)] top-[calc(var(--u)*150)] h-[calc(var(--u)*330)] w-[calc(var(--u)*150)] rotate-[28deg] text-[#2c2378]" />
        <Leaf className="-left-[calc(var(--u)*70)] top-[calc(var(--u)*120)] h-[calc(var(--u)*300)] w-[calc(var(--u)*130)] -rotate-[15deg] text-[#241d6a]" />
        <Leaf className="-right-[calc(var(--u)*40)] top-[calc(var(--u)*170)] h-[calc(var(--u)*300)] w-[calc(var(--u)*140)] -rotate-[18deg] text-[#1f1960]" />

        {/* Bottom waves */}
        <svg viewBox="0 440 2170 157" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[calc(var(--u)*157)] w-full">
          <path d="M0,525 C200,548 500,590 700,588 C880,585 1040,522 1220,522 C1420,522 1520,558 1660,555 C1850,550 2000,485 2170,458 V597 H0 Z" fill="#2c2078" />
          <path d="M0,545 C250,575 500,600 750,596 C1000,590 1250,538 1450,545 C1620,552 1720,580 1860,565 C2000,548 2080,505 2170,492 V597 H0 Z" fill="#3a2a8e" />
        </svg>

        <div className="relative mx-auto grid grid-cols-1 gap-10 px-6 pb-24 pt-12 xl:w-[calc(var(--u)*2170)] xl:grid-cols-[calc(var(--u)*781)_calc(var(--u)*510)_calc(var(--u)*558)] xl:gap-0 xl:pb-[calc(var(--u)*85)] xl:pl-[calc(var(--u)*161)] xl:pr-0 xl:pt-[calc(var(--u)*94)]">
          {/* Brand and clinics */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/" aria-label={`${settings.clinicName} home`} className="inline-block leading-none">
              <span className="font-heading flex items-center gap-[calc(var(--u)*13)] text-[length:calc(var(--u)*58)] font-semibold tracking-tight">
                <span className="rounded-[calc(var(--u)*5)] bg-[#8CC63E] px-[calc(var(--u)*6)] leading-[calc(var(--u)*66)]">Dr.</span>
                <span className="leading-[calc(var(--u)*66)]">Neeta&rsquo;s</span>
              </span>
              <span className="font-heading mt-[calc(var(--u)*8)] block text-[length:calc(var(--u)*29)] leading-none text-[#EC3FA8]">HOMEOPATHIC CARE</span>
            </Link>
            <div className="mt-[calc(var(--u)*13)] w-[calc(var(--u)*363)] border-t border-white/30" />
            <p className="mt-[calc(var(--u)*13)] whitespace-nowrap text-[length:calc(var(--u)*27)] italic">Healing Naturally. Living Better.</p>

            <address className="mt-[calc(var(--u)*36)] grid gap-5 not-italic sm:grid-cols-[calc(var(--u)*365)_1fr] sm:gap-0">
              <div className="sm:border-r sm:border-white/30 sm:pr-[calc(var(--u)*16)]">
                <Clinic name="Bhavnagar Clinic" address={bhavnagarAddress} />
              </div>
              <div className="sm:pl-[calc(var(--u)*26)] sm:pr-[calc(var(--u)*30)]">
                <Clinic name="Ahmedabad Clinic" address={ahmedabadAddress} />
              </div>
            </address>

            <div className="mt-[calc(var(--u)*38)] flex flex-wrap gap-[calc(var(--u)*32)]">
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={pill}>
                <Icon name="phone" className="size-[calc(var(--u)*26)] text-[#8CC63E]" />
                {phone}
              </a>
              <a href={`mailto:${email}`} className={`${pill} max-w-full`}>
                <Icon name="mail" className="size-[calc(var(--u)*26)] shrink-0 text-[#8CC63E]" />
                <span className="truncate">{email}</span>
              </a>
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="xl:h-[calc(var(--u)*410)] xl:border-x xl:border-white/30 xl:pl-[calc(var(--u)*56)]"
          >
            <Heading>Categories</Heading>
            <div className="mt-[calc(var(--u)*34)] grid grid-cols-[calc(var(--u)*230)_1fr] text-[length:calc(var(--u)*24)]">
              <LinkList links={CATEGORIES_COL_1} />
              <LinkList links={CATEGORIES_COL_2} />
            </div>
          </motion.div>

          {/* Web presence */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="xl:pl-[calc(var(--u)*49)]"
          >
            <Heading>Web Presence</Heading>

            <div className="mt-[calc(var(--u)*31)] flex flex-wrap gap-[calc(var(--u)*26)] pl-[calc(var(--u)*12)]">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`flex size-[calc(var(--u)*49)] items-center justify-center rounded-[calc(var(--u)*8)] bg-white shadow-xs transition-transform hover:-translate-y-0.5 ${SOCIAL_COLOR[s.name] ?? "text-[#29236E]"}`}
                >
                  <Icon name={s.name} className="size-[calc(var(--u)*28)]" />
                </a>
              ))}
              <Link href="/pay-now" aria-label="Google Pay" className="flex size-[calc(var(--u)*49)] items-center justify-center whitespace-nowrap rounded-[calc(var(--u)*8)] bg-white text-[length:calc(var(--u)*16)] font-medium text-[#5f6368] transition-transform hover:-translate-y-0.5">
                <span className="mr-0.5 font-bold text-[#4285F4]">G</span>Pay
              </Link>
            </div>

            <motion.div
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-[calc(var(--u)*36)] flex w-full max-w-[calc(var(--u)*475)] items-center gap-[calc(var(--u)*14)] rounded-[calc(var(--u)*18)] bg-[#F7F6F1] p-[calc(var(--u)*16)] text-[#29236E]"
            >
              <div className="size-[calc(var(--u)*153)] shrink-0 overflow-hidden rounded-[calc(var(--u)*14)] bg-white">
                <Image src="/pay/footer-qr.webp" alt="UPI QR Code — dr.parmar788@okaxis" width={130} height={138} className="size-full scale-[1.15] object-contain" />
              </div>
              <div className="min-w-0 border-l border-[#29236E]/10 pl-[calc(var(--u)*14)]">
                <span className="block text-[length:calc(var(--u)*21)] font-bold uppercase text-[#8CB83E]">Instant UPI Payment</span>
                <p className="font-heading mt-[calc(var(--u)*8)] text-[length:calc(var(--u)*26)] font-bold">Scan to Pay</p>
                <p className="mt-[calc(var(--u)*6)] truncate text-[length:calc(var(--u)*21)] text-[#6b6b73]">dr.parmar788@okaxis</p>
                <Link href="/pay-now" className="mt-[calc(var(--u)*8)] inline-block text-[length:calc(var(--u)*21)] font-medium underline underline-offset-4">
                  View payment details &rarr;
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/40 bg-[#16124A]">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-5 text-center text-xs sm:flex-row sm:text-left sm:text-sm text-white/85">
          <p>
            Copyright &copy;2026 Dr. Neeta&apos;s Homeo Health Care. All rights reserved.
          </p>
          <p className="sm:text-right">
            Designed &amp; Powered By{" "}
            <a
              href="https://midnightdigital.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8CC63E] font-semibold hover:underline"
            >
              Midnight Digital Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}