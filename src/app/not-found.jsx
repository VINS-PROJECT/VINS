"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";


/* ========================================
   ERROR CONFIGURATION
======================================== */

const ERROR_CODE = "404";

const SITE_NAME = "VINS Portfolio 2027";


/* ========================================
   ERROR CONTENT
======================================== */

function ErrorContent() {
  return (
    <div className="min-w-0 text-center">

      {/* Error code */}

      <p
        aria-hidden="true"
        className="
          not-found-code

          text-[5rem]
          font-semibold
          leading-none
          tracking-[-0.075em]
          tabular-nums

          text-foreground

          sm:text-[6rem]
          md:text-[7rem]
          lg:text-[8rem]
        "
      >
        {ERROR_CODE}
      </p>


      {/* Error title */}

      <h1
        id="not-found-title"
        className="
          mt-5
          wrap-anywhere

          text-[1.5rem]
          font-semibold
          leading-tight
          tracking-tight

          text-foreground

          md:text-[1.75rem]
          lg:text-[2rem]
        "
      >
        <span className="sr-only">
          Error {ERROR_CODE}:{" "}
        </span>

        Page not found
      </h1>


      {/* Error description */}

      <p
        className="
          mx-auto mt-4
          max-w-[45ch]

          text-sm
          leading-[1.8]
          text-muted

          md:text-base
        "
      >
        The page you&apos;re looking for
        doesn&apos;t exist or may have been moved.
      </p>

    </div>
  );
}


/* ========================================
   ERROR NAVIGATION
======================================== */

function ErrorNavigation() {
  const router = useRouter();

  function handleGoBack() {
    try {
      const referrer = document.referrer
        ? new URL(document.referrer)
        : null;

      const sameOrigin =
        referrer?.origin === window.location.origin;

      if (sameOrigin && window.history.length > 1) {
        router.back();
        return;
      }
    } catch {
      // Fall back to the homepage.
    }

    router.replace("/");
  }

  return (
    <div
      className="
        not-found-actions

        mt-6
        flex flex-col

        items-stretch
        justify-center

        gap-3

        sm:flex-row
        sm:items-center

        md:mt-8
      "
    >

      {/* Previous page */}

      <button
        type="button"
        onClick={handleGoBack}
        className="
          btn btn-secondary

          max-w-full
          gap-2
        "
      >
        <ArrowLeft
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />

        Go back
      </button>


      {/* Homepage */}

      <Link
        href="/"
        className="
          btn btn-primary

          max-w-full
          gap-2
        "
      >
        Back to home

        <ArrowUpRight
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />
      </Link>

    </div>
  );
}


/* ========================================
   ERROR FOOTNOTE
======================================== */

function ErrorFootnote() {
  return (
    <p
      className="
        mt-10

        text-center
        text-xs
        leading-relaxed
        text-muted

        md:mt-12
      "
    >
      {SITE_NAME}
    </p>
  );
}


/* ========================================
   NOT FOUND PAGE
======================================== */

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="
        not-found-page

        flex w-full
        min-h-[65svh]

        items-center
        justify-center

        bg-background
        font-sans
        text-foreground

        py-12

        md:py-16
        lg:py-20
      "
    >

      <div className="container-main">

        <div
          className="
            mx-auto
            w-full min-w-0
            max-w-xl

            text-center
          "
        >

          <ErrorContent />

          <ErrorNavigation />

          <ErrorFootnote />

        </div>

      </div>

    </section>
  );
}