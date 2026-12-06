"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`
        fixed
        bottom-[calc(1rem+env(safe-area-inset-bottom))]
        right-4
        z-40

        grid size-11
        place-items-center

        rounded-md
        border border-border-strong

        bg-background
        text-foreground
        shadow-sm

        motion-safe:transition-all
        motion-safe:duration-200

        hover:border-foreground
        hover:bg-foreground
        hover:text-background

        md:bottom-6
        md:right-6
        md:size-12

        ${
          visible
            ? "visible translate-y-0 opacity-100"
            : `
              invisible
              pointer-events-none
              motion-safe:translate-y-3
              opacity-0
            `
        }
      `}
    >
      <ArrowUp
        size={20}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}