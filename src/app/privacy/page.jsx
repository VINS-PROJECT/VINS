
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Printer,
  ArrowUpRight,
  ArrowUp,
  Menu,
} from "lucide-react";

const LAST_UPDATED = null;

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "AUREN is a personal portfolio website dedicated to showcasing digital projects, professional experiences, articles, and creative work.",
      "This Privacy Policy describes how information may be collected, used, and handled when you visit this website or communicate with its owner.",
      "This policy applies to AUREN and does not extend to external websites or services operated by third parties.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: [
      "The information processed depends on how you interact with the website and its available features.",
    ],
    groups: [
      {
        title: "Information you provide",
        description:
          "When you choose to contact us, you may provide information such as:",
        items: [
          "Your name.",
          "Your email address.",
          "The contents of your message.",
          "Other information you voluntarily include in your communication.",
        ],
      },
      {
        title: "Technical information",
        description:
          "Website hosting and infrastructure providers may automatically process technical information, including:",
        items: [
          "Internet Protocol (IP) addresses.",
          "Browser and device information.",
          "Requested pages and access timestamps.",
          "Technical error and server logs.",
        ],
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    paragraphs: [
      "Information provided through communication or processed through website infrastructure may be used for the following purposes:",
    ],
    items: [
      "Responding to messages and inquiries.",
      "Discussing professional opportunities and collaborations.",
      "Maintaining website functionality and reliability.",
      "Identifying technical issues and security incidents.",
      "Improving the overall website experience.",
      "Meeting applicable legal obligations.",
    ],
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies and Analytics",
    paragraphs: [
      "Cookies and similar technologies may be used by website infrastructure or integrated services to support website functionality.",
      "If analytics or additional tracking services are introduced, their purposes and relevant privacy information should be disclosed in this policy.",
      "You can manage cookies through your browser settings. Restricting certain cookies may affect the functionality of some websites or services.",
    ],
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    paragraphs: [
      "Information may be processed by service providers involved in hosting, website infrastructure, or email communication when necessary to provide those services.",
      "Information may also be disclosed when required by applicable law or when reasonably necessary to address security incidents.",
    ],
    items: [
      "Website hosting and infrastructure providers.",
      "Email and communication service providers.",
      "Relevant authorities when disclosure is legally required.",
    ],
  },
  {
    id: "data-security",
    title: "Keeping Information Secure",
    paragraphs: [
      "Protecting information is an important part of maintaining a reliable website.",
      "However, no method of internet transmission or electronic storage can be guaranteed to be completely secure.",
      "Visitors should avoid submitting passwords, financial information, identity documents, or other sensitive personal information through general contact channels.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      "Information received through communication may be retained for as long as necessary to respond to inquiries, maintain relevant correspondence, or meet applicable obligations.",
      "Technical information processed by third-party service providers may be subject to their respective retention policies.",
      "You may contact us to request information about the retention or deletion of personal information associated with your communication.",
    ],
  },
  {
    id: "privacy-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on applicable privacy laws and the circumstances in which information is processed, you may have rights relating to your personal information.",
    ],
    items: [
      "Request access to personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of personal information.",
      "Request restrictions on certain processing activities.",
      "Withdraw consent where processing relies on consent.",
      "Raise questions or concerns about information handling.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Websites and Services",
    paragraphs: [
      "AUREN may contain links to external platforms, including professional networks, social media, code repositories, educational platforms, and document hosting services.",
      "These services operate independently and may collect or process information according to their own privacy policies.",
      "Visitors are encouraged to review the privacy practices of external services before providing personal information.",
    ],
  },
  {
    id: "contact-form",
    title: "Contact Form and Communication",
    paragraphs: [
      "The current contact form prepares an email using the information entered by the visitor and opens the visitor's email application.",
      "Submitting the form does not automatically deliver a message. The visitor must complete the sending process through their email application.",
      "Once a message is sent, it may be processed and retained by the relevant email service providers and the recipient.",
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be revised when website features, information handling practices, or applicable requirements change.",
      "The latest version will be made available on this page, together with its revision date once published.",
      "Visitors are encouraged to review this page periodically.",
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    paragraphs: [
      "If you have questions about this Privacy Policy or would like to make a request concerning your personal information, please use the contact page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] =
    useState("introduction");

  const [mobileMenu, setMobileMenu] =
    useState(false);

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const navbarHeight = parseFloat(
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

      frame = requestAnimationFrame(
        updateActiveSection
      );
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
              className="
                h-5 w-px
                bg-[var(--color-border)]
              "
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
              aria-current="page"
              className="
                text-sm font-semibold
                text-[var(--color-brand-ink)]
              "
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="
                text-sm text-muted
                transition-colors
                hover:text-[var(--color-brand-ink)]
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
              aria-label="Privacy policy contents"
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

              <div className="mt-7 border-t border-[var(--color-border)] pt-5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="
                    flex w-full items-center gap-3
                    rounded-[var(--radius-sm)]
                    px-4 py-3
                    text-left text-sm
                    text-muted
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
                Privacy{" "}
                <span className="text-[var(--color-brand-ink)]">
                  Policy.
                </span>
              </h1>

              <p className="body-large mt-6 text-justify">
                Your privacy matters. This policy explains
                how information is handled when you visit
                AUREN, interact with its content, or
                communicate through its available channels.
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
                    : "Draft policy"}
                </span>

                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-[var(--color-brand)]"
                />

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="
                    inline-flex items-center gap-2
                    text-[var(--color-brand-ink)]
                    hover:underline
                    print:hidden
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
                aria-controls="mobile-contents"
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
                  id="mobile-contents"
                  aria-label="Mobile privacy contents"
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
                      className="
                        rounded-[var(--radius-sm)]
                        px-4 py-3 text-sm text-muted
                        hover:bg-[var(--color-brand-soft)]
                        hover:text-[var(--color-brand-ink)]
                      "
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
                <ShieldCheck
                  size={48}
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
              </div>

              <h2 className="mt-6 text-2xl font-semibold tracking-tight">
                Privacy by Design.
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                Transparency, responsible information
                handling, and respect for your privacy.
              </p>
            </div>

            <div>
              {sections.map((section) => (
                <PolicySection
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
                href="#"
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

function PolicySection({ section }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="
        scroll-mt-[calc(var(--navbar-height)_+_24px)]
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
          <p key={index} className="text-justify">
            {paragraph}
          </p>
        ))}

        {section.items && (
          <PolicyList items={section.items} />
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

            <div className="mt-4">
              <PolicyList items={group.items} />
            </div>
          </div>
        ))}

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

function PolicyList({ items }) {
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

          <span className="flex-1">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
