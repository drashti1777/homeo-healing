import Link from "@/lib/compat/link";
import Image from "@/lib/compat/image";
import { ArrowRight, ChevronRight, Info, Siren } from "lucide-react";
import { DISCLAIMER_SHORT, EMERGENCY_NOTE } from "@/content/site";

export function SectionHeading({
  eyebrow, title, intro, align = "left", as: Tag = "h2",
}: { eyebrow?: string; title: string; intro?: string; align?: "left" | "center"; as?: "h1" | "h2" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow mb-5" data-reveal>{eyebrow}</p>}
      <Tag data-split className="text-3xl sm:text-4xl lg:text-5xl font-medium font-serif text-forest-950">{title}</Tag>
      {intro && <p className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed" data-reveal data-delay="0.1">{intro}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow, title, intro, crumbs, bannerImage = "/gallery/subpage-banner-homeo.webp",
}: { eyebrow?: string; title: string; intro?: string; crumbs?: { label: string; href?: string }[]; bannerImage?: string }) {
  return (
    <section className="relative overflow-hidden bg-beige-100 pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-44">
      {/* Top banner background */}
      <div className="absolute inset-0 pointer-events-none -z-0">
        <Image
          src={bannerImage}
          alt=""
          fill
          priority
          className="object-cover object-right md:object-center opacity-90"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-beige-100/95 via-beige-100/75 to-transparent md:from-beige-100/85 md:via-transparent" />
      </div>
      <div className="wrap relative z-10">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6 text-xs sm:text-sm text-[#29236E]">
            <ol className="flex flex-wrap items-center gap-1.5 font-semibold">
              <li><Link href="/" className="link-line text-[#29236E]">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5 text-[#29236E]" aria-hidden="true" />
                  {c.href ? <Link href={c.href} className="link-line text-[#29236E]">{c.label}</Link> : <span aria-current="page" className="text-[#29236E]">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-3 sm:mb-4 text-xs font-bold uppercase tracking-wider">{eyebrow}</p>}
        <h1 data-split className="max-w-3xl text-3xl sm:text-4xl md:text-5xl font-semibold font-serif text-forest-950 leading-tight tracking-tight">{title}</h1>
        {intro && <p className="mt-4 sm:mt-5 max-w-2xl text-base text-[#1F2922] leading-relaxed font-medium" data-reveal data-delay="0.15">{intro}</p>}
      </div>
    </section>
  );
}

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <aside className={`flex gap-3 rounded-2xl border border-beige-300 bg-beige-100 p-5 text-sm text-ink-soft ${className}`} aria-label="Medical disclaimer">
      <Info className="mt-0.5 size-5 shrink-0 text-forest-600" aria-hidden="true" />
      <p>
        {DISCLAIMER_SHORT}{" "}
        <Link href="/medical-disclaimer" className="font-medium text-forest-700 underline underline-offset-4">Read the full disclaimer</Link>.
      </p>
    </aside>
  );
}

export function EmergencyNotice({ className = "" }: { className?: string }) {
  return (
    <aside role="note" className={`flex gap-3 rounded-2xl border border-[#d9a99f] bg-[#fbeeea] p-5 text-sm text-[#6b2a1e] ${className}`}>
      <Siren className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p><strong className="font-semibold">In an emergency:</strong> {EMERGENCY_NOTE}</p>
    </aside>
  );
}

export function CtaLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-forest-700">
      <span className="link-line">{children}</span>
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: { href: string; label: string } }) {
  return (
    <div className="rounded-3xl border border-dashed border-sage-300 bg-sage-50 px-6 py-14 text-center">
      <h2 className="text-2xl font-normal">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">{text}</p>
      {action && <Link href={action.href} className="btn btn-ghost mt-6">{action.label}</Link>}
    </div>
  );
}

export function MediaImage({
  src, alt, className = "", sizes = "(min-width: 1024px) 40vw, 100vw", priority = false, parallax = false,
}: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; parallax?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-sage-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        data-parallax={parallax ? "0.06" : undefined}
        className={`object-cover ${parallax ? "scale-[1.18]" : ""}`}
      />
    </div>
  );
}

/** Decorative organic shape for placeholders where no photo has been uploaded yet. */
export function BotanicalPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative grid place-items-center overflow-hidden bg-sage-100 ${className}`}>
      <svg viewBox="0 0 200 200" className="w-1/2 text-sage-400" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M100 185V70" />
        <path d="M100 150c-34 0-50-22-52-52 30 0 50 18 52 52Z" />
        <path d="M100 120c34 0 50-22 52-52-30 0-50 18-52 52Z" />
        <path d="M100 85c-22-8-30-28-26-52 20 6 30 26 26 52Z" />
      </svg>
    </div>
  );
}
