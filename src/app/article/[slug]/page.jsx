
"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  BookOpen,
  User,
  Hash,
} from "lucide-react";
import { articles as allArticles } from "@/data/articles";

export default function ArticleDetail({ params }) {
  const { slug } = use(params);
  const reduceMotion = useReducedMotion();

  const article = allArticles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return <ArticleNotFound />;
  }

  const content = String(article.content ?? "");

  const wordCount = content
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  const relatedArticles = allArticles
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category)
    )
    .slice(0, 3);

  return (
    <main
      className="
        section-space
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div className="container-main">
        <article className="mx-auto w-full max-w-[1120px]">
          <Link
            href="/article"
            className="
              group mb-10
              inline-flex min-h-11
              items-center gap-2
              text-sm font-medium
              text-[var(--color-muted)]
              transition-colors
              hover:text-[var(--color-brand-ink)]
              lg:mb-12
            "
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                motion-safe:transition-transform
                motion-safe:group-hover:-translate-x-1
              "
            />

            Back to Articles
          </Link>

          <motion.header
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
          >
            <span
              className="
                text-xs font-semibold
                uppercase tracking-[0.14em]
                text-[var(--color-brand-ink)]
              "
            >
              {article.category}
            </span>

            <h1
              className="
                mt-5
                text-[clamp(2.5rem,5vw,4.5rem)]
                font-semibold
                leading-[1.12]
                tracking-[-0.05em]
                text-[var(--color-foreground)]
              "
            >
              {article.title}
            </h1>

            {article.desc && (
              <p
                className="
                  body-large mt-6
                  w-full text-justify
                  md:text-lg
                "
              >
                {article.desc}
              </p>
            )}

            <div
              className="
                mt-7 flex flex-wrap
                items-center gap-x-6 gap-y-3
                text-sm
                text-[var(--color-muted)]
              "
            >
              <span className="inline-flex items-center gap-2">
                <Calendar
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                {article.date}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                {readingTime} min read
              </span>

              <span className="inline-flex items-center gap-2">
                <User
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                Kevin Simorangkir
              </span>

              <span className="inline-flex items-center gap-2">
                <Hash
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                {article.category}
              </span>
            </div>
          </motion.header>

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
            className="
              relative mt-10
              aspect-video w-full
              overflow-hidden
              rounded-[var(--radius-lg)]
              bg-[var(--color-surface-alt)]
              lg:mt-12
            "
          >
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(min-width: 1280px) 1120px, 100vw"
              className="object-cover"
            />
          </motion.div>

          <div
            className="
              mt-10 w-full
              text-justify
              text-base
              leading-[1.9]
              text-[var(--color-foreground)]
              md:text-lg
              md:leading-[1.95]
              lg:mt-14
            "
            style={{
              textJustify: "inter-word",
              hyphens: "auto",
              overflowWrap: "break-word",
            }}
          >
            {content
              .trim()
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p
                  key={index}
                  className="
                    mb-7
                    whitespace-pre-line
                    text-justify
                    last:mb-0
                  "
                >
                  {paragraph}
                </p>
              ))}
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-title"
            className="
              mx-auto mt-20
              w-full max-w-[1120px]
              border-t border-[var(--color-border)]
              pt-12
              lg:mt-24 lg:pt-14
            "
          >
            <div
              className="
                mb-8 flex flex-wrap
                items-end justify-between
                gap-5
              "
            >
              <div>
                <h2
                  id="related-title"
                  className="heading-lg"
                >
                  Related{" "}
                  <span className="text-[var(--color-brand-ink)]">
                    Articles.
                  </span>
                </h2>

                <p className="body-large mt-3">
                  Explore more thoughts and insights.
                </p>
              </div>

              <Link
                href="/article"
                className="
                  group inline-flex
                  items-center gap-2
                  text-sm font-semibold
                  text-[var(--color-brand-ink)]
                  transition-colors
                  hover:text-[var(--color-foreground)]
                "
              >
                View All Articles

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    motion-safe:transition-transform
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </div>

            <div
              className="
                grid auto-rows-fr gap-5
                sm:grid-cols-2
                lg:grid-cols-3 lg:gap-6
              "
            >
              {relatedArticles.map((item, index) => (
                <RelatedArticleCard
                  key={item.slug}
                  article={item}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function RelatedArticleCard({
  article,
  index,
  reduceMotion,
}) {
  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : index * 0.06,
        ease: "easeOut",
      }}
      className="h-full min-w-0"
    >
      <Link
        href={`/article/${article.slug}`}
        className="
          group flex h-full
          flex-col overflow-hidden

          rounded-[var(--radius-lg)]
          border border-[var(--color-border)]
          bg-white

          transition-[border-color,box-shadow]
          duration-300

          hover:border-[var(--color-brand)]
          hover:shadow-[var(--shadow-soft)]
        "
      >
        <div
          className="
            relative aspect-[16/10]
            overflow-hidden
            bg-[var(--color-surface-alt)]
          "
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="
              (min-width: 1280px) 360px,
              (min-width: 1024px) 33vw,
              (min-width: 640px) 50vw,
              100vw
            "
            className="
              object-cover
              motion-safe:transition-transform
              motion-safe:duration-500
              motion-safe:group-hover:scale-105
            "
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span
            className="
              text-[11px] font-semibold
              uppercase tracking-[0.1em]
              text-[var(--color-brand-ink)]
            "
          >
            {article.category}
          </span>

          <h3
            className="
              mt-3 line-clamp-2
              text-xl font-semibold
              leading-snug tracking-tight
              text-[var(--color-foreground)]
              transition-colors
              group-hover:text-[var(--color-brand-ink)]
            "
          >
            {article.title}
          </h3>

          <p
            className="
              mt-4 line-clamp-3
              text-sm leading-7
              text-justify
              text-muted
            "
          >
            {article.desc}
          </p>

          <div className="mt-auto pt-6">
            <div
              className="
                flex items-center
                justify-between gap-3
                border-t border-[var(--color-border)]
                pt-4
              "
            >
              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <Calendar
                  size={14}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                {article.date}
              </span>

              <ArrowUpRight
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0
                  text-[var(--color-brand-ink)]
                  motion-safe:transition-transform
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function ArticleNotFound() {
  return (
    <main
      className="
        flex min-h-[70svh]
        items-center justify-center
        bg-white px-6
      "
    >
      <div className="max-w-md text-center">
        <div
          className="
            mx-auto grid size-20
            place-items-center
            rounded-[var(--radius-lg)]
            bg-[var(--color-brand-soft)]
            text-[var(--color-brand-ink)]
          "
        >
          <BookOpen
            size={36}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <h1 className="heading-lg mt-7">
          Article Not Found.
        </h1>

        <p className="body-large mt-4">
          The article you are looking for may have been
          removed or is currently unavailable.
        </p>

        <Link
          href="/article"
          className="btn btn-primary mt-7"
        >
          <ArrowLeft
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
          />

          Back to Articles
        </Link>
      </div>
    </main>
  );
}
