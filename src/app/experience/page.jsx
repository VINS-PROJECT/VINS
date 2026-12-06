"use client";

import { useState } from "react";
import Image from "next/image";

import {
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  FolderOpen,
} from "lucide-react";

import {
  professional,
  organizational,
  experienceStats,
} from "@/data/experiences";


/* ========================================
   EXPERIENCE CATEGORIES
======================================== */

const categories = [
  {
    key: "professional",
    label: "Professional",
  },
  {
    key: "organizational",
    label: "Organizational",
  },
];


/* ========================================
   COMPANY LOGO
======================================== */

function CompanyLogo({ experience }) {
  const [failed, setFailed] = useState(false);

  const {
    company,
    logo,
    current,
  } = experience;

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
        grid size-[56px]
        shrink-0 place-items-center

        rounded-lg border

        md:size-[64px]
        lg:size-[72px]

        ${
          current
            ? "border-brand bg-brand-soft"
            : "border-border bg-background"
        }
      `}
    >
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
            size-[36px]
            object-contain

            md:size-[40px]
            lg:size-[44px]
          "
        />
      ) : (
        <span
          aria-hidden="true"
          className="
            text-sm
            font-semibold
            tracking-tight

            text-foreground

            md:text-base
          "
        >
          {initials}
        </span>
      )}
    </div>
  );
}


/* ========================================
   PAGE HEADER
======================================== */

function ExperienceHeader() {
  return (
    <header className="mb-7 md:mb-9">
      <h1
        id="experience-page-title"
        className="display text-foreground"
      >
        Experience
      </h1>

      <p
        className="
          mt-3
          max-w-[65ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        My professional journey, technical
        experience, and organizational involvement
        across design and technology.
      </p>
    </header>
  );
}


/* ========================================
   EXPERIENCE STATISTICS
======================================== */

function ExperienceStatistics() {
  const statistics = [
    {
      value: experienceStats.professional,
      label: "Professional & Training",
    },
    {
      value: experienceStats.organizational,
      label: "Organizational",
    },
    {
      value: experienceStats.current,
      label: "Current Position",
    },
  ];

  return (
    <dl
      className="
        experience-stats

        mb-8
        grid grid-cols-1
        gap-3

        sm:grid-cols-3

        md:mb-10
        md:gap-4
      "
    >
      {statistics.map((item) => (
        <div
          key={item.label}
          className="
            flex min-w-0
            flex-col gap-2

            rounded-lg
            bg-surface-alt

            p-4
            md:p-5
          "
        >
          <dd
            className="
              order-1

              text-2xl
              font-semibold
              tracking-tight
              tabular-nums

              text-foreground

              md:text-[1.75rem]
            "
          >
            {item.value}
          </dd>

          <dt
            className="
              order-2

              text-xs
              leading-relaxed
              text-muted

              md:text-sm
            "
          >
            {item.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}


/* ========================================
   EXPERIENCE FILTER
======================================== */

function ExperienceFilter({
  category,
  onChange,
  total,
}) {
  return (
    <div
      className="
        mb-7
        flex flex-wrap
        items-center justify-between

        gap-x-4 gap-y-3

        md:mb-9
      "
    >
      <div
        role="group"
        aria-label="Filter experience"
        className="
          flex flex-wrap
          items-center gap-2
        "
      >
        {categories.map((item) => {
          const active = category === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              aria-pressed={active}
              aria-controls="experience-results"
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
              {item.label}
            </button>
          );
        })}
      </div>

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
        {total}{" "}
        {total === 1
          ? "Experience"
          : "Experiences"}
      </p>
    </div>
  );
}


/* ========================================
   CURRENT EMPLOYMENT
======================================== */

function CurrentEmployment() {
  return (
    <span
      className="
        inline-flex
        max-w-full
        items-center gap-1.5

        rounded-sm
        bg-brand-soft

        px-2.5 py-1

        text-xs
        font-medium
        leading-relaxed
        text-brand-ink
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
   EMPLOYMENT TYPE
======================================== */

function EmploymentType({ type }) {
  if (!type) return null;

  return (
    <span
      className="
        inline-flex
        max-w-full
        items-center gap-1.5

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
   EXPERIENCE METADATA
======================================== */

function ExperienceMetadata({
  period,
  location,
}) {
  return (
    <div
      className="
        mt-3
        flex flex-wrap
        items-center

        gap-x-5 gap-y-2

        text-xs
        leading-relaxed
        text-muted

        md:text-sm
      "
    >
      {period && (
        <span
          className="
            inline-flex
            max-w-full
            items-center gap-2
          "
        >
          <CalendarDays
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          <span className="wrap-anywhere">
            {period}
          </span>
        </span>
      )}

      {location && (
        <span
          className="
            inline-flex
            max-w-full
            items-center gap-2
          "
        >
          <MapPin
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          <span className="wrap-anywhere">
            {location}
          </span>
        </span>
      )}
    </div>
  );
}


/* ========================================
   EXPERIENCE DESCRIPTION
======================================== */

function ExperienceDescription({ description }) {
  const items = Array.isArray(description)
    ? description.filter(Boolean)
    : description
      ? [description]
      : [];

  if (!items.length) return null;

  return (
    <ul
      className="
        mt-4
        list-disc
        space-y-2
        pl-5

        text-sm
        leading-[1.8]
        text-muted

        marker:text-foreground

        md:text-base
      "
    >
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="wrap-anywhere"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}


/* ========================================
   EXPERIENCE SKILLS
======================================== */

function ExperienceSkills({ skills }) {
  if (!Array.isArray(skills) || !skills.length) {
    return null;
  }

  return (
    <ul
      aria-label="Relevant skills"
      className="
        mt-4
        flex flex-wrap
        items-center gap-2
      "
    >
      {skills.map((skill, index) => (
        <li
          key={`${skill}-${index}`}
          className="
            max-w-full
            wrap-anywhere

            rounded-sm
            bg-surface-alt

            px-3 py-1.5

            text-xs
            font-medium
            leading-relaxed
            text-muted
          "
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}


/* ========================================
   EXPERIENCE ITEM
======================================== */

function ExperienceItem({ experience }) {
  const {
    title,
    company,
    period,
    location,
    employmentType,
    current,
    desc,
    skills,
  } = experience;

  return (
    <li
      className="
        experience-entry

        grid min-w-0
        grid-cols-[56px_minmax(0,1fr)]

        items-start
        gap-4

        md:grid-cols-[64px_minmax(0,1fr)]
        md:gap-5

        lg:grid-cols-[72px_minmax(0,1fr)]
        lg:gap-6
      "
    >
      {/* Company logo */}

      <CompanyLogo
        key={`${experience.id}-${experience.logo}`}
        experience={experience}
      />


      {/* Experience information */}

      <div className="min-w-0">

        {/* Job title and status */}

        <div
          className="
            flex flex-wrap
            items-center

            gap-x-3 gap-y-2
          "
        >
          <h3
            className="
              min-w-0
              wrap-anywhere

              text-lg
              font-semibold
              leading-snug
              tracking-tight

              text-foreground

              lg:text-xl
            "
          >
            {title}
          </h3>

          {current && <CurrentEmployment />}
        </div>


        {/* Company name */}

        <p
          className="
            mt-1
            wrap-anywhere

            text-sm
            font-medium
            leading-relaxed

            text-foreground

            md:text-base
          "
        >
          {company}
        </p>


        {/* Employment type */}

        {employmentType && (
          <div className="mt-2">
            <EmploymentType type={employmentType} />
          </div>
        )}


        {/* Period and location */}

        <ExperienceMetadata
          period={period}
          location={location}
        />


        {/* Responsibilities */}

        <ExperienceDescription
          description={desc}
        />


        {/* Skills */}

        <ExperienceSkills
          skills={skills}
        />

      </div>
    </li>
  );
}


/* ========================================
   EMPTY STATE
======================================== */

function EmptyState() {
  return (
    <div
      className="
        flex min-h-[240px]
        flex-col
        items-center justify-center

        rounded-lg
        bg-surface-alt

        px-5 py-10
        text-center
      "
    >
      <FolderOpen
        size={32}
        strokeWidth={1.5}
        aria-hidden="true"
        className="text-muted"
      />

      <h3
        className="
          mt-4
          text-lg
          font-semibold
          text-foreground
        "
      >
        No experience available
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
        New experiences will appear here
        when available.
      </p>
    </div>
  );
}


/* ========================================
   EXPERIENCE TIMELINE
======================================== */

function ExperienceTimeline({
  experiences,
  category,
}) {
  const title =
    category === "professional"
      ? "Professional Experience"
      : "Organizational Experience";

  return (
    <section
      id="experience-results"
      aria-labelledby="experience-results-title"
      className="min-w-0"
    >
      <h2
        id="experience-results-title"
        className="heading-lg mb-6 md:mb-8"
      >
        {title}
      </h2>

      {experiences.length > 0 ? (
        <ol
          className="
            experience-timeline

            flex flex-col
            gap-8

            md:gap-10
            lg:gap-12
          "
        >
          {experiences.map((experience) => (
            <ExperienceItem
              key={experience.id}
              experience={experience}
            />
          ))}
        </ol>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}


/* ========================================
   EXPERIENCE PAGE
======================================== */

export default function ExperiencePage() {
  const [category, setCategory] =
    useState("professional");

  const experiences =
    category === "professional"
      ? professional
      : organizational;

  return (
    <section
      id="experience"
      aria-labelledby="experience-page-title"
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

        <ExperienceHeader />

        {/* Experience statistics */}

        <ExperienceStatistics />

        {/* Category filter */}

        <ExperienceFilter
          category={category}
          onChange={setCategory}
          total={experiences.length}
        />

        {/* Experience timeline */}

        <ExperienceTimeline
          experiences={experiences}
          category={category}
        />

      </div>
    </section>
  );
}