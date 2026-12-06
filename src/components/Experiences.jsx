"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import { featuredExperiences } from "@/data/experiences";

/* ========================================
   EXPERIENCE CONFIGURATION
======================================== */

const ITEMS_PER_ROW = 5;

const experiences = featuredExperiences;

const rows = Array.from(
  {
    length: Math.ceil(
      experiences.length / ITEMS_PER_ROW
    ),
  },
  (_, index) =>
    experiences.slice(
      index * ITEMS_PER_ROW,
      (index + 1) * ITEMS_PER_ROW
    )
);


/* ========================================
   COMPANY LOGO
======================================== */

function CompanyLogo({ experience, number }) {
  const [failed, setFailed] = useState(false);

  const { logo, company, current } = experience;

  const initials = company
    .replace(/^PT\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div
      className={`
        relative
        grid size-[64px]
        shrink-0 place-items-center

        rounded-lg border

        md:size-[72px]

        ${
          current
            ? "border-brand bg-brand-soft"
            : "border-border bg-background"
        }
      `}
    >
      {/* Company logo */}

      {logo && !failed ? (
        <Image
          src={logo}
          alt=""
          width={48}
          height={48}
          unoptimized
          draggable={false}
          onError={() => setFailed(true)}
          className="
            size-[40px]
            object-contain

            md:size-[44px]
          "
        />
      ) : (
        <span
          aria-hidden="true"
          className="
            text-base
            font-semibold
            tracking-tight

            text-foreground
          "
        >
          {initials}
        </span>
      )}

      {/* Timeline number */}

      <span
        aria-hidden="true"
        className={`
          absolute -right-2 -top-2

          grid min-h-6 min-w-6
          place-items-center

          rounded-full
          border-2 border-background

          px-1
          text-[0.625rem]
          font-semibold

          ${
            current
              ? "bg-brand text-on-brand"
              : "bg-surface-alt text-muted"
          }
        `}
      >
        {String(number).padStart(2, "0")}
      </span>
    </div>
  );
}


/* ========================================
   EMPLOYMENT TYPE
======================================== */

function EmploymentType({ type }) {
  if (!type) return null;

  return (
    <span
      className="
        mt-2
        inline-flex max-w-full
        items-center justify-center

        rounded-sm
        bg-surface-alt

        px-2.5 py-1

        text-xs
        font-medium
        leading-relaxed
        text-muted
      "
    >
      {type}
    </span>
  );
}


/* ========================================
   CURRENT EMPLOYMENT
======================================== */

function CurrentEmployment() {
  return (
    <span
      className="
        mt-2
        inline-flex
        items-center justify-center
        gap-1.5

        text-xs
        font-medium
        leading-relaxed
        text-success
      "
    >
      <span
        aria-hidden="true"
        className="
          size-[6px]
          shrink-0
          rounded-full
          bg-success
        "
      />

      Currently working
    </span>
  );
}


/* ========================================
   EXPERIENCE ITEM
======================================== */

function ExperienceItem({
  experience,
  number,
  showArrow = false,
}) {
  const {
    title,
    company,
    period,
    employmentType,
    current,
  } = experience;

  return (
    <li
      className="
        relative

        flex min-w-0
        flex-col items-center

        px-2
        text-center

        lg:px-3
      "
    >
      {/* Company logo */}

      <CompanyLogo
        key={`${experience.id}-${experience.logo}`}
        experience={experience}
        number={number}
      />

      {/* Job title */}

      <h3
        className="
          mt-3
          w-full

          wrap-anywhere

          text-[0.9375rem]
          font-semibold
          leading-snug

          text-foreground
        "
      >
        {title}
      </h3>

      {/* Company name */}

      <p
        className="
          mt-1
          w-full

          wrap-anywhere

          text-sm
          font-medium
          leading-relaxed

          text-muted
        "
      >
        {company}
      </p>

      {/* Employment period */}

      <p
        className="
          mt-1.5
          w-full

          text-xs
          leading-relaxed
          text-muted
        "
      >
        {period}
      </p>

      {/* Employment type */}

      <EmploymentType type={employmentType} />

      {/* Current employment */}

      {current && <CurrentEmployment />}

      {/* Timeline arrow */}

      {showArrow && (
        <ChevronRight
          size={20}
          strokeWidth={1.5}
          aria-hidden="true"
          className="
            absolute
            -right-[10px]
            top-[26px]

            hidden
            text-muted

            xl:block
          "
        />
      )}
    </li>
  );
}


/* ========================================
   TIMELINE CONNECTOR
======================================== */

function TimelineConnector() {
  return (
    <div
      aria-hidden="true"
      className="
        relative

        mx-[10%]
        my-4

        hidden h-10

        xl:block
      "
    >
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        fill="none"
        className="
          h-full w-full
          overflow-visible
        "
      >
        <path
          d="
            M 1000 0
            V 6
            Q 1000 20 980 20

            H 20
            Q 0 20 0 34

            V 40
          "
          stroke="var(--color-border-strong)"
          strokeWidth="1.2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="
          absolute
          -bottom-1
          -left-2

          size-4
        "
      >
        <path
          d="M 3 6 L 8 11 L 13 6"
          stroke="var(--color-border-strong)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}


/* ========================================
   SECTION HEADER
======================================== */

function ExperienceHeader() {
  return (
    <div
      className="
        mb-6
        flex flex-wrap
        items-center justify-between
        gap-x-4 gap-y-2

        md:mb-8
      "
    >
      <h2
        id="experience-title"
        className="heading-lg"
      >
        Work Experience
      </h2>

      <Link
        href="/about#experience"
        aria-label="View all work experience"
        className="
          inline-flex min-h-[44px]
          shrink-0
          items-center gap-1.5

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
  );
}


/* ========================================
   DESKTOP TIMELINE
======================================== */

function DesktopTimeline() {
  return (
    <div className="experience-desktop hidden xl:block">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex}>

          <ol
            start={
              rowIndex * ITEMS_PER_ROW + 1
            }
            className="
              grid grid-cols-5
              gap-x-0
            "
          >
            {row.map((experience, index) => (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                number={
                  rowIndex * ITEMS_PER_ROW +
                  index +
                  1
                }
                showArrow={
                  index < row.length - 1
                }
              />
            ))}
          </ol>

          {rowIndex < rows.length - 1 && (
            <TimelineConnector />
          )}

        </div>
      ))}
    </div>
  );
}


/* ========================================
   RESPONSIVE TIMELINE
======================================== */

function ResponsiveTimeline() {
  return (
    <ol
      className="
        experience-responsive

        grid grid-cols-2

        gap-x-4
        gap-y-7

        sm:gap-x-6

        md:grid-cols-3
        md:gap-y-8

        xl:hidden
      "
    >
      {experiences.map((experience, index) => (
        <ExperienceItem
          key={experience.id}
          experience={experience}
          number={index + 1}
        />
      ))}
    </ol>
  );
}


/* ========================================
   EXPERIENCE SECTION
======================================== */

export default function Experience() {
  if (!experiences.length) {
    return null;
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="
        w-full

        bg-background
        text-foreground

        py-8
        md:py-10
        lg:py-12

        scroll-mt-[calc(var(--navbar-height)+24px)]
      "
    >
      <div className="container-main">

        <ExperienceHeader />

        <DesktopTimeline />

        <ResponsiveTimeline />

      </div>
    </section>
  );
}