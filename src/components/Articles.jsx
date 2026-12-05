
"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { ArrowUpRight } from "lucide-react";

import { articles as allArticles } from "@/data/articles";

const slides = allArticles.slice(0, 5);

export default function ArticleSection() {
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const total = slides.length;
  const current = slides[active];

  /* ========================================
     AUTOPLAY
  ======================================== */

  useEffect(() => {
    if (
      total <= 1 ||
      reduceMotion ||
      hovered ||
      focused
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [total, reduceMotion, hovered, focused]);

  if (!current) return null;

  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="section-space bg-white"
    >
      <div className="container-main">

        {/* ========================================
            HEADER
        ======================================== */}

        <div
          className="
            mb-12

            flex flex-col
            gap-6

            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <h2
            id="articles-title"
            className="heading-xl"
          >
            Latest

            <span
              className="
                block
                text-[var(--color-brand-ink)]
              "
            >
              Articles.
            </span>
          </h2>

          <p
            className="
              w-fit
              rounded-full

              border
              border-[var(--color-border)]

              px-4 py-2

              text-xs font-medium
              text-muted
            "
          >
            Updated {current.date}
          </p>
        </div>

        {/* ========================================
            ARTICLE GRID
        ======================================== */}

        <div
          role="region"
          aria-label="Latest articles"
          aria-roledescription="carousel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setFocused(false);
            }
          }}
          className="
            grid gap-5

            md:grid-cols-2
            lg:gap-6
          "
        >

          {/* ========================================
              CONTENT CARD
          ======================================== */}

          <div
            className="
              flex min-h-[420px]
              flex-col justify-between

              rounded-[var(--radius-lg)]

              border
              border-[var(--color-border)]

              bg-white

              p-7
              lg:min-h-[480px]
              lg:p-10

              transition-colors
              hover:border-[var(--color-brand)]
            "
          >
            <motion.div
              key={current.slug}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: "easeOut",
              }}
            >

              {/* ARTICLE DATE */}

              <span
                className="
                  text-xs
                  font-medium
                  text-muted
                "
              >
                {current.date}
              </span>

              {/* ARTICLE TITLE */}

              <Link
                href={`/article/${current.slug}`}
                className="group block"
              >
                <h3
                  className="
                    mt-8

                    text-3xl
                    font-semibold

                    leading-[1.2]
                    tracking-[-0.045em]

                    text-[var(--color-foreground)]

                    transition-colors
                    group-hover:text-[var(--color-brand-ink)]

                    lg:text-4xl
                  "
                >
                  {current.title}
                </h3>

                {/* ARTICLE DESCRIPTION */}

                {current.description && (
                  <p
                    className="
                      mt-5

                      max-w-lg

                      text-sm
                      leading-7

                      text-muted

                      line-clamp-4

                      lg:text-base
                      lg:leading-8
                    "
                  >
                    {current.description}
                  </p>
                )}
              </Link>
            </motion.div>

            {/* ========================================
                CARD FOOTER
            ======================================== */}

            <div
              className="
                mt-10

                flex items-center
                justify-between

                gap-6
              "
            >

              {/* PAGINATION */}

              <div
                role="group"
                aria-label="Select article"
                className="flex items-center gap-1"
              >
                {slides.map((article, index) => (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show article ${index + 1}`}
                    aria-pressed={index === active}
                    className="
                      flex h-9 min-w-6

                      items-center
                      justify-center

                      rounded-md
                    "
                  >
                    <span
                      aria-hidden="true"
                      className={`
                        h-1.5
                        rounded-full

                        motion-safe:transition-all
                        duration-300

                        ${
                          index === active
                            ? `
                              w-8
                              bg-[var(--color-brand)]
                            `
                            : `
                              w-2
                              bg-[var(--color-border)]
                            `
                        }
                      `}
                    />
                  </button>
                ))}
              </div>

              {/* READ ARTICLE BUTTON */}

              <Link
                href={`/article/${current.slug}`}
                aria-label={`Read ${current.title}`}
                className="
                  group

                  flex size-12
                  shrink-0

                  items-center
                  justify-center

                  rounded-full

                  bg-[var(--color-brand)]
                  text-[var(--color-on-brand)]

                  transition-colors

                  hover:bg-[var(--color-brand-hover)]
                "
              >
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    motion-safe:transition-transform

                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </div>
          </div>

          {/* ========================================
              ARTICLE IMAGE
          ======================================== */}

          <Link
            href={`/article/${current.slug}`}
            aria-label={`Read ${current.title}`}
            className="
              group relative
              block

              min-h-[300px]

              overflow-hidden

              rounded-[var(--radius-lg)]

              border
              border-[var(--color-border)]

              bg-[var(--color-surface-alt)]

              md:min-h-full
            "
          >
            <motion.div
              key={current.slug}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0.5 }
              }
              animate={{ opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
              }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="
                  (min-width: 1280px) 560px,
                  (min-width: 768px) 50vw,
                  100vw
                "
                className="
                  object-cover

                  motion-safe:transition-transform
                  motion-safe:duration-700

                  motion-safe:group-hover:scale-[1.03]
                "
              />
            </motion.div>
          </Link>

        </div>
      </div>
    </section>
  );
}
