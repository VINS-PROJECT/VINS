import Link from "next/link";

import {
  Accessibility,
  Type,
  Contrast,
  Underline,
  AlignLeft,
  Focus,
  Pause,
  ArrowUpRight,
} from "lucide-react";

/* ========================================
   METADATA
======================================== */

export const metadata = {
  title: "Accessibility",

  description:
    "Learn about the accessibility commitment, available features, and ongoing improvements of VINS Portfolio 2027.",

  alternates: {
    canonical: "https://kvins.web.id/accessibility",
  },
};

/* ========================================
   ACCESSIBILITY FEATURES
======================================== */

const features = [
  {
    icon: Type,
    title: "Text Size",
    description:
      "Adjust text size according to your reading preferences.",
  },
  {
    icon: Contrast,
    title: "High Contrast",
    description:
      "Improve visual distinction between text and background elements.",
  },
  {
    icon: Underline,
    title: "Highlight Links",
    description:
      "Make interactive links easier to identify throughout the website.",
  },
  {
    icon: Pause,
    title: "Reduce Motion",
    description:
      "Reduce animations and transitions for a more comfortable browsing experience.",
  },
  {
    icon: AlignLeft,
    title: "Text Spacing",
    description:
      "Adjust spacing between letters, words, and lines to improve readability.",
  },
  {
    icon: Focus,
    title: "Enhanced Focus",
    description:
      "Make keyboard focus indicators more visible when navigating the website.",
  },
];

/* ========================================
   TABLE OF CONTENTS
======================================== */

const contents = [
  {
    id: "commitment",
    title: "Our Commitment",
  },
  {
    id: "features",
    title: "Accessibility Features",
  },
  {
    id: "standards",
    title: "Accessibility Standards",
  },
  {
    id: "compatibility",
    title: "Browser Compatibility",
  },
  {
    id: "preferences",
    title: "Accessibility Preferences",
  },
  {
    id: "limitations",
    title: "Known Limitations",
  },
  {
    id: "improvements",
    title: "Continuous Improvement",
  },
  {
    id: "feedback",
    title: "Feedback & Support",
  },
];

/* ========================================
   SECTION COMPONENT
======================================== */

function StatementSection({
  id,
  title,
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 space-y-4"
    >
      <h2
        id={`${id}-title`}
        className="text-xl font-semibold tracking-tight md:text-2xl"
      >
        {title}
      </h2>

      <div className="space-y-4 text-sm leading-relaxed text-muted md:text-base">
        {children}
      </div>
    </section>
  );
}

/* ========================================
   MAIN PAGE
======================================== */

export default function AccessibilityPage() {
  return (
    <div className="bg-background text-foreground">

      {/* HEADER */}

      <section className="py-8 md:py-10 lg:py-12">
        <div className="container-main">

          <div
            className="
              mb-5 flex size-12
              items-center justify-center
              rounded-xl bg-brand-soft
              text-brand-ink
            "
          >
            <Accessibility
              size={25}
              aria-hidden="true"
            />
          </div>

          <h1 className="display">
            Accessibility Statement
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
            VINS Portfolio 2027 is committed to creating
            an inclusive digital experience that is
            accessible, comfortable, and usable for
            everyone.
          </p>

          <p className="mt-4 text-xs text-muted">
            Last updated: December 10, 2026
          </p>

        </div>
      </section>

      {/* CONTENT */}

      <section className="pb-12 md:pb-16">
        <div className="container-main">

          <div
            className="
              grid items-start gap-10
              lg:grid-cols-[240px_minmax(0,1fr)]
              lg:gap-14
            "
          >

            {/* TABLE OF CONTENTS */}

            <aside className="lg:sticky lg:top-28">
              <nav aria-label="Table of contents">

                <h2 className="mb-4 text-sm font-semibold">
                  On this page
                </h2>

                <ul className="space-y-1">
                  {contents.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="
                          flex items-start gap-3
                          rounded-md px-3 py-2.5
                          text-sm text-muted
                          transition-colors
                          hover:bg-surface-alt
                          hover:text-foreground
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                        "
                      >
                        <span
                          className="text-xs tabular-nums"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>

              </nav>
            </aside>

            {/* MAIN STATEMENT */}

            <article className="min-w-0 space-y-10 md:space-y-12">

              {/* 01. COMMITMENT */}

              <StatementSection
                id="commitment"
                title="01. Our Commitment"
              >
                <p>
                  Accessibility is an important part
                  of the design and development of
                  VINS Portfolio 2027.
                </p>

                <p>
                  The platform aims to provide an
                  experience that accommodates different
                  abilities, devices, browsing preferences,
                  and methods of interaction.
                </p>

                <p>
                  Accessibility considerations include
                  readable typography, responsive layouts,
                  keyboard navigation, meaningful content
                  structure, and visible interaction states.
                </p>
              </StatementSection>

              {/* 02. FEATURES */}

              <StatementSection
                id="features"
                title="02. Accessibility Features"
              >
                <p>
                  The accessibility menu provides
                  customization options that allow
                  visitors to adjust their browsing
                  experience.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                  {features.map((feature) => {
                    const Icon = feature.icon;

                    return (
                      <div
                        key={feature.title}
                        className="
                          rounded-xl
                          bg-surface-alt
                          p-5
                        "
                      >
                        <Icon
                          size={22}
                          className="mb-4 text-foreground"
                          aria-hidden="true"
                        />

                        <h3 className="mb-2 text-sm font-semibold text-foreground">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-muted">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}

                </div>

                <p>
                  These options can be accessed through
                  the floating accessibility button and
                  reset whenever needed.
                </p>
              </StatementSection>

              {/* 03. STANDARDS */}

              <StatementSection
                id="standards"
                title="03. Accessibility Standards"
              >
                <p>
                  VINS aims to improve accessibility
                  in accordance with the Web Content
                  Accessibility Guidelines (WCAG) 2.2,
                  Level AA.
                </p>

                <p>
                  Development focuses on the four
                  accessibility principles: perceivable,
                  operable, understandable, and robust.
                </p>

                <p>
                  Full WCAG conformance has not yet
                  been independently verified. Accessibility
                  improvements remain part of the
                  platform&apos;s ongoing development.
                </p>

                <a
                  href="https://www.w3.org/TR/WCAG22/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center
                    gap-2 text-sm font-medium
                    text-foreground underline
                    underline-offset-4
                  "
                >
                  View WCAG 2.2 Guidelines

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />

                  <span className="sr-only">
                    (opens in a new tab)
                  </span>
                </a>
              </StatementSection>

              {/* 04. COMPATIBILITY */}

              <StatementSection
                id="compatibility"
                title="04. Browser Compatibility"
              >
                <p>
                  The website is designed for modern
                  web browsers, including Google Chrome,
                  Microsoft Edge, Mozilla Firefox,
                  and Safari.
                </p>

                <p>
                  Responsive layouts are intended to
                  support desktop computers, laptops,
                  tablets, and mobile devices.
                </p>

                <p>
                  Compatibility may vary depending on
                  browser versions, operating systems,
                  and assistive technologies.
                </p>
              </StatementSection>

              {/* 05. PREFERENCES */}

              <StatementSection
                id="preferences"
                title="05. Accessibility Preferences"
              >
                <p>
                  Accessibility preferences are stored
                  locally in the visitor&apos;s browser
                  so that selected settings can be
                  retained between visits.
                </p>

                <p>
                  Visitors can restore the default
                  experience using the reset option
                  in the accessibility menu.
                </p>

                <p>
                  For additional information about
                  data handling, please refer to the
                  platform&apos;s{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>.
                </p>
              </StatementSection>

              {/* 06. LIMITATIONS */}

              <StatementSection
                id="limitations"
                title="06. Known Limitations"
              >
                <p>
                  Some content or external services
                  may not provide the same level of
                  accessibility as the main platform.
                </p>

                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Embedded PDF documents and
                    document viewers.
                  </li>

                  <li>
                    External websites and
                    third-party services.
                  </li>

                  <li>
                    Older visual content and
                    project documentation.
                  </li>

                  <li>
                    Compatibility with certain
                    assistive technologies.
                  </li>

                  <li>
                    Temporary challenges presented
                    by network security services.
                  </li>
                </ul>

                <p>
                  These areas will continue to be
                  reviewed as the platform evolves.
                </p>
              </StatementSection>

              {/* 07. IMPROVEMENTS */}

              <StatementSection
                id="improvements"
                title="07. Continuous Improvement"
              >
                <p>
                  Accessibility is an ongoing process
                  rather than a one-time implementation.
                </p>

                <p>
                  Future improvements may include
                  accessibility testing, keyboard
                  navigation refinement, semantic
                  structure improvements, and better
                  compatibility with assistive
                  technologies.
                </p>

                <Link
                  href="/roadmap"
                  className="
                    inline-flex items-center
                    gap-2 text-sm font-medium
                    text-foreground underline
                    underline-offset-4
                  "
                >
                  View Development Roadmap

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </Link>
              </StatementSection>

              {/* 08. FEEDBACK */}

              <StatementSection
                id="feedback"
                title="08. Feedback & Support"
              >
                <p>
                  Visitors are encouraged to report
                  accessibility issues, navigation
                  difficulties, or suggestions for
                  improving the website.
                </p>

                <p>
                  When reporting an issue, please include
                  the affected page, the problem encountered,
                  and relevant browser or device information
                  if available.
                </p>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="
                      btn btn-primary
                      inline-flex items-center
                      justify-center gap-2
                    "
                  >
                    Send Accessibility Feedback

                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </StatementSection>

            </article>
          </div>
        </div>
      </section>
    </div>
  );
}