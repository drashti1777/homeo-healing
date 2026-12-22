"use client";

import { useEffect } from "react";
import { usePathname } from "@/lib/compat/navigation";

/**
 * One place for all GSAP scroll animation across every page:
 *   - Explicit attributes: [data-reveal], [data-split], [data-clip], [data-parallax], [data-count]
 *   - Global font & image scroll-reveal enhancement across all pages without mutating React-managed text nodes.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const restore: Array<() => void> = [];
    let ctx: { revert: () => void } | undefined;
    let raf = 0;
    let refreshHandler: (() => void) | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      raf = requestAnimationFrame(() => {
        if (cancelled) return;
      ctx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>("[data-split], [data-blur-words]").forEach((el) => {
          const original = el.innerHTML;
          const words: HTMLElement[] = [];

          const wrapTextNodes = (node: Node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              const text = node.textContent ?? "";
              if (!text.trim()) return;
              const frag = document.createDocumentFragment();
              text.split(/(\s+)/).forEach((token) => {
                if (!token) return;
                if (/^\s+$/.test(token)) {
                  frag.append(document.createTextNode(token));
                } else {
                  const inner = document.createElement("span");
                  inner.className = "blur-word";
                  inner.textContent = token;
                  frag.append(inner);
                  words.push(inner);
                }
              });
              node.parentNode?.replaceChild(frag, node);
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              Array.from(node.childNodes).forEach(wrapTextNodes);
            }
          };

          wrapTextNodes(el);
          el.style.visibility = "visible";

          if (words.length === 0) return;

          gsap.fromTo(
            words,
            { opacity: 0, filter: "blur(8px)", y: 5 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.045,
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              clearProps: "filter,transform",
            },
          );
          restore.push(() => {
            el.innerHTML = original;
          });
        });

        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
          const isMobile = window.innerWidth < 768;
          const shift = isMobile ? 20 : 40;
          const rect = el.getBoundingClientRect();
          const screenMid = window.innerWidth / 2;
          const elMid = rect.left + rect.width / 2;

          let fromX = -shift;
          if (elMid > screenMid + 40) fromX = shift;
          else if (elMid < screenMid - 40) fromX = -shift;
          else fromX = i % 2 === 0 ? -shift : shift;

          gsap.fromTo(
            el,
            { opacity: 0, x: fromX },
            {
              opacity: 1,
              x: 0,
              duration: 0.85,
              ease: "power3.out",
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              clearProps: "transform",
            },
          );
        });

        document.querySelectorAll<HTMLElement>("[data-clip]").forEach((el, i) => {
          const fromLeft = i % 2 === 0;
          const initialClip = fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";
          gsap.fromTo(
            el,
            { clipPath: initialClip },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "power4.inOut",
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
              onComplete: () => {
                el.style.clipPath = "none";
              },
            },
          );
        });

        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax ?? 0.1) * 100;
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          if (!Number.isFinite(end)) return;
          const state = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(state, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(state.v).toLocaleString("en")}${suffix}`;
            },
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        // Global subtle typography reveal for headings & paragraphs on any page not already animated by Framer Motion / data-* attributes
        document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main section p").forEach((el) => {
          if (
            el.hasAttribute("data-split") ||
            el.hasAttribute("data-blur-words") ||
            el.hasAttribute("data-reveal") ||
            el.closest("[data-reveal], [data-split], [data-blur-words], [style*='opacity'], [style*='transform'], nav, button, [role='region'], [role='dialog']")
          ) {
            return;
          }
          const cs = window.getComputedStyle(el);
          if (Number(cs.opacity) < 0.95 || cs.transform !== "none") return;

          gsap.fromTo(
            el,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 94%", once: true },
              clearProps: "transform,opacity",
            },
          );
        });

        // Global subtle zoom-settle reveal for content images across all pages (preserving marquee tracks, QR codes, and Motion wrappers)
        document.querySelectorAll<HTMLImageElement>("main img").forEach((img) => {
          if (
            img.closest(".hero-ticker-track, [style*='opacity'], [style*='transform'], button, nav, [role='dialog'], [role='region']") ||
            img.hasAttribute("data-clip") ||
            img.src.includes("/pay/")
          ) {
            return;
          }
          const cs = window.getComputedStyle(img);
          if (Number(cs.opacity) < 0.95) return;

          gsap.fromTo(
            img,
            { opacity: 0, scale: 1.06 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: img, start: "top 95%", once: true },
              onStart: () => {
                img.dataset.animating = "1";
              },
              onComplete: () => {
                delete img.dataset.animating;
              },
              clearProps: "transform,opacity",
            },
          );
        });
      });

      ScrollTrigger.refresh();
      });

      refreshHandler = () => ScrollTrigger.refresh();
      window.addEventListener("load", refreshHandler);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (refreshHandler) window.removeEventListener("load", refreshHandler);
      ctx?.revert();
      restore.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
