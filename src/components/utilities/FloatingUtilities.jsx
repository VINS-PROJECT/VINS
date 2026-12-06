"use client";

import AccessibilityMenu from "./AccessibilityMenu";
import ScrollToTop from "./ScrollToTop";

export default function FloatingUtilities() {
  return (
    <div
      role="group"
      aria-label="Website utilities"
      className="
        pointer-events-none

        fixed
        bottom-[calc(16px+env(safe-area-inset-bottom))]
        right-[calc(16px+env(safe-area-inset-right))]

        z-[var(--z-floating-utilities)]

        flex flex-col
        items-end gap-[8px]

        md:bottom-[calc(24px+env(safe-area-inset-bottom))]
        md:right-[calc(24px+env(safe-area-inset-right))]
      "
    >
      <AccessibilityMenu />

      <ScrollToTop />
    </div>
  );
}