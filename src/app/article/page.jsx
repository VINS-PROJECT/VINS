
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Calendar,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
} from "lucide-react";
import { articles } from "@/data/articles";

const ITEMS_PER_PAGE = 6;

const categories = [
  "All",
  ...new Set(
    articles.map((article) => article.category).filter(Boolean)
  ),
];

export default function ArticlesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const reduceMotion = useReducedMotion();

  const filteredArticles = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchCategory =
        category === "All" ||
        article.category === category;

      const matchSearch = [
        article.title,
        article.desc,
        article.category,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(keyword)
      );

      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const totalPages = Math.ceil(
    filteredArticles.length / ITEMS_PER_PAGE
  );

  const displayedArticles = filteredArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const featured = articles[0];

  const isFiltering =
    search.trim() !== "" || category !== "All";

  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategory(value) {
    setCategory(value);
    setCurrentPage(1);
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setCurrentPage(1);
  }

  return (
    <main
      className="
        section-space
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div className="container-main">
        <motion.header
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mb-12 max-w-3xl lg:mb-16"
        >
          <h1 className="display">
            Digital{" "}
            <span className="text-[var(--color-brand-ink)]">
              Articles.
            </span>
          </h1>

          <p className="body-large mt-6 max-w-2xl">
            Thoughts about design, technology,
            development, and building meaningful
            digital experiences.
          </p>
        </motion.header>

        {featured && !isFiltering && (
          <FeaturedArticle article={featured} />
        )}

        <section aria-labelledby="articles-title">
          <div
            className="
              mb-8 flex flex-wrap
              items-center justify-between gap-4
            "
          >
            <h2 id="articles-title" className="heading-lg">
              All Articles
            </h2>

            <span
              aria-live="polite"
              className="text-sm text-muted"
            >
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1
                ? "Article"
                : "Articles"}
            </span>
          </div>

          <div
            className="
              mb-8 flex flex-col gap-5
              lg:flex-row lg:items-center
              lg:justify-between
            "
          >
            <div
              role="group"
              aria-label="Filter articles"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleCategory(item)}
                  aria-pressed={category === item}
                  className={`
                    rounded-[var(--radius-sm)]
                    border px-4 py-2.5
                    text-sm font-medium
                    transition-colors

                    ${
                      category === item
                        ? `
                          border-[var(--color-brand)]
                          bg-[var(--color-brand)]
                          text-[var(--color-on-brand)]
                        `
                        : `
                          border-[var(--color-border)]
                          bg-white
                          text-[var(--color-muted)]
                          hover:border-[var(--color-brand)]
                          hover:text-[var(--color-brand-ink)]
                        `
                    }
                  `}
                >
                  {item}
                </button>
              ))}
            </div>

            <div
              className="
                relative w-full shrink-0
                lg:w-72
              "
            >
              <Search
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute left-4 top-1/2
                  -translate-y-1/2
                  text-[var(--color-muted)]
                "
              />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  handleSearch(event.target.value)
                }
                aria-label="Search articles"
                placeholder="Search articles..."
                className="
                  h-11 w-full
                  rounded-[var(--radius-sm)]
                  border border-[var(--color-border)]
                  bg-white
                  pl-11 pr-10
                  text-sm outline-none

                  placeholder:text-[var(--color-muted)]
                  transition-colors

                  focus:border-[var(--color-brand)]
                  focus:ring-2
                  focus:ring-[var(--color-brand)]/10

                  [&::-webkit-search-cancel-button]:hidden
                "
              />

              {search && (
                <button
                  type="button"
                  onClick={() => handleSearch("")}
                  aria-label="Clear search"
                  className="
                    absolute right-3 top-1/2
                    grid size-7 -translate-y-1/2
                    place-items-center
                    rounded-[var(--radius-sm)]
                    text-muted
                    hover:bg-[var(--color-surface-alt)]
                  "
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {displayedArticles.length > 0 ? (
            <div
              className="
                grid auto-rows-fr gap-5
                md:grid-cols-2
                lg:grid-cols-3 lg:gap-6
              "
            >
              {displayedArticles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          ) : (
            <div
              className="
                flex min-h-[320px]
                flex-col items-center justify-center
                rounded-[var(--radius-lg)]
                border border-dashed
                border-[var(--color-border)]
                px-6 py-16 text-center
              "
            >
              <div
                className="
                  grid size-16 place-items-center
                  rounded-[var(--radius-md)]
                  bg-[var(--color-brand-soft)]
                  text-[var(--color-brand-ink)]
                "
              >
                <BookOpen
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                No articles found.
              </h3>

              <p className="mt-2 text-sm text-muted">
                Try a different keyword or category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-secondary mt-6"
              >
                Reset Filters
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onChange={setCurrentPage}
            />
          )}
        </section>
      </div>
    </main>
  );
}

function FeaturedArticle({ article }) {
  return (
    <Link
      href={`/article/${article.slug}`}
      className="
        group mb-16 grid overflow-hidden
        rounded-[var(--radius-lg)]
        border border-[var(--color-border)]
        bg-white

        transition-[border-color,box-shadow]
        duration-300

        hover:border-[var(--color-brand)]
        hover:shadow-[var(--shadow-soft)]

        md:grid-cols-2
        lg:mb-20
      "
    >
      <div
        className="
          relative aspect-[16/10]
          overflow-hidden
          bg-[var(--color-surface-alt)]
          md:aspect-auto md:min-h-[360px]
          lg:min-h-[420px]
        "
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          sizes="(min-width: 1440px) 672px, (min-width: 768px) 50vw, 100vw"
          className="
            object-cover
            motion-safe:transition-transform
            motion-safe:duration-700
            motion-safe:group-hover:scale-105
          "
        />
      </div>

      <div
        className="
          flex min-w-0 flex-col
          justify-between
          p-7 md:p-9 lg:p-12
        "
      >
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="
                rounded-[var(--radius-sm)]
                bg-[var(--color-brand-soft)]
                px-3 py-1.5
                text-xs font-semibold
                text-[var(--color-brand-ink)]
              "
            >
              Featured
            </span>

            <span className="text-xs font-medium text-muted">
              {article.category}
            </span>
          </div>

          <h2
            className="
              heading-lg mt-6
              transition-colors
              group-hover:text-[var(--color-brand-ink)]
            "
          >
            {article.title}
          </h2>

          <p
            className="
              body-large mt-5
              line-clamp-4
            "
          >
            {article.desc}
          </p>
        </div>

        <div
          className="
            mt-8 flex flex-wrap
            items-center justify-between gap-4

            border-t border-[var(--color-border)]
            pt-6
          "
        >
          <span className="flex items-center gap-2 text-sm text-muted">
            <Calendar
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            {article.date}
          </span>

          <span
            className="
              inline-flex items-center gap-2
              text-sm font-semibold
              text-[var(--color-brand-ink)]
            "
          >
            Read Article

            <ArrowUpRight
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                motion-safe:transition-transform
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ArticleCard({ article, index, reduceMotion }) {
  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        delay: reduceMotion ? 0 : index * 0.05,
        ease: "easeOut",
      }}
      className="h-full min-w-0"
    >
      <Link
        href={`/article/${article.slug}`}
        className="
          group flex h-full flex-col
          overflow-hidden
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
            sizes="(min-width: 1440px) 432px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="
              object-cover
              motion-safe:transition-transform
              motion-safe:duration-500
              motion-safe:group-hover:scale-105
            "
          />
        </div>

        <div className="flex flex-1 flex-col p-6 lg:p-7">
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
              <span className="flex items-center gap-2 text-xs text-muted">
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

function Pagination({
  currentPage,
  totalPages,
  onChange,
}) {
  const buttonClass = `
    grid size-10 shrink-0
    place-items-center
    rounded-[var(--radius-sm)]
    border border-[var(--color-border)]
    text-sm font-medium
    transition-colors
    hover:border-[var(--color-brand)]
    hover:text-[var(--color-brand-ink)]
    disabled:cursor-not-allowed
    disabled:opacity-40
  `;

  return (
    <nav
      aria-label="Article pagination"
      className="
        mt-12 flex flex-wrap
        items-center justify-center gap-2
      "
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className={buttonClass}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => index + 1
      ).map((page) => (
        <button
          key={page}
          type="button"
          aria-label={`Page ${page}`}
          aria-current={
            currentPage === page ? "page" : undefined
          }
          onClick={() => onChange(page)}
          className={`
            grid size-10 place-items-center
            rounded-[var(--radius-sm)]
            border text-sm font-medium
            transition-colors

            ${
              currentPage === page
                ? `
                  border-[var(--color-brand)]
                  bg-[var(--color-brand)]
                  text-[var(--color-on-brand)]
                `
                : `
                  border-[var(--color-border)]
                  text-[var(--color-muted)]
                  hover:border-[var(--color-brand)]
                  hover:text-[var(--color-brand-ink)]
                `
            }
          `}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className={buttonClass}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
}
