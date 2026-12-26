"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { ChapterDefinition } from "@/types/gvs";

interface MobileBottomDockProps {
  activeChapter: ChapterDefinition;
  totalChapters: number;
}

/**
 * Thumb-zone floating Obsidian editorial bar on phones/tablets (`< lg`).
 * Appears smoothly after scrolling past the Hero and hides automatically the
 * instant Chapter 07 (`#contact`) or `<footer>` approaches the viewport —
 * guaranteeing zero overlap with InquiryForm fields or Footer legal links.
 */
export function MobileBottomDock({
  activeChapter,
  totalChapters,
}: MobileBottomDockProps) {
  const { lenis, scrollTo } = useSmoothScroll();
  const { ui } = useLanguage();
  const [visible, setVisible] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const evaluate = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const pastHero = y > vh * 0.72;

      const contactEl = document.getElementById("contact");
      const footerEl = document.querySelector("footer");
      const contactApproaching = contactEl
        ? contactEl.getBoundingClientRect().top < vh * 0.88
        : false;
      const footerApproaching = footerEl
        ? footerEl.getBoundingClientRect().top < vh * 1.05
        : false;

      const inContactChapter = activeChapter.id === "contact";

      setVisible(
        pastHero &&
          !inContactChapter &&
          !contactApproaching &&
          !footerApproaching
      );
    };

    evaluate();
    window.addEventListener("scroll", evaluate, { passive: true });
    window.addEventListener("resize", evaluate, { passive: true });
    const unsubLenis = lenis?.on("scroll", evaluate);

    return () => {
      window.removeEventListener("scroll", evaluate);
      window.removeEventListener("resize", evaluate);
      unsubLenis?.();
    };
  }, [lenis, activeChapter.id]);

  const handleInquiryTap = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollTo("#contact", { offset: -64 });
    if (window.location.hash !== "#contact") {
      window.history.pushState(null, "", "#contact");
    }
  };

  const paddedTotal = String(totalChapters).padStart(2, "0");

  return (
    <aside
      aria-label="Mobile quick inquiry bar"
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 transition-all duration-300 lg:hidden ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden border border-canvas/20 bg-forest/95 px-3.5 py-2 text-canvas shadow-[0_14px_34px_rgba(13,14,16,0.28)] backdrop-blur-md">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-canvas/15"
        >
          <motion.span
            className="block h-full w-full origin-left bg-[#D4D6D2]"
            style={{ scaleX }}
          />
        </span>

        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em]">
            <span className="shrink-0 font-semibold tabular-nums text-[#D4D6D2]">
              {activeChapter.number}/{paddedTotal}
            </span>
            <span className="opacity-40" aria-hidden="true">
              —
            </span>
            <span className="truncate font-medium text-canvas">
              {activeChapter.navLabel}
            </span>
          </div>

          <a
            href="#contact"
            onClick={handleInquiryTap}
            tabIndex={visible ? 0 : -1}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 bg-canvas px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:bg-mint"
          >
            <span>{ui.navCta}</span>
            <ArrowRight
              className="h-3 w-3 rtl:rotate-180"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </aside>
  );
}
