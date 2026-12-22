"use client";

import Link from "@/lib/compat/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

type BrandButtonVariant = "primary" | "green" | "light" | "outline";
type BrandButtonSize = "sm" | "md" | "lg";

const VARIANT_STYLES: Record<
  BrandButtonVariant,
  {
    outerGlow: string;
    pillBg: string;
    rim: string;
    waveLeftColor: string;
    waveRightColor: string;
    divider: string;
    text: string;
    medallion: string;
    iconColor: string;
  }
> = {
  // Primary: Website Royal Indigo (#29236e) with Leaf Green (#8cc63e) & Magenta (#eb008b) accents
  primary: {
    outerGlow:
      "shadow-[0_10px_26px_-8px_rgba(41,35,110,0.45)] hover:shadow-[0_14px_32px_-6px_rgba(140,198,62,0.5)]",
    pillBg:
      "bg-gradient-to-r from-[#38318c] via-[#29236e] to-[#201b59]",
    rim: "ring-1 ring-inset ring-[#8cc63e]/75 group-hover:ring-[#9fd252]",
    waveLeftColor: "rgba(140, 198, 62, 0.36)",
    waveRightColor: "rgba(235, 0, 139, 0.24)",
    divider: "bg-white/30",
    text: "text-white",
    medallion:
      "bg-[#ffffff] text-[#29236e] shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
    iconColor: "text-[#ffffff]",
  },
  // Green: Website Leaf Green (#8cc63e) gradient with Indigo accents
  green: {
    outerGlow:
      "shadow-[0_10px_26px_-8px_rgba(117,172,43,0.45)] hover:shadow-[0_14px_32px_-6px_rgba(41,35,110,0.4)]",
    pillBg:
      "bg-gradient-to-r from-[#8cc63e] via-[#75ac2b] to-[#5c8a1f]",
    rim: "ring-1 ring-inset ring-[#d3eba9]/80 group-hover:ring-white/80",
    waveLeftColor: "rgba(211, 235, 169, 0.38)",
    waveRightColor: "rgba(41, 35, 110, 0.24)",
    divider: "bg-white/35",
    text: "text-white",
    medallion:
      "bg-[#ffffff] text-[#29236e] shadow-sm group-hover:bg-[#29236e] group-hover:text-white",
    iconColor: "text-[#ffffff]",
  },
  // Light: Crisp White/Green pill for dark Royal Indigo backgrounds
  light: {
    outerGlow:
      "shadow-[0_10px_26px_-8px_rgba(30,25,89,0.3)] hover:shadow-[0_14px_32px_-6px_rgba(140,198,62,0.55)]",
    pillBg:
      "bg-gradient-to-r from-white via-[#f5faec] to-[#e9f5d4]",
    rim: "ring-1 ring-inset ring-[#8cc63e]/80",
    waveLeftColor: "rgba(140, 198, 62, 0.28)",
    waveRightColor: "rgba(41, 35, 110, 0.1)",
    divider: "bg-[#29236e]/20",
    text: "text-[#29236e]",
    medallion:
      "bg-[#29236e] text-white shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
    iconColor: "text-[#29236e]",
  },
  // Outline: Crisp Indigo-bordered pill transitioning to Royal Indigo on hover
  outline: {
    outerGlow:
      "shadow-[0_8px_20px_-8px_rgba(41,35,110,0.2)] hover:shadow-[0_14px_30px_-6px_rgba(41,35,110,0.4)]",
    pillBg:
      "bg-gradient-to-r from-white via-[#f4f5fb] to-[#eaecf8] group-hover:from-[#38318c] group-hover:via-[#29236e] group-hover:to-[#201b59]",
    rim: "ring-1 ring-inset ring-[#29236e]/25 group-hover:ring-[#8cc63e]/80",
    waveLeftColor: "rgba(140, 198, 62, 0.2)",
    waveRightColor: "rgba(235, 0, 139, 0.1)",
    divider: "bg-[#29236e]/20 group-hover:bg-white/30",
    text: "text-[#29236e] group-hover:text-white",
    medallion:
      "bg-[#29236e] text-white shadow-sm group-hover:bg-[#8cc63e] group-hover:text-[#1e1959]",
    iconColor: "text-[#29236e] group-hover:text-[#ffffff]",
  },
};

const SIZE_STYLES: Record<
  BrandButtonSize,
  {
    pill: string;
    mortar: string;
    divider: string;
    label: string;
    medallion: string;
    arrow: string;
    sprig: string;
  }
> = {
  sm: {
    pill: "gap-2.5 pl-3.5 pr-1.5 py-1.5",
    mortar: "size-6",
    divider: "h-5",
    label: "text-xs sm:text-sm",
    medallion: "size-7",
    arrow: "size-3.5",
    sprig: "-top-2.5 right-2.5 w-7 h-5",
  },
  md: {
    pill: "gap-3.5 pl-4.5 pr-2 py-2",
    mortar: "size-8",
    divider: "h-7",
    label: "text-sm sm:text-base",
    medallion: "size-9",
    arrow: "size-4",
    sprig: "-top-3 right-3 w-9 h-6",
  },
  lg: {
    pill: "gap-3.5 pl-5 pr-2.5 py-2.5",
    mortar: "size-8 sm:size-9",
    divider: "h-7 sm:h-8",
    label: "text-sm sm:text-base",
    medallion: "size-9 sm:size-10",
    arrow: "size-4",
    sprig: "-top-3 right-3.5 w-10 h-6",
  },
};

/** Refined Mortar & Pestle with botanical leaves for Homeopathic healing. */
function MortarPestleMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      {/* Botanical leaves */}
      <path
        d="M17.2 17.5C12.5 16.8 8.2 13.6 7.5 9.2C12 8.8 16.2 12.2 17.2 17.5Z"
        fill="#8cc63e"
        className="origin-bottom-right transition-transform duration-300 group-hover:-rotate-6"
      />
      <path
        d="M17.2 17.5C14.2 14.8 11.4 12.6 9.5 10.8"
        stroke="#eef8df"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M18.4 16.8C17.6 12.6 19.2 8.4 22.8 6.4C24.2 10.4 22.2 14.8 18.4 16.8Z"
        fill="#a3d36b"
        className="origin-bottom transition-transform duration-300 group-hover:scale-105"
      />
      {/* Pestle */}
      <path
        d="M22.5 18.2L28.8 8.6C29.6 7.4 31.3 7.1 32.5 7.9C33.6 8.7 33.8 10.4 32.9 11.6L26.2 19"
        fill="currentColor"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      {/* Mortar Rim */}
      <rect x="8" y="17" width="24" height="3.8" rx="1.9" fill="currentColor" />
      <rect x="9.5" y="17.7" width="21" height="1" rx="0.5" fill="#8cc63e" fillOpacity="0.45" />
      {/* Mortar Bowl */}
      <path
        d="M10.4 20.8H29.6C29 26.8 25.1 30.6 20 30.6C14.9 30.6 11 26.8 10.4 20.8Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      {/* Mortar Base */}
      <path
        d="M14.2 30.2H25.8L26.8 32.8C26.9 33.2 26.6 33.5 26.2 33.5H13.8C13.4 33.5 13.1 33.2 13.2 32.8L14.2 30.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Three veined botanical leaves sprouting from the top-right curve of the pill. */
function TopRightLeafSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 46 30"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-6 group-hover:-translate-y-0.5 ${className}`}
    >
      {/* Left leaf */}
      <path d="M22 27C15.5 25 10 20.5 7.5 14C14 13 20 17.5 22 27Z" fill="#74a82f" />
      <path d="M21 26C16.5 22.5 13 19 10 15.8" stroke="#eaf5db" strokeWidth="0.9" strokeLinecap="round" />
      {/* Center tall leaf */}
      <path d="M24.5 26C21.5 17.5 23.5 8.5 30 3C33 10.5 30.5 19.5 24.5 26Z" fill="#8cc63e" />
      <path d="M25 24.5C25 18 26.8 11.5 29.2 6" stroke="#f6faf0" strokeWidth="0.9" strokeLinecap="round" />
      {/* Right leaf */}
      <path d="M26 27C29 20 35 15.5 42.5 14.5C40.5 21.5 34.5 26 26 27Z" fill="#5c8625" />
      <path d="M27 26.2C31.5 22.5 35.5 19.5 39.8 16.5" stroke="#eaf5db" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

export function BrandButton({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  showArrow = true,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  href?: string;
  children: ReactNode;
  variant?: BrandButtonVariant;
  size?: BrandButtonSize;
  icon?: ReactNode;
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  const reduce = useReducedMotion();
  const v = VARIANT_STYLES[variant];
  const s = SIZE_STYLES[size];
  const isNativeLink = !!href && (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http"));

  const inner = (
    <span className="relative inline-flex items-center">
      {/* Sprouting Leaves on Top-Right Edge */}
      <TopRightLeafSprig className={s.sprig} />

      <span
        className={`relative inline-flex items-center overflow-hidden rounded-full transition-all duration-300 ${s.pill} ${v.pillBg} ${v.rim} ${v.outerGlow} ${className}`}
      >
        {/* Sharp Organic Corner Wave Overlay */}
        <svg
          viewBox="0 0 240 64"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path d="M0 36C28 56 58 60 96 64H0V36Z" fill={v.waveLeftColor} />
          <path d="M150 64C185 52 215 36 240 18V64H150Z" fill={v.waveRightColor} />
        </svg>

        {/* Sheen Sweep on Hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />

        {/* Left Mortar & Pestle (or Contact Icon) */}
        <span
          aria-hidden="true"
          className={`relative z-10 inline-flex shrink-0 items-center justify-center transition-colors duration-300 ${v.iconColor}`}
        >
          {icon ?? <MortarPestleMark className={s.mortar} />}
        </span>

        {/* Thin Vertical Divider */}
        <span
          aria-hidden="true"
          className={`relative z-10 w-px shrink-0 transition-colors duration-300 ${s.divider} ${v.divider}`}
        />

        {/* Label with Vertical Roll Hover Animation */}
        <span className={`relative z-10 block overflow-hidden leading-snug ${s.label} ${v.text} transition-colors duration-300`}>
          <span className="block font-semibold tracking-[0.01em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 block translate-y-full font-semibold tracking-[0.01em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>

        {/* Right Circular Arrow Medallion */}
        {showArrow && (
          <span
            aria-hidden="true"
            className={`relative z-10 flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${s.medallion} ${v.medallion}`}
          >
            <ArrowRight
              className={`${s.arrow} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5`}
            />
          </span>
        )}
      </span>
    </span>
  );

  return (
    <motion.div
      whileHover={reduce || disabled ? undefined : { y: -2 }}
      whileTap={reduce || disabled ? undefined : { scale: 0.98 }}
      className="inline-block"
    >
      {!href ? (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className="group inline-block cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {inner}
        </button>
      ) : isNativeLink ? (
        <a href={href} onClick={onClick} className="group inline-block cursor-pointer">
          {inner}
        </a>
      ) : (
        <Link href={href} onClick={onClick} className="group inline-block cursor-pointer">
          {inner}
        </Link>
      )}
    </motion.div>
  );
}
