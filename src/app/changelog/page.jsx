import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  History,
} from "lucide-react";

import Link from "next/link";


/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "Changelog",
  description:
    "Release notes, improvements, and development history of VINS Portfolio.",
};


/* ========================================
   CURRENT VERSION
======================================== */

const CURRENT_RELEASE = {
  version: "1.0.1",
  name: "VINS Portfolio 2027 — Security & Infrastructure Update",
  date: null,
  description:
    "A maintenance update focused on infrastructure security, DNS reliability, SEO, and fixes to the portfolio experience.",
  groups: [
    {
      type: "Added",
      changes: [
        "Integrated Cloudflare DNS and reverse proxy services while retaining Netlify hosting.",
        "Added Cloudflare Universal SSL and DNSSEC configuration.",
        "Added Cloudflare custom security rules and rate limiting configuration.",
        "Configured bot protection and AI crawler preferences.",
        "Added a dedicated Accessibility Statement route.",
        "Added a dynamic XML sitemap for public pages, project details, and articles.",
        "Added a robots.txt configuration with a sitemap reference.",
      ],
    },
    {
      type: "Improved",
      changes: [
        "Updated organizational experience data to reflect the selected organizations.",
        "Updated and aligned React-PDF and PDF.js package versions.",
        "Modernized the ESLint configuration for Next.js 16.",
        "Prepared GitHub Actions configuration for automated dependency, lint, and build checks.",
        "Configured caching preferences to preserve Next.js and Netlify page handling.",
      ],
    },
    {
      type: "Fixed",
      changes: [
        "Resolved the redirect loop associated with the previous Netlify rate limiting configuration.",
        "Restored the missing accessibility route in the local production build.",
        "Resolved the missing sitemap route in the local production build.",
        "Resolved reported ESLint errors and warnings in the PDF preview configuration.",
      ],
    },
    {
      type: "Changed",
      changes: [
        "Migrated authoritative DNS management from Netlify DNS to Cloudflare.",
        "Moved network-level rate limiting configuration from Netlify to Cloudflare.",
        "Enabled Cloudflare proxying for the root domain and www subdomain.",
      ],
    },
    {
      type: "Security",
      changes: [
        "Validated DNSSEC responses using Cloudflare and Google public DNS resolvers.",
        "Verified HTTPS access and canonical redirects without redirect loops.",
        "Verified HTTP security headers on the production homepage.",
        "Retained Content Security Policy in Report-Only mode pending compatibility testing and enforcement.",
      ],
    },
  ],
};


const PREVIOUS_RELEASE = {
  version: "1.0.0",

  name: "VINS Portfolio 2027",

  date: null,

  description:
    "A redesigned personal portfolio focused on simplicity, accessibility, performance, and a consistent digital experience.",

  groups: [
    {
      type: "Added",

      changes: [
        "Introduced a global accessibility menu.",
        "Added adjustable text size and high contrast preferences.",
        "Added text spacing, link highlighting, and enhanced keyboard focus.",
        "Added a dedicated Accessibility Statement page.",
        "Introduced a dedicated professional and organizational Experience page.",
        "Added education, expertise, and achievements sections to the About page.",
        "Added category filters and expandable certification results.",
        "Initially configured network-level rate limiting through Netlify (superseded in v1.0.1).",
        "Configured HTTP security headers and a Content Security Policy.",
      ],
    },

    {
      type: "Improved",

      changes: [
        "Redesigned the homepage with a cleaner visual hierarchy.",
        "Updated project galleries and project detail pages.",
        "Improved article browsing and reading layouts.",
        "Updated fullscreen project gallery navigation.",
        "Improved responsive layouts across desktop, tablet, and mobile.",
        "Standardized typography, spacing, colors, and component styling.",
        "Aligned page content with a consistent global container.",
        "Centralized professional and organizational experience data.",
        "Improved software dependency security and compatibility.",
        "Improved PDF rendering dependency management.",
        "Improved hosting and domain account security.",
      ],
    },

    {
      type: "Changed",

      changes: [
        "Rebranded the website to VINS Portfolio 2027.",
        "Introduced a new versioning cycle starting from version 1.0.0.",
        "Adopted a primarily black and white visual identity with subtle gold accents.",
        "Redesigned the footer with a solid black background.",
        "Updated the About page to a professional profile without a portrait.",
        "Replaced the changelog table with an editorial release notes layout.",
      ],
    },

    {
      type: "Removed",

      changes: [
        "Removed unnecessary decorative elements.",
        "Removed excessive borders, shadows, and gradients.",
        "Removed redundant calls to action.",
        "Reduced nonessential animations and visual effects.",
        "Removed the unused Nodemailer dependency.",
        "Removed known vulnerable dependency versions identified during the security audit.",
      ],
    },

    {
      type: "Security",

      changes: [
        "Resolved all five vulnerabilities identified in the initial npm audit.",
        "Achieved zero reported vulnerabilities across production and development dependencies.",
        "Initially configured rate limiting at 300 requests per 60 seconds per IP and domain (later removed).",
      ],
    },
  ],
};


/* ========================================
   PREVIOUS RELEASES
======================================== */

const ARCHIVED_RELEASES = [
  PREVIOUS_RELEASE,
  {
    version: "5.0.0",

    date: "2026-07-05",

    groups: [
      {
        type: "Changed",
        changes: [
          "Released VINS Digital Experience redesign.",
          "Implemented clean enterprise design system.",
        ],
      },
      {
        type: "Improved",
        changes: [
          "Improved performance and page structure.",
        ],
      },
    ],
  },

  {
    version: "4.2.0",

    date: "2026-05-20",

    groups: [
      {
        type: "Added",
        changes: [
          "Added article management experience.",
        ],
      },
      {
        type: "Improved",
        changes: [
          "Improved portfolio case study layout.",
        ],
      },
    ],
  },

  {
    version: "3.0.1",

    date: "2026-02-09",

    groups: [
      {
        type: "Fixed",
        changes: [
          "Fixed responsive issues on mobile devices.",
          "Fixed minor interface bugs.",
        ],
      },
    ],
  },

  {
    version: "3.0.0",

    date: "2026-02-07",

    groups: [
      {
        type: "Added",
        changes: [
          "Introduced VINS+ ecosystem concept.",
        ],
      },
      {
        type: "Improved",
        changes: [
          "Updated navigation and project pages.",
        ],
      },
      {
        type: "Fixed",
        changes: [
          "Fixed project detail rendering issues.",
        ],
      },
    ],
  },

  {
    version: "1.0.0",

    date: "2025-12-06",

    groups: [
      {
        type: "Added",
        changes: [
          "Initial portfolio release.",
        ],
      },
    ],
  },
];


/* ========================================
   UTILITIES
======================================== */

function formatDate(date) {
  if (!date) return null;

  const value = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(value.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}


function countChanges(release) {
  return release.groups.reduce(
    (total, group) =>
      total + group.changes.length,
    0
  );
}


/* ========================================
   PAGE HEADER
======================================== */

function ChangelogHeader() {
  return (
    <header className="mb-6 md:mb-8">

      <h1
        id="changelog-title"
        className="display text-foreground"
      >
        Changelog
      </h1>

      <p
        className="
          mt-3 max-w-[65ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        Release notes, improvements, and
        development history of VINS Portfolio.
      </p>

    </header>
  );
}


/* ========================================
   RELEASE DATE
======================================== */

function ReleaseDate({ date, archived = false }) {
  const formattedDate = formatDate(date);

  if (!formattedDate) {
    return (
      <span
        className="
          text-sm
          leading-relaxed
          text-muted
        "
      >
        {archived ? "Release date not recorded" : "In development"}
      </span>
    );
  }

  return (
    <span
      className="
        inline-flex items-center gap-2

        text-sm
        leading-relaxed
        text-muted
      "
    >
      <CalendarDays
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />

      <time dateTime={date}>
        {formattedDate}
      </time>
    </span>
  );
}


/* ========================================
   CURRENT VERSION OVERVIEW
======================================== */

function VersionOverview() {
  const totalChanges =
    countChanges(CURRENT_RELEASE);

  return (
    <section
      aria-labelledby="current-version-title"
      className="
        rounded-lg
        bg-surface-alt

        p-5
        md:p-6
        lg:p-8
      "
    >
      <div
        className="
          changelog-overview

          grid min-w-0
          grid-cols-1

          gap-6
          md:grid-cols-3
          md:gap-8
        "
      >

        {/* Current version */}

        <div className="min-w-0">

          <h2
            id="current-version-title"
            className="
              text-sm
              font-medium
              text-muted
            "
          >
            Current Version
          </h2>

          <p
            className="
              mt-2

              text-[2rem]
              font-semibold
              leading-tight
              tracking-tight
              tabular-nums

              text-foreground

              md:text-[2.5rem]
            "
          >
            {CURRENT_RELEASE.version}
          </p>

          <p
            className="
              mt-2
              wrap-anywhere

              text-sm
              font-medium
              text-muted
            "
          >
            {CURRENT_RELEASE.name}
          </p>

        </div>


        {/* Release status */}

        <div className="min-w-0">

          <p
            className="
              text-sm
              font-medium
              text-muted
            "
          >
            Release Status
          </p>

          <p
            className="
              mt-3

              text-lg
              font-semibold
              leading-snug
              text-foreground
            "
          >
            {CURRENT_RELEASE.date
              ? "Released"
              : "In Development"}
          </p>

          <p className="mt-2 text-sm text-muted">
            {CURRENT_RELEASE.date
              ? formatDate(CURRENT_RELEASE.date)
              : "Release date to be announced"}
          </p>

        </div>


        {/* Total changes */}

        <div className="min-w-0">

          <p
            className="
              text-sm
              font-medium
              text-muted
            "
          >
            Release Changes
          </p>

          <p
            className="
              mt-2

              text-[2rem]
              font-semibold
              leading-tight
              tracking-tight
              tabular-nums

              text-foreground

              md:text-[2.5rem]
            "
          >
            {totalChanges}
          </p>

          <p className="mt-2 text-sm text-muted">
            Across {CURRENT_RELEASE.groups.length} categories
          </p>

        </div>

      </div>
    </section>
  );
}


/* ========================================
   CHANGE GROUP
======================================== */

function ChangeGroup({ group }) {
  return (
    <div className="min-w-0">

      <h4
        className="
          text-base
          font-semibold
          leading-relaxed
          text-foreground
        "
      >
        {group.type}
      </h4>

      <ul
        className="
          mt-3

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
        {group.changes.map((change, index) => (
          <li
            key={index}
            className="wrap-anywhere"
          >
            {change}
          </li>
        ))}
      </ul>

    </div>
  );
}


/* ========================================
   RELEASE ENTRY
======================================== */

function ReleaseEntry({ release, archived = false }) {
  const totalChanges = countChanges(release);

  return (
    <li
      className="
        changelog-entry

        grid min-w-0
        grid-cols-1

        gap-5

        md:grid-cols-[200px_minmax(0,1fr)]
        md:gap-8

        lg:grid-cols-[240px_minmax(0,1fr)]
        lg:gap-10
      "
    >

      {/* Release information */}

      <div className="min-w-0">

        <h3
          className="
            text-xl
            font-semibold
            tracking-tight
            tabular-nums

            text-foreground

            md:text-2xl
          "
        >
          v{release.version}
        </h3>

        <div className="mt-2">
          <ReleaseDate date={release.date} archived={archived} />
        </div>

        <p
          className="
            mt-2

            text-xs
            tabular-nums
            text-muted
          "
        >
          {totalChanges}{" "}
          {totalChanges === 1
            ? "change"
            : "changes"}
        </p>

      </div>


      {/* Release content */}

      <div className="min-w-0">

        {release.name && (
          <p
            className="
              text-xl
              font-semibold
              leading-snug
              tracking-tight
              text-foreground
            "
          >
            {release.name}
          </p>
        )}

        {release.description && (
          <p
            className="
              mt-3
              max-w-[85ch]

              text-base
              leading-[1.8]
              text-muted
            "
          >
            {release.description}
          </p>
        )}

        <div
          className={`
            flex flex-col gap-6
            md:gap-7

            ${
              release.name ||
              release.description
                ? "mt-6"
                : ""
            }
          `}
        >
          {release.groups.map((group) => (
            <ChangeGroup
              key={group.type}
              group={group}
            />
          ))}
        </div>

      </div>

    </li>
  );
}


/* ========================================
   RELEASE NOTES SECTION
======================================== */

function ReleaseNotes() {
  return (
    <section
      aria-labelledby="release-notes-title"
      className="
        mt-10
        md:mt-12
        lg:mt-14
      "
    >

      <div className="mb-6 md:mb-8">

        <h2
          id="release-notes-title"
          className="heading-lg"
        >
          Release Notes
        </h2>

        <p
          className="
            mt-2

            text-sm
            leading-relaxed
            text-muted
          "
        >
          {CURRENT_RELEASE.date
            ? "Changes included in the current release."
            : "Changes included in the upcoming portfolio release."}
        </p>

      </div>


      <ol>
        <ReleaseEntry
          release={CURRENT_RELEASE}
        />
      </ol>

    </section>
  );
}


/* ========================================
   ARCHIVED RELEASES
======================================== */

function ArchivedReleases() {
  const totalChanges = ARCHIVED_RELEASES.reduce(
    (total, release) =>
      total + countChanges(release),
    0
  );

  return (
    <section
      aria-labelledby="archive-title"
      className="
        mt-10
        md:mt-12
        lg:mt-14
      "
    >

      <h2
        id="archive-title"
        className="heading-lg"
      >
        Previous Releases
      </h2>

      <p
        className="
          mt-2

          text-sm
          leading-relaxed
          text-muted

          md:text-base
        "
      >
        An archive of previous VINS Portfolio releases and earlier portfolio generations.
      </p>


      {/* Native expandable archive */}

      <details className="group mt-5">

        <summary
          className="
            flex min-w-0
            cursor-pointer
            list-none

            items-center gap-3

            rounded-lg
            bg-surface-alt

            p-4
            md:p-5

            [&::-webkit-details-marker]:hidden

            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-foreground
          "
        >

          <History
            size={22}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-foreground"
          />

          <div className="min-w-0 flex-1">

            <span
              className="
                block
                text-sm
                font-semibold
                text-foreground
              "
            >
              Archived Release History
            </span>

            <span
              className="
                mt-1 block

                text-xs
                leading-relaxed
                text-muted
              "
            >
              {ARCHIVED_RELEASES.length} releases
              {" · "}
              {totalChanges} changes
            </span>

          </div>

          <ChevronDown
            size={19}
            strokeWidth={1.75}
            aria-hidden="true"
            className="
              shrink-0

              motion-safe:transition-transform
              motion-safe:duration-200

              group-open:rotate-180
            "
          />

        </summary>


        {/* Archived entries */}

        <ol
          className="
            mt-8

            flex flex-col
            gap-8

            md:gap-10
            lg:gap-12
          "
        >
          {ARCHIVED_RELEASES.map((release) => (
            <ReleaseEntry
              key={`${release.version}-${release.date}`}
              release={release}
              archived
            />
          ))}
        </ol>

      </details>

    </section>
  );
}


/* ========================================
   BOTTOM NAVIGATION
======================================== */

function ChangelogNavigation() {
  return (
    <div
      className="
        mt-10

        flex flex-wrap
        items-center justify-between

        gap-x-4 gap-y-2

        md:mt-12
        lg:mt-14
      "
    >

      <p
        className="
          text-xs
          leading-relaxed
          text-muted
        "
      >
        VINS Portfolio 2027
        {" · "}
        Version {CURRENT_RELEASE.version}
      </p>


      <Link
        href="/roadmap"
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
        View roadmap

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
   CHANGELOG PAGE
======================================== */

export default function ChangelogPage() {
  return (
    <section
      aria-labelledby="changelog-title"
      className="
        changelog-page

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

        <ChangelogHeader />


        {/* Current version information */}

        <VersionOverview />


        {/* Current release notes */}

        <ReleaseNotes />


        {/* Previous portfolio generations */}

        <ArchivedReleases />


        {/* Navigation */}

        <ChangelogNavigation />

      </div>
    </section>
  );
}