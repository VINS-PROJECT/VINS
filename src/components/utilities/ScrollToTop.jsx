"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import {
  useAccessibility,
} from "@/context/AccessibilityContext";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  const { settings } = useAccessibility();

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);


  function scrollToTop() {
    const systemReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const reduceMotion =
      settings.reduceMotion ||
      systemReduceMotion;

    document
      .getElementById("main-content")
      ?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: reduceMotion
        ? "instant"
        : "smooth",
    });
  }


  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="
        pointer-events-auto

        grid size-[44px]
        place-items-center

        rounded-md
        border border-border-strong

        bg-background
        text-foreground
        shadow-sm

        motion-safe:transition-colors
        motion-safe:duration-200

        hover:border-foreground
        hover:bg-foreground
        hover:text-background

        md:size-[48px]
      "
    >
      <ArrowUp
        size={20}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}