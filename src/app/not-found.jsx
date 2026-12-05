
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function NotFound() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="
        relative
        flex min-h-[85svh]
        items-center justify-center
        bg-white
        px-6 py-20
      "
    >
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 16 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease: "easeOut",
        }}
        className="w-full max-w-xl text-center"
      >

        {/* BRAND */}
        <Link
          href="/"
          className="
            inline-block
            mb-12
            text-xl font-bold
            tracking-[0.2em]
            text-[var(--color-foreground)]
          "
        >
          AUREN
          <span className="text-[var(--color-brand)]">
            .
          </span>
        </Link>

        {/* ERROR LABEL */}
        <p className="eyebrow mb-4">
          Error — Page Not Found
        </p>

        {/* ERROR CODE */}
        <h1
          className="
            text-[clamp(7rem,18vw,12rem)]
            font-semibold
            leading-none
            tracking-[-0.09em]
            text-[var(--color-brand)]
          "
        >
          404
        </h1>

        {/* TITLE */}
        <h2
          className="
            mt-6
            text-3xl md:text-4xl
            font-semibold
            tracking-[-0.04em]
            text-[var(--color-foreground)]
          "
        >
          Lost in the details.
        </h2>

        {/* DESCRIPTION */}
        <p
          className="
            mx-auto mt-4
            max-w-sm
            text-sm md:text-base
            leading-relaxed
            text-muted
          "
        >
          The page you&apos;re looking for doesn&apos;t
          exist or may have been moved.
        </p>

        {/* ACTIONS */}
        <div
          className="
            mt-8
            flex flex-col
            items-stretch justify-center
            gap-3
            sm:flex-row
          "
        >
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                router.back();
              } else {
                router.push("/");
              }
            }}
            className="btn btn-secondary"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Go back
          </button>

          <Link
            href="/"
            className="btn btn-primary"
          >
            Back to home
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* FOOTNOTE */}
        <div className="mt-16">
          <div
            className="
              mx-auto mb-5
              h-px w-12
              bg-[var(--color-border)]
            "
          />

          <p
            className="
              text-xs
              tracking-wide
              text-muted
            "
          >
            AUREN — Personal Portfolio
          </p>
        </div>

      </motion.div>
    </section>
  );
}
