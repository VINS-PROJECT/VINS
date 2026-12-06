import Link from "next/link";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";


/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "Roadmap",
  description:
    "Explore the development plans and future direction of VINS Portfolio 2027.",
};


/* ========================================
   ROADMAP DATA
======================================== */

const ROADMAP = [
  {
    phase: "01",
    title: "Current Release",
    version: "v1.0.0",
    status: "In Development",
    state: "current",

    description:
      "Establishing a consistent and accessible portfolio foundation.",

    items: [
      "Portfolio Experience",
      "Projects Showcase",
      "Articles System",
      "Professional Experience",
      "Accessibility Features",
      "Developer Message",
      "Changelog",
    ],
  },

  {
    phase: "02",
    title: "Next Development",
    version: "Upcoming",
    status: "In Progress",
    state: "progress",

    description:
      "Expanding the platform through digital tracking and analytics.",

    items: [
      "Social Track Dashboard",
      "LinkedIn Growth Analytics",
      "Instagram Portfolio Archive",
      "GitHub Activity Tracker",
    ],
  },

  {
    phase: "03",
    title: "Future Vision",
    version: "Future",
    status: "Research",
    state: "research",

    description:
      "Exploring new possibilities for a connected personal digital ecosystem.",

    items: [
      "VINS+ Personal Ecosystem",
      "AI Assistant Integration",
      "Public Digital Profile",
      "Creative Management System",
    ],
  },
];


/* ========================================
   PAGE HEADER
======================================== */

function RoadmapHeader() {
  return (
    <header className="mb-8 md:mb-10">

      <h1
        id="roadmap-title"
        className="display text-foreground"
      >
        Roadmap
      </h1>

      <p
        className="
          mt-3 max-w-[75ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        The direction, upcoming improvements,
        and future development of VINS Portfolio.
      </p>

    </header>
  );
}


/* ========================================
   ROADMAP MILESTONE
======================================== */

function RoadmapMilestone({ milestone }) {
  const isCurrent = milestone.state === "current";

  return (
    <li
      data-state={milestone.state}
      className="roadmap-milestone"
    >

      {/* Timeline node */}

      <div
        className="roadmap-node"
        aria-hidden="true"
      >
        <span className="roadmap-dot" />
      </div>


      {/* Milestone content */}

      <div
        className={`
          roadmap-content

          min-w-0
          rounded-lg

          p-5
          md:p-6

          ${
            isCurrent
              ? "bg-brand-soft"
              : "bg-surface-alt"
          }
        `}
      >

        {/* Phase and status */}

        <div
          className="
            flex flex-wrap
            items-center justify-between
            gap-x-3 gap-y-1
          "
        >
          <span
            className="
              text-xs
              font-medium
              tabular-nums
              text-muted
            "
          >
            Phase {milestone.phase}
          </span>

          <span
            className={`
              text-xs
              font-medium
              leading-relaxed

              ${
                isCurrent
                  ? "text-brand-ink"
                  : "text-muted"
              }
            `}
          >
            {milestone.status}
          </span>
        </div>


        {/* Version */}

        <p
          className="
            mt-4

            text-sm
            font-medium
            tabular-nums

            text-muted
          "
        >
          {milestone.version}
        </p>


        {/* Milestone title */}

        <h3
          className="
            mt-1
            wrap-anywhere

            text-xl
            font-semibold
            leading-snug
            tracking-tight

            text-foreground
          "
        >
          {milestone.title}
        </h3>


        {/* Description */}

        <p
          className="
            mt-3

            text-sm
            leading-relaxed
            text-muted
          "
        >
          {milestone.description}
        </p>


        {/* Development items */}

        <ul className="mt-5 space-y-3">
          {milestone.items.map((item) => (
            <li
              key={item}
              className="
                flex min-w-0
                items-start gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  mt-[0.55em]

                  size-[5px]
                  shrink-0

                  rounded-full
                  bg-foreground
                "
              />

              <span
                className="
                  min-w-0
                  wrap-anywhere

                  text-sm
                  leading-relaxed
                  text-muted
                "
              >
                {item}
              </span>
            </li>
          ))}
        </ul>

      </div>

    </li>
  );
}


/* ========================================
   ROADMAP LEGEND
======================================== */

function RoadmapLegend() {
  const legend = [
    {
      label: "Current phase",
      state: "current",
    },
    {
      label: "In progress",
      state: "progress",
    },
    {
      label: "Research",
      state: "research",
    },
  ];

  return (
    <ul
      aria-label="Roadmap status legend"
      className="
        mt-7

        flex flex-wrap
        items-center justify-center

        gap-x-6 gap-y-3

        md:mt-9
      "
    >
      {legend.map((item) => (
        <li
          key={item.state}
          className="
            inline-flex
            items-center gap-2

            text-xs
            leading-relaxed
            text-muted
          "
        >
          <span
            data-state={item.state}
            aria-hidden="true"
            className="roadmap-legend-dot"
          />

          {item.label}
        </li>
      ))}
    </ul>
  );
}


/* ========================================
   ROADMAP TIMELINE
======================================== */

function RoadmapTimeline() {
  return (
    <section
      aria-labelledby="development-roadmap-title"
      className="min-w-0"
    >

      <div className="mb-6 md:mb-8">
        <h2
          id="development-roadmap-title"
          className="heading-lg"
        >
          Development Roadmap
        </h2>

        <p
          className="
            mt-2

            text-sm
            leading-relaxed
            text-muted
          "
        >
          Three phases of development and
          long-term exploration.
        </p>
      </div>


      {/* Timeline */}

      <ol
        role="list"
        className="roadmap-timeline"
      >
        {ROADMAP.map((milestone) => (
          <RoadmapMilestone
            key={milestone.phase}
            milestone={milestone}
          />
        ))}
      </ol>


      <RoadmapLegend />

    </section>
  );
}


/* ========================================
   DEVELOPMENT NOTE
======================================== */

function DevelopmentNote() {
  return (
    <section
      aria-labelledby="development-note-title"
      className="
        mt-10

        md:mt-12
        lg:mt-14
      "
    >

      <h2
        id="development-note-title"
        className="heading-lg"
      >
        Continuous Improvement
      </h2>

      <p
        className="
          mt-3
          max-w-[85ch]

          text-base
          leading-[1.8]
          text-muted
        "
      >
        VINS Portfolio will continue evolving through
        design, engineering, creativity, and technology
        exploration.
      </p>

      <p
        className="
          mt-3
          max-w-[85ch]

          text-sm
          leading-relaxed
          text-muted
        "
      >
        Roadmap priorities and planned features may
        change throughout the development process.
      </p>


      <Link
        href="/changelog"
        className="
          mt-4

          inline-flex min-h-[44px]
          items-center gap-2

          text-sm
          font-medium
          text-foreground

          underline-offset-4
          hover:underline
        "
      >
        View changelog

        <ArrowUpRight
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />
      </Link>

    </section>
  );
}


/* ========================================
   ROADMAP PAGE
======================================== */

export default function RoadmapPage() {
  return (
    <section
      aria-labelledby="roadmap-title"
      className="
        roadmap-page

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

        <RoadmapHeader />

        <RoadmapTimeline />

        <DevelopmentNote />

      </div>
    </section>
  );
}