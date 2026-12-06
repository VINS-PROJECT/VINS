"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
} from "lucide-react";

import { articles as allArticles } from "@/data/articles";

const slides = allArticles.slice(0, 5);


/* ========================================
   ARTICLE IMAGE
======================================== */

function ArticleImage({ article }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="
        relative
        aspect-[16/10]
        w-full overflow-hidden

        rounded-md
        bg-surface-alt

        md:aspect-[4/3]
      "
    >
      {article.image && !failed ? (
        <Image
          src={article.image}
          alt={article.imageAlt || ""}
          fill
          unoptimized
          onError={() => setFailed(true)}
          sizes="
            (max-width: 767px) 100vw,
            (max-width: 1279px) 50vw,
            600px
          "
          className="object-cover"
        />
      ) : (
        <div
          className="
            absolute inset-0

            flex flex-col
            items-center justify-center
            gap-2 p-4

            text-center text-muted
          "
        >
          <ImageOff
            size={24}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span className="text-xs">
            Image unavailable
          </span>
        </div>
      )}
    </div>
  );
}


/* ========================================
   ARTICLE CONTENT
======================================== */

function ArticleContent({ article }) {
  return (
    <div
      className="
        flex min-w-0
        flex-col justify-center

        py-2
        md:py-4
        lg:pr-6
      "
    >
      {/* Article date */}

      {article.date && (
        <p className="text-[13px] text-muted">
          {article.date}
        </p>
      )}


      {/* Article title */}

      <h3
        className="
          mt-3

          text-xl
          font-semibold
          leading-snug
          tracking-tight

          text-foreground

          lg:text-2xl
        "
      >
        <Link
          href={`/article/${article.slug}`}
          className="
            transition-colors
            hover:underline
            underline-offset-4
          "
        >
          {article.title}
        </Link>
      </h3>


      {/* Article description */}

      {article.description && (
        <p
          className="
            mt-3
            max-w-[58ch]

            text-[15px]
            leading-[1.75]
            text-muted

            line-clamp-4
          "
        >
          {article.description}
        </p>
      )}


      {/* Read article */}

      <div className="mt-5">
        <Link
          href={`/article/${article.slug}`}
          aria-label={`Read ${article.title}`}
          className="btn btn-secondary"
        >
          Read article

          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}


/* ========================================
   CAROUSEL CONTROLS
======================================== */

function CarouselControls({
  active,
  total,
  onSelect,
  onPrevious,
  onNext,
}) {
  return (
    <div
      className="
        mt-4

        flex flex-wrap
        items-center justify-between
        gap-2

        md:mt-5
      "
    >
      {/* Pagination */}

      <div
        role="group"
        aria-label="Select article"
        className="flex items-center"
      >
        {slides.map((article, index) => (
          <button
            key={article.slug}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Show article ${index + 1}: ${article.title}`}
            aria-pressed={index === active}
            className="
              flex size-11
              items-center justify-center

              rounded-sm
            "
          >
            <span
              aria-hidden="true"
              className={`
                h-1.5 rounded-full

                motion-safe:transition-all
                duration-200

                ${
                  index === active
                    ? "w-6 bg-foreground"
                    : `
                      w-1.5 bg-border-strong
                      hover:bg-foreground
                    `
                }
              `}
            />
          </button>
        ))}
      </div>


      {/* Counter and navigation */}

      <div className="flex items-center gap-2">

        <span
          aria-hidden="true"
          className="
            mr-2 whitespace-nowrap
            text-xs tabular-nums
            text-muted
          "
        >
          {String(active + 1).padStart(2, "0")}

          {" / "}

          {String(total).padStart(2, "0")}
        </span>


        {/* Previous article */}

        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous article"
          className="btn btn-secondary btn-icon"
        >
          <ChevronLeft
            size={19}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>


        {/* Next article */}

        <button
          type="button"
          onClick={onNext}
          aria-label="Next article"
          className="btn btn-secondary btn-icon"
        >
          <ChevronRight
            size={19}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

      </div>
    </div>
  );
}


/* ========================================
   ARTICLE SECTION
======================================== */

export default function ArticleSection() {
  const [active, setActive] = useState(0);

  const total = slides.length;
  const current = slides[active];

  if (!current) {
    return null;
  }


  function previousArticle() {
    setActive((previous) =>
      (previous - 1 + total) % total
    );
  }


  function nextArticle() {
    setActive((previous) =>
      (previous + 1) % total
    );
  }


  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="
        w-full bg-background
        text-foreground

        py-8
        md:py-10
        lg:py-12
      "
    >
      <div className="container-main">

        {/* Section heading */}

        <div
          className="
            mb-5
            flex items-center
            justify-between gap-3

            md:mb-6
          "
        >
          <h2
            id="articles-title"
            className="heading-lg"
          >
            Latest Articles
          </h2>

          <Link
            href="/article"
            aria-label="View all articles"
            className="
              btn btn-text
              shrink-0
              whitespace-nowrap

              gap-1.5
              text-sm font-medium
            "
          >
            View all

            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>


        {/* Featured article carousel */}

        <div
          role="region"
          aria-label="Featured articles"
          aria-roledescription="carousel"
        >

          {/* Screen reader announcement */}

          <p
            className="sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            Article {active + 1} of {total}:{" "}
            {current.title}
          </p>


          {/* Article layout */}

          <div
            className="
              grid items-center
              gap-4

              md:grid-cols-2
              md:gap-6

              lg:gap-10
            "
          >

            {/* Image: top on mobile, right on desktop */}

            <div className="order-1 min-w-0 md:order-2">
              <ArticleImage
                key={`${current.slug}-${current.image}`}
                article={current}
              />
            </div>


            {/* Content: bottom on mobile, left on desktop */}

            <div className="order-2 min-w-0 md:order-1">
              <ArticleContent article={current} />
            </div>

          </div>


          {/* Carousel navigation */}

          {total > 1 && (
            <CarouselControls
              active={active}
              total={total}
              onSelect={setActive}
              onPrevious={previousArticle}
              onNext={nextArticle}
            />
          )}

        </div>
      </div>
    </section>
  );
}