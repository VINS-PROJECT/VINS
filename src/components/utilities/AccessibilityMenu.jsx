"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  Accessibility,
  AlignLeft,
  Check,
  Contrast,
  Focus,
  Minus,
  Pause,
  Plus,
  RotateCcw,
  Underline,
  X,
} from "lucide-react";

import {
  TEXT_SIZES,
  useAccessibility,
} from "@/context/AccessibilityContext";

const features = [
  {
    key: "highContrast",
    label: "High contrast",
    icon: Contrast,
  },
  {
    key: "highlightLinks",
    label: "Highlight links",
    icon: Underline,
  },
  {
    key: "reduceMotion",
    label: "Reduce motion",
    icon: Pause,
  },
  {
    key: "textSpacing",
    label: "Text spacing",
    icon: AlignLeft,
  },
  {
    key: "enhancedFocus",
    label: "Enhanced focus",
    icon: Focus,
  },
];


/* Text size controls */

function TextSizeControl() {
  const {
    settings,
    setTextSize,
  } = useAccessibility();

  const index = TEXT_SIZES.indexOf(
    settings.textSize
  );

  const isMinimum = index <= 0;
  const isMaximum = index >= TEXT_SIZES.length - 1;

  function decrease() {
    if (!isMinimum) {
      setTextSize(TEXT_SIZES[index - 1]);
    }
  }

  function increase() {
    if (!isMaximum) {
      setTextSize(TEXT_SIZES[index + 1]);
    }
  }

  const buttonClass = `
    grid size-[44px]
    shrink-0 place-items-center
    rounded-md

    bg-surface-alt
    text-foreground

    motion-safe:transition-colors

    hover:bg-foreground
    hover:text-background

    aria-disabled:cursor-not-allowed
    aria-disabled:opacity-40
    aria-disabled:hover:bg-surface-alt
    aria-disabled:hover:text-foreground
  `;

  return (
    <div
      className="
        flex flex-wrap items-center
        justify-between gap-2
      "
    >
      <span className="text-sm font-medium">
        Text size
      </span>

      <div className="flex items-center gap-2">

        <button
          type="button"
          onClick={decrease}
          aria-disabled={isMinimum}
          aria-label="Decrease text size"
          className={buttonClass}
        >
          <Minus size={18} aria-hidden="true" />
        </button>

        <output
          aria-live="polite"
          aria-label="Current text size"
          className="
            min-w-[52px]
            text-center text-sm
            font-semibold tabular-nums
          "
        >
          {settings.textSize}%
        </output>

        <button
          type="button"
          onClick={increase}
          aria-disabled={isMaximum}
          aria-label="Increase text size"
          className={buttonClass}
        >
          <Plus size={18} aria-hidden="true" />
        </button>

      </div>
    </div>
  );
}


/* Accessibility feature */

function FeatureButton({
  feature,
  active,
  onToggle,
}) {
  const Icon = feature.icon;

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onToggle}
      className={`
        relative

        flex min-h-[104px]
        min-w-0 flex-col
        items-center justify-center
        gap-2

        rounded-md
        p-[12px]

        text-center

        motion-safe:transition-colors
        motion-safe:duration-200

        ${
          active
            ? `
              bg-foreground
              text-background
            `
            : `
              bg-surface-alt
              text-foreground

              hover:bg-foreground
              hover:text-background
            `
        }
      `}
    >
      {active && (
        <Check
          size={13}
          strokeWidth={2}
          aria-hidden="true"
          className="absolute right-2 top-2"
        />
      )}

      <Icon
        size={23}
        strokeWidth={1.75}
        aria-hidden="true"
      />

      <span
        className="
          break-words
          text-[0.8125rem]
          font-medium
          leading-snug
        "
      >
        {feature.label}
      </span>

      <span
        aria-hidden="true"
        className="text-xs opacity-80"
      >
        {active ? "On" : "Off"}
      </span>
    </button>
  );
}


/* Accessibility menu */

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  const panelId = useId();
  const titleId = useId();
  const descriptionId = useId();

  const {
    settings,
    toggleSetting,
    resetSettings,
  } = useAccessibility();


  /* Close menu and restore focus */

  function closeMenu() {
    setOpen(false);
    triggerRef.current?.focus();
  }


  /* Focus and outside click */

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    function handleOutside(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutside
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutside
      );
    };
  }, [open]);


  /* Keyboard interaction */

  function handleKeyDown(event) {
    if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();

      closeMenu();
    }
  }


  return (
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className="pointer-events-auto relative"
    >

      {/* Accessibility panel */}

      <section
        id={panelId}
        hidden={!open}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="
          absolute bottom-full right-0
          mb-[8px]

          w-[min(360px,calc(100vw_-_32px))]
          max-h-[calc(100dvh_-_160px_-_env(safe-area-inset-bottom))]

          overflow-y-auto
          overscroll-contain

          rounded-lg
          border border-border

          bg-surface
          text-foreground
          shadow-popup

          p-[16px]
        "
      >

        {/* Header */}

        <div className="flex items-center gap-2">
          <Accessibility
            size={23}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          <h2
            id={titleId}
            className="
              min-w-0 flex-1
              text-base font-semibold
              tracking-tight
            "
          >
            Accessibility
          </h2>

          <button
            ref={closeRef}
            type="button"
            onClick={closeMenu}
            aria-label="Close accessibility menu"
            className="
              grid size-[44px]
              shrink-0 place-items-center

              rounded-sm
              text-muted

              hover:bg-foreground
              hover:text-background
            "
          >
            <X
              size={19}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>


        {/* Description */}

        <p
          id={descriptionId}
          className="
            mt-1 text-sm
            leading-relaxed
            text-muted
          "
        >
          Customize your browsing experience.
        </p>


        {/* Text size */}

        <div className="mt-[20px]">
          <TextSizeControl />
        </div>


        {/* Accessibility features */}

        <div
          role="group"
          aria-label="Accessibility preferences"
          className="
            mt-[16px]
            grid gap-[8px]
            grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))]
          "
        >
          {features.map((feature) => (
            <FeatureButton
              key={feature.key}
              feature={feature}
              active={settings[feature.key]}
              onToggle={() =>
                toggleSetting(feature.key)
              }
            />
          ))}
        </div>


        {/* Reset preferences */}

        <button
          type="button"
          onClick={resetSettings}
          className="
            mt-[16px]
            flex min-h-[44px]
            w-full items-center
            justify-center gap-2

            rounded-md
            bg-foreground
            px-3 py-3

            text-sm font-medium
            text-background

            motion-safe:transition-opacity
            hover:opacity-85
          "
        >
          <RotateCcw
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          Reset all settings
        </button>

        <p
          className="
            mt-3 text-center
            text-xs leading-relaxed
            text-muted
          "
        >
          Preferences are saved on this device
          when browser storage is available.
        </p>

      </section>


      {/* Floating accessibility trigger */}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-label={
          open
            ? "Close accessibility menu"
            : "Open accessibility menu"
        }
        aria-expanded={open}
        aria-controls={panelId}
        title="Accessibility"
        className="
          grid size-[44px]
          place-items-center

          rounded-md
          border border-foreground

          bg-foreground
          text-background
          shadow-sm

          motion-safe:transition-colors
          motion-safe:duration-200

          hover:bg-background
          hover:text-foreground

          md:size-[48px]
        "
      >
        {open ? (
          <X
            size={22}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        ) : (
          <Accessibility
            size={23}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </button>

    </div>
  );
}