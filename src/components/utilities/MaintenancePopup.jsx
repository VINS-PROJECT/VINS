"use client";

import { useEffect, useRef } from "react";
import { Wrench, X } from "lucide-react";


/* ========================================
   MAINTENANCE CONFIGURATION
======================================== */

const MAINTENANCE_ENABLED = true;

const STORAGE_KEY = "vins-maintenance-v1";

const VERSION = "1.0.0";


/* ========================================
   MAINTENANCE POPUP
======================================== */

export default function MaintenancePopup() {
  const dialogRef = useRef(null);


  /* ========================================
     DISPLAY POPUP
  ======================================== */

  useEffect(() => {
    if (!MAINTENANCE_ENABLED) return;

    let dismissed = false;

    try {
      dismissed =
        sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      dismissed = false;
    }

    if (
      !dismissed &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, []);


  /* ========================================
     POPUP CONTROLS
  ======================================== */

  function closePopup() {
    dialogRef.current?.close();
  }

  function handleClose() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Storage may be unavailable.
    }
  }

  if (!MAINTENANCE_ENABLED) {
    return null;
  }


  /* ========================================
     POPUP LAYOUT
  ======================================== */

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}

      aria-labelledby="maintenance-title"
      aria-describedby="maintenance-description"

      className="
        maintenance-popup

        fixed inset-0
        m-auto

        w-[calc(100%-32px)]
        max-w-[440px]

        max-h-[calc(100dvh-32px)]
        overflow-y-auto

        rounded-xl
        border-0

        bg-background
        text-foreground

        p-5 sm:p-6
        shadow-popup
      "
    >

      {/* ========================================
          HEADER
      ======================================== */}

      <div
        className="
          mb-5
          flex items-center
          justify-between
          gap-4
        "
      >

        {/* Maintenance icon */}

        <div
          className="
            grid size-12
            shrink-0 place-items-center

            rounded-lg

            bg-brand-soft
            text-brand-ink
          "
        >
          <Wrench
            size={23}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>


        {/* Close button */}

        <button
          type="button"
          onClick={closePopup}
          aria-label="Close maintenance notice"

          className="
            grid size-11
            shrink-0 place-items-center

            rounded-md
            text-muted

            hover:bg-foreground
            hover:text-background

            motion-safe:transition-colors
            motion-safe:duration-200
          "
        >
          <X
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

      </div>


      {/* ========================================
          CONTENT
      ======================================== */}

      <h2
        id="maintenance-title"

        className="
          text-[1.375rem]
          font-semibold
          leading-snug
          tracking-tight

          sm:text-2xl
        "
      >
        Website Under Maintenance
      </h2>


      <div
        id="maintenance-description"

        className="
          mt-3
          space-y-3

          text-sm
          leading-relaxed
          text-muted
        "
      >
        <p>
          VINS Portfolio is currently undergoing
          maintenance and improvements across
          several parts of the website.
        </p>

        <p>
          Some pages, features, or content may
          be temporarily unavailable or may
          not function as expected.
        </p>

        <p>
          Thank you for your patience and
          understanding.
        </p>
      </div>


      {/* ========================================
          ACTION BUTTON
      ======================================== */}

      <button
        type="button"
        onClick={closePopup}
        autoFocus

        className="
          btn btn-primary

          mt-6
          min-h-11
          w-full

          justify-center
          text-center
        "
      >
        Continue to Website
      </button>


      {/* ========================================
          VERSION INFORMATION
      ======================================== */}

      <p
        className="
          mt-4

          text-center
          text-xs
          leading-relaxed
          text-muted
        "
      >
        VINS Portfolio 2027 · Version {VERSION}
      </p>

    </dialog>
  );
}