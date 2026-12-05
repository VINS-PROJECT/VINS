
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Scale,
  Printer,
  Menu,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";

const LAST_UPDATED = null;

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Welcome to AUREN, a personal digital portfolio created to showcase professional experiences, projects, articles, and creative technology development.",
      "These Terms of Use describe the conditions for accessing, browsing, and interacting with this website.",
      "Please read these terms carefully before using the website. If you do not agree with these terms, you may discontinue using the website.",
    ],
  },
  {
    id: "use-of-platform",
    title: "Use of Platform",
    paragraphs: [
      "AUREN is designed as a personal portfolio and informational platform that presents work across design, technology, development, and data analytics.",
      "Visitors may browse the website, explore portfolio projects, read articles, view professional information, and use the available contact channels.",
      "Unless explicitly stated otherwise, the content presented on this website is intended for informational, educational, and professional purposes.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    paragraphs: [
      "Visitors are expected to use AUREN responsibly, respect applicable laws, and avoid activities that interfere with the website or the rights of others.",
      "When accessing this website, you must not:",
    ],
    items: [
      "Use the website for unlawful or fraudulent purposes.",
      "Attempt to gain unauthorized access to website infrastructure or restricted resources.",
      "Introduce malicious software or intentionally disrupt website functionality.",
      "Misrepresent the ownership or authorship of portfolio content.",
      "Collect personal information from the website for unauthorized or harmful purposes.",
      "Use the contact form or communication channels to distribute spam, abusive messages, or misleading information.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "Original designs, branding elements, written content, interfaces, and creative works presented on AUREN are protected by applicable intellectual property laws where relevant.",
      "Ownership of third-party logos, trademarks, software, images, and other materials remains with their respective owners.",
      "The appearance of a third-party brand or organization on this website does not necessarily indicate sponsorship, endorsement, or an official partnership.",
      "You may reference publicly available content with appropriate attribution, subject to applicable laws and licensing conditions.",
      "Commercial reproduction, redistribution, or modification of protected materials may require prior permission from the relevant rights holder.",
    ],
    groups: [
      {
        title: "Open-source materials",
        description:
          "Projects or source code released under an open-source license remain governed by their respective license terms.",
      },
      {
        title: "Third-party assets",
        description:
          "Third-party materials are subject to their respective ownership rights and licensing requirements.",
      },
    ],
  },
  {
    id: "projects-and-content",
    title: "Projects & Content",
    paragraphs: [
      "Portfolio projects, case studies, prototypes, and articles are presented to demonstrate professional skills, creative approaches, and development progress.",
      "Some projects may represent independent experiments, academic work, design concepts, technical assessments, or prototypes rather than commercially released products.",
      "Project descriptions and technical specifications may change as work evolves or additional information becomes available.",
      "The availability of a project on this website does not automatically grant permission to reuse its source code, designs, or associated materials.",
    ],
  },
  {
    id: "external-links",
    title: "External Links",
    paragraphs: [
      "AUREN may contain links to third-party websites and services, including GitHub, LinkedIn, Instagram, educational platforms, and document hosting providers.",
      "These external platforms operate independently and are governed by their own terms of use and privacy policies.",
      "AUREN does not control the availability, content, or information handling practices of external websites.",
      "Visitors should review the applicable terms and policies before interacting with external services.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    paragraphs: [
      "AUREN and its content are provided for general informational and portfolio purposes.",
      "While reasonable efforts may be made to maintain accurate and relevant information, the website may contain outdated information, technical errors, or incomplete materials.",
      "The website is provided on an as-is and as-available basis to the extent permitted by applicable law.",
      "Nothing presented on this website should be interpreted as a guarantee of professional outcomes, product performance, or uninterrupted availability.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, the website owner is not responsible for losses arising from reliance on general informational content, temporary website interruptions, or the independent actions of third-party services.",
      "Visitors are responsible for evaluating whether information, examples, or resources presented on the website are suitable for their intended purposes.",
      "Nothing in these terms excludes or restricts rights or responsibilities that cannot lawfully be excluded or restricted.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy & Information",
    paragraphs: [
      "Information handling practices associated with AUREN are described separately in the Privacy Policy.",
      "Visitors are encouraged to review the Privacy Policy to understand how information may be processed when accessing the website or using its communication channels.",
    ],
  },
  {
    id: "website-availability",
    title: "Website Availability",
    paragraphs: [
      "AUREN may undergo maintenance, redesigns, technical improvements, or infrastructure changes that temporarily affect website accessibility.",
      "Individual features, articles, project pages, and external resources may be modified, replaced, or removed over time.",
      "Continuous or uninterrupted access to the website is not guaranteed.",
    ],
  },
  {
    id: "future-updates",
    title: "Changes to These Terms",
    paragraphs: [
      "These Terms of Use may be revised as AUREN evolves through design improvements, new features, technical development, or changes in applicable requirements.",
      "The latest version of these terms will be published on this page with its corresponding revision date.",
      "Visitors are encouraged to review these terms periodically to remain informed about relevant changes.",
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    paragraphs: [
      "If you have questions regarding these Terms of Use, intellectual property, content permissions, or other matters related to AUREN, please use the available contact channels.",
    ],
  },
];

export default function TermsPage() {
  const [activeSection, setActiveSection] =
    useState("introduction");

  const [mobileMenu, setMobileMenu] =
    useState(false);

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const navbarHeight =
        parseFloat(
          getComputedStyle(document.documentElement)
            .getPropertyValue("--navbar-height")
        ) || 76;

      const offset = navbarHeight + 40;

      let current = sections[0].id;

      for (const section of sections) {
        const element = document.getElementById(section.id);

        if (
          element &&
          element.getBoundingClientRect().top <= offset
        ) {
          current = section.id;
        }
      }

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      if (reachedBottom) {
        current = sections[sections.length - 1].id;
      }

      setActiveSection(current);
    }

    function handleScroll() {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  function navigateToSection(id) {
    setActiveSection(id);
    setMobileMenu(false);
  }

  return (
    <main
      id="terms-top"
      className="
        section-space bg-white font-sans
        text-[var(--color-foreground)]
        print:py-0
      "
    >
      <div className="container-main">
        <div
          className="
            mb-10 flex flex-wrap
            items-center justify-between gap-4
            border-b border-[var(--color-border)]
            pb-6 print:hidden
          "
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="
                text-xl font-semibold
                tracking-tight
                text-[var(--color-brand-ink)]
              "
            >
              AUREN.
            </Link>

            <span
              aria-hidden="true"
              className="h-5 w-px bg-[var(--color-border)]"
            />

            <span className="text-sm text-muted">
              Privacy & Terms
            </span>
          </div>

          <nav
            aria-label="Legal navigation"
            className="flex items-center gap-5"
          >
            <Link
              href="/privacy"
              className="
                text-sm text-muted
                transition-colors
                hover:text-[var(--color-brand-ink)]
              "
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              aria-current="page"
              className="
                text-sm font-semibold
                text-[var(--color-brand-ink)]
              "
            >
              Terms of Use
            </Link>
          </nav>
        </div>

        <div
          className="
            grid items-start gap-10
            lg:grid-cols-[240px_minmax(0,1fr)]
            lg:gap-16 xl:gap-20
            print:block
          "
        >
          <aside
            className="
              hidden min-w-0
              lg:sticky lg:block
              lg:top-[calc(var(--navbar-height)_+_24px)]
              print:hidden
            "
          >
            <nav
              aria-label="Terms of use contents"
              className="
                max-h-[calc(100svh_-_var(--navbar-height)_-_48px)]
                overflow-y-auto pr-4
              "
            >
              <h2 className="mb-5 text-sm font-semibold">
                Contents
              </h2>

              <ul className="flex flex-col gap-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() =>
                        navigateToSection(section.id)
                      }
                      aria-current={
                        activeSection === section.id
                          ? "location"
                          : undefined
                      }
                      className={`
                        block border-l-2
                        py-2.5 pl-4 pr-2
                        text-sm leading-6
                        transition-colors
                        ${
                          activeSection === section.id
                            ? `
                              border-[var(--color-brand)]
                              bg-[var(--color-brand-soft)]
                              font-semibold
                              text-[var(--color-brand-ink)]
                            `
                            : `
                              border-transparent
                              text-[var(--color-muted)]
                              hover:text-[var(--color-brand-ink)]
                            `
                        }
                      `}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>

              <div
                className="
                  mt-7 border-t
                  border-[var(--color-border)]
                  pt-5
                "
              >
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="
                    flex w-full items-center gap-3
                    rounded-[var(--radius-sm)]
                    px-4 py-3
                    text-left text-sm text-muted
                    transition-colors
                    hover:bg-[var(--color-surface-alt)]
                    hover:text-[var(--color-brand-ink)]
                  "
                >
                  <Printer
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  Print / Save as PDF
                </button>
              </div>
            </nav>
          </aside>

          <article className="min-w-0 max-w-[960px] print:max-w-none">
            <header className="mb-10 lg:mb-12">
              <h1
                className="
                  text-[clamp(2.5rem,5vw,4.5rem)]
                  font-semibold
                  leading-[1.12]
                  tracking-[-0.05em]
                "
              >
                Terms of{" "}
                <span className="text-[var(--color-brand-ink)]">
                  Use.
                </span>
              </h1>

              <p className="body-large mt-6 text-justify">
                These terms explain the guidelines for
                accessing, using, and interacting with
                AUREN, including its content, projects,
                resources, and available features.
              </p>

              <div
                className="
                  mt-6 flex flex-wrap
                  items-center gap-4
                  text-sm text-muted
                "
              >
                <span>
                  {LAST_UPDATED
                    ? `Last updated: ${LAST_UPDATED}`
                    : "Draft terms"}
                </span>

                <span
                  aria-hidden="true"
                  className="
                    size-1 rounded-full
                    bg-[var(--color-brand)]
                  "
                />

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="
                    inline-flex items-center gap-2
                    text-[var(--color-brand-ink)]
                    hover:underline print:hidden
                  "
                >
                  <Printer
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  Print / Save as PDF
                </button>
              </div>
            </header>

            <div
              className="
                mb-12 overflow-hidden
                rounded-[var(--radius-lg)]
                border border-[var(--color-border)]
                lg:hidden print:hidden
              "
            >
              <button
                type="button"
                aria-expanded={mobileMenu}
                aria-controls="mobile-terms-contents"
                onClick={() =>
                  setMobileMenu((previous) => !previous)
                }
                className="
                  flex w-full items-center
                  justify-between gap-3
                  bg-[var(--color-surface-alt)]
                  px-5 py-4
                  text-sm font-semibold
                "
              >
                Table of Contents

                <Menu size={19} aria-hidden="true" />
              </button>

              {mobileMenu && (
                <nav
                  id="mobile-terms-contents"
                  aria-label="Mobile terms contents"
                  className="flex flex-col gap-1 p-3"
                >
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() =>
                        navigateToSection(section.id)
                      }
                      aria-current={
                        activeSection === section.id
                          ? "location"
                          : undefined
                      }
                      className={`
                        rounded-[var(--radius-sm)]
                        px-4 py-3 text-sm
                        ${
                          activeSection === section.id
                            ? `
                              bg-[var(--color-brand-soft)]
                              text-[var(--color-brand-ink)]
                              font-semibold
                            `
                            : `
                              text-muted
                              hover:bg-[var(--color-surface-alt)]
                            `
                        }
                      `}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              )}
            </div>

            <div
              className="
                mb-14 flex flex-col
                items-center justify-center
                rounded-[var(--radius-lg)]
                bg-[var(--color-surface-alt)]
                px-8 py-14 text-center
                sm:py-20
              "
            >
              <div
                className="
                  grid size-24 place-items-center
                  rounded-full
                  bg-[var(--color-brand-soft)]
                  text-[var(--color-brand-ink)]
                "
              >
                <Scale
                  size={48}
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
              </div>

              <h2
                className="
                  mt-6 text-2xl
                  font-semibold tracking-tight
                "
              >
                Responsible Digital Experience.
              </h2>

              <p
                className="
                  mt-3 max-w-md
                  text-sm leading-7 text-muted
                "
              >
                Clear guidelines, responsible use,
                and respect for creativity and
                intellectual property.
              </p>
            </div>

            <div>
              {sections.map((section) => (
                <TermsSection
                  key={section.id}
                  section={section}
                />
              ))}
            </div>

            <div
              className="
                mt-10 flex flex-wrap
                items-center justify-between gap-4
                border-t border-[var(--color-border)]
                pt-6 print:hidden
              "
            >
              <span className="text-xs text-muted">
                AUREN · Privacy & Terms
              </span>

              <a
                href="#terms-top"
                className="
                  inline-flex items-center gap-2
                  text-sm font-medium
                  text-[var(--color-brand-ink)]
                  hover:underline
                "
              >
                Back to Top

                <ArrowUp
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}

function TermsSection({ section }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="
        scroll-mt-6
        border-b border-[var(--color-border)]
        py-10 first:pt-0 last:border-b-0
        lg:py-12
      "
    >
      <h2
        id={`${section.id}-title`}
        className="
          text-2xl font-semibold
          leading-snug tracking-[-0.035em]
          sm:text-3xl
        "
      >
        {section.title}
      </h2>

      <div
        className="
          mt-6 space-y-5
          text-[15px] leading-8
          text-[var(--color-muted)]
          md:text-base
        "
      >
        {section.paragraphs?.map((paragraph, index) => (
          <p
            key={index}
            className="text-justify"
          >
            {paragraph}
          </p>
        ))}

        {section.items && (
          <TermsList items={section.items} />
        )}

        {section.groups?.map((group) => (
          <div key={group.title} className="pt-3">
            <h3
              className="
                text-xl font-semibold
                tracking-tight
                text-[var(--color-foreground)]
              "
            >
              {group.title}
            </h3>

            <p className="mt-3 text-justify">
              {group.description}
            </p>
          </div>
        ))}

        {section.id === "privacy" && (
          <Link
            href="/privacy"
            className="
              inline-flex items-center gap-2
              text-sm font-semibold
              text-[var(--color-brand-ink)]
              hover:underline
            "
          >
            Read Privacy Policy

            <ArrowUpRight
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>
        )}

        {section.id === "contact-us" && (
          <Link
            href="/contact"
            className="btn btn-primary mt-3"
          >
            Contact Us

            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </section>
  );
}

function TermsList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3"
        >
          <span
            aria-hidden="true"
            className="
              mt-3.5 size-1.5
              shrink-0 rounded-full
              bg-[var(--color-brand)]
            "
          />

          <span className="flex-1 text-justify">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
