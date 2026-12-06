"use client";

import { use, useId, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  BookOpen,
  UserRound,
  ImageOff,
} from "lucide-react";

import { articles as allArticles } from "@/data/articles";

/* ========================================
   CONFIGURATION
======================================== */

const WORDS_PER_MINUTE = 200;
const RELATED_ARTICLES_LIMIT = 3;


/* ========================================
   READING TIME
======================================== */

function getReadingTime(content) {
  const words = String(content ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return Math.max(
    1,
    Math.ceil(words.length / WORDS_PER_MINUTE)
  );
}


/* ========================================
   BACK NAVIGATION
======================================== */

function BackNavigation() {
  return (
    <Link
      href="/article"
      className="
        mb-5
        inline-flex min-h-[44px]
        items-center gap-2

        text-sm
        font-medium
        text-muted

        underline-offset-4

        hover:text-foreground
        hover:underline

        md:mb-7
      "
    >
      <ArrowLeft
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />

      Back to articles
    </Link>
  );
}


/* ========================================
   ARTICLE IMAGE
======================================== */

function ArticleImage({
  article,
  cover = false,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`
        relative w-full
        overflow-hidden

        rounded-lg
        bg-surface-alt
        text-muted

        ${
          cover
            ? "aspect-video"
            : "aspect-[16/10]"
        }
      `}
    >
      {article.image && !failed ? (
        <Image
          src={article.image}
          alt={article.imageAlt || ""}
          fill
          unoptimized
          draggable={false}
          loading={cover ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          sizes={
            cover
              ? "(min-width: 1280px) 1216px, 100vw"
              : `
                (min-width: 1280px) 400px,
                (min-width: 1024px) 33vw,
                (min-width: 768px) 50vw,
                100vw
              `
          }
          className={`
            object-cover

            ${
              !cover
                ? `
                  motion-safe:transition-transform
                  motion-safe:duration-300
                  motion-safe:group-hover:scale-[1.025]
                `
                : ""
            }
          `}
        />
      ) : (
        <div
          className="
            absolute inset-0

            flex flex-col
            items-center justify-center
            gap-2

            p-4
            text-center
          "
        >
          <ImageOff
            size={28}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span className="text-xs">
            Preview unavailable
          </span>
        </div>
      )}
    </div>
  );
}


/* ========================================
   ARTICLE METADATA
======================================== */

function ArticleMetadata({
  article,
  readingTime,
}) {
  const metadata = [
    {
      icon: UserRound,
      value: article.author || "Kevin Simorangkir",
    },
    {
      icon: CalendarDays,
      value: article.date,
    },
    {
      icon: Clock,
      value: `${readingTime} min read`,
    },
  ].filter((item) => item.value);

  return (
    <ul
      aria-label="Article information"
      className="
        mt-5

        flex flex-wrap
        items-center

        gap-x-5 gap-y-3

        text-sm
        leading-relaxed
        text-muted

        md:mt-6
      "
    >
      {metadata.map(({ icon: Icon, value }, index) => (
        <li
          key={index}
          className="
            inline-flex
            max-w-full
            items-center gap-2
          "
        >
          <Icon
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          <span className="wrap-anywhere">
            {value}
          </span>
        </li>
      ))}
    </ul>
  );
}


/* ========================================
   ARTICLE HEADER
======================================== */

function ArticleHeader({
  article,
  readingTime,
}) {
  return (
    <header>

      {/* Category */}

      {article.category && (
        <p
          className="
            mb-3
            text-sm
            font-medium
            text-muted
          "
        >
          {article.category}
        </p>
      )}


      {/* Article title */}

      <h1
        id="article-title"
        className="
          wrap-anywhere

          text-[1.75rem]
          font-semibold
          leading-tight
          tracking-tight

          text-foreground

          md:text-[2rem]
          lg:text-[2.5rem]
        "
      >
        {article.title}
      </h1>


      {/* Article description */}

      {article.desc && (
        <p
          className="
            mt-4
            max-w-[80ch]

            text-base
            leading-[1.8]
            text-muted
          "
        >
          {article.desc}
        </p>
      )}


      {/* Article information */}

      <ArticleMetadata
        article={article}
        readingTime={readingTime}
      />

    </header>
  );
}


/* ========================================
   ARTICLE COVER
======================================== */

function ArticleCover({ article }) {
  return (
    <div
      className="
        mt-7

        md:mt-9
        lg:mt-10
      "
    >
      <ArticleImage
        key={article.image}
        article={article}
        cover
      />
    </div>
  );
}


/* ========================================
   ARTICLE CONTENT
======================================== */

function ArticleContent({ content }) {
  const paragraphs = String(content ?? "")
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean);

  return (
    <div
      className="
        article-reading-content

        mx-auto
        mt-8

        w-full min-w-0
        max-w-[75ch]

        text-left
        text-base
        leading-[1.9]
        text-foreground

        md:mt-10
        md:text-[1.0625rem]

        lg:mt-12
      "
    >
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className="
            mb-5

            whitespace-pre-line
            wrap-anywhere

            last:mb-0

            md:mb-6
          "
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}


/* ========================================
   RELATED ARTICLE METADATA
======================================== */

function RelatedArticleMetadata({ article }) {
  return (
    <div
      className="
        flex flex-wrap
        items-center

        gap-x-2 gap-y-1

        text-xs
        leading-relaxed
        text-muted
      "
    >
      {article.category && (
        <span>
          {article.category}
        </span>
      )}

      {article.category && article.date && (
        <span aria-hidden="true">
          ·
        </span>
      )}

      {article.date && (
        <span className="tabular-nums">
          {article.date}
        </span>
      )}
    </div>
  );
}


/* ========================================
   RELATED ARTICLE CARD
======================================== */

function RelatedArticleCard({ article }) {
  const titleId = useId();

  return (
    <article className="min-w-0">
      <Link
        href={`/article/${article.slug}`}
        aria-labelledby={titleId}
        className="
          group block
          h-full min-w-0

          rounded-lg

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-foreground
        "
      >

        {/* Article thumbnail */}

        <ArticleImage
          key={article.image}
          article={article}
        />


        {/* Article information */}

        <div className="pt-3 md:pt-4">

          <RelatedArticleMetadata
            article={article}
          />


          {/* Article title */}

          <div
            className="
              mt-2
              flex items-start
              justify-between gap-3
            "
          >
            <h3
              id={titleId}
              className="
                min-w-0 flex-1
                wrap-anywhere

                text-lg
                font-semibold
                leading-snug
                tracking-tight

                text-foreground

                underline-offset-4
                group-hover:underline

                lg:text-xl
              "
            >
              {article.title}
            </h3>

            <span
              aria-hidden="true"
              className="
                grid size-[40px]
                shrink-0
                place-items-center

                rounded-sm
                bg-surface-alt
                text-foreground

                motion-safe:transition-colors
                motion-safe:duration-200

                group-hover:bg-foreground
                group-hover:text-background
              "
            >
              <ArrowUpRight
                size={19}
                strokeWidth={1.75}
              />
            </span>
          </div>


          {/* Article description */}

          {article.desc && (
            <p
              className="
                article-description

                mt-2
                line-clamp-3

                text-sm
                leading-relaxed
                text-muted
              "
            >
              {article.desc}
            </p>
          )}

        </div>

      </Link>
    </article>
  );
}


/* ========================================
   RELATED ARTICLES
======================================== */

function RelatedArticles({ articles }) {
  if (!articles.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-articles-title"
      className="
        mt-12

        md:mt-14
        lg:mt-16
      "
    >

      {/* Section heading */}

      <div
        className="
          mb-5

          flex flex-wrap
          items-center
          justify-between gap-3

          md:mb-6
        "
      >
        <h2
          id="related-articles-title"
          className="heading-lg"
        >
          Related Articles
        </h2>

        <Link
          href="/article"
          aria-label="View all articles"
          className="
            inline-flex min-h-[44px]
            items-center gap-2

            text-sm
            font-medium
            text-foreground

            underline-offset-4
            hover:underline
          "
        >
          View all

          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />
        </Link>
      </div>


      {/* Related article gallery */}

      <div
        className="
          articles-grid

          grid grid-cols-1

          gap-x-6 gap-y-8

          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {articles.map((article) => (
          <RelatedArticleCard
            key={article.slug}
            article={article}
          />
        ))}
      </div>

    </section>
  );
}


/* ========================================
   ARTICLE NOT FOUND
======================================== */

function ArticleNotFound() {
  return (
    <section
      aria-labelledby="article-not-found-title"
      className="
        flex min-h-[65svh]
        w-full

        items-center justify-center

        bg-background
        font-sans
        text-foreground

        py-12
      "
    >
      <div className="container-main">

        <div className="mx-auto max-w-md text-center">

          <div
            className="
              mx-auto
              grid size-[64px]
              place-items-center

              rounded-lg
              bg-surface-alt
              text-muted
            "
          >
            <BookOpen
              size={30}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h1
            id="article-not-found-title"
            className="heading-lg mt-5"
          >
            Article not found
          </h1>

          <p
            className="
              mt-3

              text-sm
              leading-relaxed
              text-muted
            "
          >
            The article you are looking for may
            have been removed or is currently
            unavailable.
          </p>

          <Link
            href="/article"
            className="btn btn-secondary mt-6"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.75}
              aria-hidden="true"
            />

            Back to articles
          </Link>

        </div>

      </div>
    </section>
  );
}


/* ========================================
   ARTICLE DETAIL PAGE
======================================== */

export default function ArticleDetail({ params }) {
  const { slug } = use(params);

  const article = allArticles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return <ArticleNotFound />;
  }


  /* Article content */

  const content = String(article.content ?? "");

  const readingTime = getReadingTime(content);


  /* Related articles */

  const relatedArticles = allArticles
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category)
    )
    .slice(0, RELATED_ARTICLES_LIMIT);


  return (
    <div
      className="
        w-full

        bg-background
        font-sans
        text-foreground

        pt-8 pb-12

        md:pt-10 md:pb-14
        lg:pt-14 lg:pb-16
      "
    >
      <div className="container-main">

        {/* Back navigation */}

        <BackNavigation />


        {/* Main article */}

        <article aria-labelledby="article-title">

          <ArticleHeader
            article={article}
            readingTime={readingTime}
          />

          <ArticleCover article={article} />

          <ArticleContent content={content} />

        </article>


        {/* Related articles */}

        <RelatedArticles
          articles={relatedArticles}
        />

      </div>
    </div>
  );
}