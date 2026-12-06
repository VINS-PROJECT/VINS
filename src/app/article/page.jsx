"use client";

import { useState, useMemo, useRef, useId } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Search,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ImageOff,
  X,
} from "lucide-react";

import { articles } from "@/data/articles";


/* ========================================
   CONFIGURATION
======================================== */

const ITEMS_PER_PAGE = 6;

const categories = [
  "All",
  ...new Set(
    articles
      .map((article) => article.category)
      .filter(Boolean)
  ),
];


/* ========================================
   PAGE HEADER
======================================== */

function ArticlesHeader() {
  return (
    <header className="mb-6 md:mb-8">
      <h1
        id="articles-page-title"
        className="display text-foreground"
      >
        Articles
      </h1>

      <p
        className="
          mt-3 max-w-[65ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        Thoughts on design, technology,
        development, and building meaningful
        digital experiences.
      </p>
    </header>
  );
}


/* ========================================
   ARTICLE IMAGE
======================================== */

function ArticleImage({
  article,
  featured = false,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`
        relative w-full
        overflow-hidden

        rounded-lg
        bg-surface-alt

        ${
          featured
            ? "aspect-[4/3]"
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
          loading={featured ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          sizes={
            featured
              ? `
                (min-width: 1280px) 620px,
                (min-width: 768px) 50vw,
                100vw
              `
              : `
                (min-width: 1280px) 400px,
                (min-width: 1024px) 33vw,
                (min-width: 768px) 50vw,
                100vw
              `
          }
          className="
            object-cover

            motion-safe:transition-transform
            motion-safe:duration-300

            motion-safe:group-hover:scale-[1.025]
          "
        />
      ) : (
        <div
          className="
            absolute inset-0

            flex flex-col
            items-center justify-center
            gap-2

            p-4
            text-center text-muted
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

function ArticleMetadata({ article }) {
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
        <span>{article.category}</span>
      )}

      {article.category && article.date && (
        <span aria-hidden="true">·</span>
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
   FEATURED ARTICLE
======================================== */

function FeaturedArticle({ article }) {
  const titleId = useId();

  return (
    <article className="mb-10 md:mb-12 lg:mb-14">
      <Link
        href={`/article/${article.slug}`}
        aria-labelledby={titleId}
        className="
          article-featured
          group grid min-w-0

          items-center
          gap-5

          rounded-lg

          md:grid-cols-2
          md:gap-8
          lg:gap-12

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-foreground
        "
      >

        {/* Featured image */}

        <ArticleImage
          key={article.image}
          article={article}
          featured
        />


        {/* Featured information */}

        <div className="min-w-0">

          <p
            className="
              mb-3

              text-xs
              font-medium
              text-muted
            "
          >
            Featured article
          </p>

          <ArticleMetadata article={article} />

          <h2
            id={titleId}
            className="
              mt-3
              wrap-anywhere

              text-[1.5rem]
              font-semibold
              leading-tight
              tracking-tight

              text-foreground

              underline-offset-4
              group-hover:underline

              md:text-[1.75rem]
              lg:text-[2rem]
            "
          >
            {article.title}
          </h2>

          {article.desc && (
            <p
              className="
                article-description

                mt-4
                text-base
                leading-[1.8]
                text-muted
              "
            >
              {article.desc}
            </p>
          )}


          {/* Read article */}

          <span
            className="
              mt-5

              inline-flex min-h-[44px]
              max-w-full
              items-center justify-center
              gap-2

              rounded-md
              bg-foreground

              px-4 py-2.5

              text-sm font-medium
              text-background

              motion-safe:transition-colors
              motion-safe:duration-200

              group-hover:bg-neutral-800
            "
          >
            Read article

            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />
          </span>

        </div>

      </Link>
    </article>
  );
}


/* ========================================
   ARTICLE SEARCH
======================================== */

function ArticleSearch({
  value,
  onChange,
  inputRef,
}) {
  function clearSearch() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div
      role="search"
      aria-label="Search articles"
      className="
        article-search

        flex min-w-0
        w-full items-center
        gap-2

        rounded-md
        border border-border-strong

        bg-background

        px-3

        focus-within:border-foreground

        lg:w-72
      "
    >
      <Search
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-muted"
      />

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        aria-label="Search articles"
        placeholder="Search articles..."
        className="
          min-h-[44px]
          w-full min-w-0
          flex-1

          bg-transparent
          py-2

          text-sm
          text-foreground

          placeholder:text-muted

          outline-none

          [&::-webkit-search-cancel-button]:hidden
        "
      />

      {value && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Clear search"
          className="
            grid size-[44px]
            shrink-0
            place-items-center

            rounded-sm
            text-muted

            hover:bg-surface-alt
            hover:text-foreground
          "
        >
          <X
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}


/* ========================================
   ARTICLE CATEGORY FILTER
======================================== */

function ArticleFilter({
  category,
  onChange,
}) {
  return (
    <div
      role="group"
      aria-label="Filter articles"
      className="
        flex min-w-0
        flex-wrap items-center
        gap-2
      "
    >
      {categories.map((item) => {
        const active = category === item;

        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-pressed={active}
            aria-controls="articles-results"
            className={`
              min-h-[44px]
              max-w-full

              rounded-sm
              px-4 py-2

              text-sm
              font-medium
              leading-relaxed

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
                    text-muted

                    hover:bg-foreground
                    hover:text-background
                  `
              }
            `}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}


/* ========================================
   ARTICLES TOOLBAR
======================================== */

function ArticlesToolbar({
  category,
  search,
  onCategoryChange,
  onSearchChange,
  inputRef,
}) {
  return (
    <div
      className="
        mb-6

        flex flex-col
        gap-4

        lg:mb-8
        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >
      <ArticleFilter
        category={category}
        onChange={onCategoryChange}
      />

      <ArticleSearch
        value={search}
        onChange={onSearchChange}
        inputRef={inputRef}
      />
    </div>
  );
}


/* ========================================
   ARTICLE CARD
======================================== */

function ArticleCard({ article }) {
  const titleId = useId();

  return (
    <article className="min-w-0">
      <Link
        href={`/article/${article.slug}`}
        aria-labelledby={titleId}
        className="
          group block h-full
          min-w-0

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


        {/* Article content */}

        <div className="pt-3 md:pt-4">

          <ArticleMetadata article={article} />

          <div
            className="
              mt-2 flex
              items-start
              justify-between
              gap-3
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
                shrink-0 place-items-center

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
   EMPTY STATE
======================================== */

function EmptyState({
  onReset,
  isFiltering,
}) {
  return (
    <div
      className="
        flex min-h-[280px]
        flex-col
        items-center justify-center

        rounded-lg
        bg-surface-alt

        px-5 py-10
        text-center
      "
    >
      <div
        className="
          grid size-[56px]
          place-items-center

          rounded-md
          bg-background
          text-muted
        "
      >
        <BookOpen
          size={28}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <h3
        className="
          mt-4
          text-lg font-semibold
          text-foreground
        "
      >
        No articles found
      </h3>

      <p
        className="
          mt-2
          max-w-sm

          text-sm
          leading-relaxed
          text-muted
        "
      >
        {isFiltering
          ? "Try a different keyword or category."
          : "New articles will appear here when published."}
      </p>

      {isFiltering && (
        <button
          type="button"
          onClick={onReset}
          className="btn btn-secondary mt-5"
        >
          Reset filters
        </button>
      )}
    </div>
  );
}


/* ========================================
   PAGINATION
======================================== */

function Pagination({
  currentPage,
  totalPages,
  onChange,
}) {
  if (totalPages <= 1) return null;

  const buttonClass = `
    grid min-h-[44px]
    min-w-[44px]
    shrink-0 place-items-center

    rounded-sm
    px-2

    bg-surface-alt
    text-foreground

    text-sm
    font-medium

    motion-safe:transition-colors
    motion-safe:duration-200

    hover:bg-foreground
    hover:text-background

    disabled:cursor-not-allowed
    disabled:opacity-40
    disabled:hover:bg-surface-alt
    disabled:hover:text-foreground
  `;

  return (
    <nav
      aria-label="Article pagination"
      className="
        mt-8

        flex flex-wrap
        items-center justify-center
        gap-2

        md:mt-10
      "
    >

      {/* Previous page */}

      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className={buttonClass}
      >
        <ChevronLeft
          size={19}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>


      {/* Page numbers */}

      {Array.from(
        { length: totalPages },
        (_, index) => index + 1
      ).map((page) => {
        const active = currentPage === page;

        return (
          <button
            key={page}
            type="button"
            onClick={() => onChange(page)}
            aria-label={`Page ${page}`}
            aria-current={
              active ? "page" : undefined
            }
            className={`
              grid min-h-[44px]
              min-w-[44px]
              place-items-center

              rounded-sm
              px-2

              text-sm
              font-medium
              tabular-nums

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
                    text-muted

                    hover:bg-foreground
                    hover:text-background
                  `
              }
            `}
          >
            {page}
          </button>
        );
      })}


      {/* Next page */}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className={buttonClass}
      >
        <ChevronRight
          size={19}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

    </nav>
  );
}


/* ========================================
   ARTICLES PAGE
======================================== */

export default function ArticlesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [currentPage, setCurrentPage] =
    useState(1);

  const resultsRef = useRef(null);
  const searchRef = useRef(null);


  /* Filter articles */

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


  /* Pagination */

  const totalPages = Math.ceil(
    filteredArticles.length / ITEMS_PER_PAGE
  );

  const displayedArticles = filteredArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );


  /* Featured article */

  const featured = articles[0];

  const isFiltering =
    search.trim() !== "" ||
    category !== "All";


  /* Search handler */

  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }


  /* Category handler */

  function handleCategory(value) {
    setCategory(value);
    setCurrentPage(1);
  }


  /* Reset filters */

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setCurrentPage(1);

    searchRef.current?.focus();
  }


  /* Change page */

  function handlePageChange(page) {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
      return;
    }

    setCurrentPage(page);

    resultsRef.current?.focus({
      preventScroll: true,
    });

    resultsRef.current?.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }


  return (
    <section
      aria-labelledby="articles-page-title"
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

        {/* Page header */}

        <ArticlesHeader />


        {/* Featured article */}

        {featured && !isFiltering && (
          <FeaturedArticle article={featured} />
        )}


        {/* All articles */}

        <section aria-labelledby="articles-title">

          {/* Section header */}

          <div
            className="
              mb-5

              flex flex-wrap
              items-center justify-between
              gap-3

              md:mb-6
            "
          >
            <h2
              id="articles-title"
              className="heading-lg"
            >
              All Articles
            </h2>

            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="
                text-sm
                tabular-nums
                text-muted
              "
            >
              {filteredArticles.length}{" "}

              {filteredArticles.length === 1
                ? "Article"
                : "Articles"}

              {totalPages > 1 && (
                <span className="sr-only">
                  {`, page ${currentPage} of ${totalPages}`}
                </span>
              )}
            </p>
          </div>


          {/* Search and category filters */}

          <ArticlesToolbar
            category={category}
            search={search}
            onCategoryChange={handleCategory}
            onSearchChange={handleSearch}
            inputRef={searchRef}
          />


          {/* Article results */}

          <div
            ref={resultsRef}
            id="articles-results"
            tabIndex={-1}
            role="region"
            aria-label="Article results"
            className="
              min-w-0
              scroll-mt-[calc(var(--navbar-height)+24px)]
            "
          >
            {displayedArticles.length > 0 ? (
              <div
                className="
                  articles-grid

                  grid grid-cols-1

                  gap-x-6 gap-y-8

                  md:grid-cols-2

                  lg:grid-cols-3
                  lg:gap-y-10
                "
              >
                {displayedArticles.map((article) => (
                  <ArticleCard
                    key={article.slug}
                    article={article}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                onReset={resetFilters}
                isFiltering={isFiltering}
              />
            )}
          </div>


          {/* Pagination */}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onChange={handlePageChange}
          />

        </section>

      </div>
    </section>
  );
}