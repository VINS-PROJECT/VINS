"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  Printer,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";


/* ========================================
   CONFIGURATION
======================================== */

const SITE_NAME = "VINS Portfolio 2027";

const LAST_UPDATED = "2026-12-10";

const privacyResources = [
  { name: "Cloudflare Privacy Policy", href: "https://www.cloudflare.com/privacypolicy/" },
  { name: "Cloudflare Cookie Documentation", href: "https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/" },
  { name: "Netlify Privacy Statement", href: "https://www.netlify.com/privacy/" },
  { name: "Formspree Privacy Policy", href: "https://formspree.io/legal/privacy-policy/" },
];


/* ========================================
   PRIVACY POLICY DATA
======================================== */

const sections = [
  {
    id: "introduction",

    title: "Introduction",

    paragraphs: [
      `${SITE_NAME} is a personal portfolio website dedicated to showcasing digital projects, professional experience, articles, and creative work.`,

      "This Privacy Policy explains how information may be collected, processed, and handled when you visit the website or communicate with its owner.",

      "This policy covers information handled through this website, including its network infrastructure, security services, and contact form. VINS uses Cloudflare for DNS, content delivery and network security, Netlify for hosting, and Formspree for contact submissions. These providers also maintain their own privacy policies.",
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
          "When submitting an inquiry through the contact page, the following information may be processed:",

        items: [
          "Your name.",
          "Your email address.",
          "The subject of your inquiry.",
          "The contents of your message.",
          "Your optional CC recipient selection, when available.",
          "Other information you voluntarily include.",
        ],
      },

      {
        title: "Technical information",

        description:
          "Cloudflare, Netlify, and other infrastructure or contact form providers may process technical information necessary to deliver and protect the website, including:",

        items: [
          "Internet Protocol (IP) addresses.",
          "Browser and device information.",
          "Requested pages and access timestamps.",
          "Technical error and server logs.",
          "Request headers, network information, and security event records.",
          "Approximate location inferred from IP addresses and signals used to identify automated or potentially abusive traffic.",
        ],
      },

      {
        title: "Accessibility preferences",

        description:
          "When using the Accessibility Menu, your browser may locally store the following preferences:",

        items: [
          "Text size preferences.",
          "High contrast settings.",
          "Link highlighting preferences.",
          "Reduced motion settings.",
          "Text spacing preferences.",
          "Enhanced keyboard focus settings.",
        ],
      },
    ],
  },

  {
    id: "how-we-use-information",

    title: "How We Use Information",

    paragraphs: [
      "Information received through communication or processed through website infrastructure may be used for the following purposes:",
    ],

    items: [
      "Delivering contact form submissions to the configured recipients.",
      "Responding to messages and inquiries.",
      "Discussing professional opportunities and collaborations.",
      "Maintaining website functionality and reliability.",
      "Remembering accessibility preferences locally.",
      "Identifying technical issues, spam, abusive submissions, and security incidents.",
      "Delivering content through a content delivery network and managing network traffic.",
      "Detecting automated traffic, applying firewall and rate limiting rules, and verifying browser requests when necessary.",
      "Improving the overall browsing experience.",
      "Meeting applicable legal obligations.",
    ],
  },

  {
    id: "cookies-and-analytics",

    title: "Cookies, Local Storage and Analytics",

    paragraphs: [
      "Cookies and similar technologies may be used by hosting infrastructure or integrated services to support website functionality and security.",

      "The Accessibility Menu uses browser local storage to remember selected accessibility preferences across visits.",

      "These accessibility settings are designed to remain within your browser and are not intentionally transmitted to a dedicated preferences server.",

      "You can reset your accessibility preferences through the Accessibility Menu or remove locally stored information through your browser settings.",

      "When a maintenance notice is enabled, browser session storage may remember that you have dismissed it during the current session.",

      "Cloudflare may use security cookies and browser verification scripts depending on the security features enabled and the nature of a request. These technologies help distinguish automated traffic from legitimate visitors and remember completed security checks.",

      "Security-related traffic statistics may be available through infrastructure dashboards. This policy does not describe a separate visitor analytics or advertising integration. If such services are introduced, their purposes and information handling practices should be disclosed in an updated policy.",

      "You can manage cookies and local storage through your browser settings. Restricting security cookies or verification scripts may result in repeated challenges or difficulty accessing some pages.",
    ],

    groups: [
      {
        title: "Cloudflare security cookies",
        description: "Examples of cookies that may be used, depending on the active configuration and your visit:",
        items: [
          "__cf_bm — supports bot detection and management when the relevant protection is enabled.",
          "cf_clearance — records the outcome of a security verification or challenge.",
        ],
      },
    ],
  },

  {
    id: "information-sharing",

    title: "Information Sharing",

    paragraphs: [
      "Information may be processed by third-party service providers to support website hosting, infrastructure, document access, contact form processing, or email communication.",

      "Information may also be disclosed when required by applicable law or when necessary to address legitimate security concerns.",
    ],

    items: [
      "Cloudflare, the DNS, reverse proxy, content delivery, and network security provider.",
      "Netlify, the website hosting and deployment provider.",
      "Formspree, the contact form processing service.",
      "Email and communication service providers.",
      "The primary contact recipient and, when selected and configured, an authorized additional recipient.",
      "External document and media hosting services.",
      "Relevant authorities when disclosure is legally required.",
    ],
  },

  {
    id: "data-security",

    title: "Data Security",

    paragraphs: [
      "VINS uses layered security measures designed to protect the website and its visitors, including HTTPS/TLS, DNSSEC, Cloudflare web application firewall and DDoS protection, network-level rate limiting, bot protection, HTTP security headers, and software dependency audits.",

      "Content Security Policy (CSP) is used to restrict the sources from which browser resources may be loaded. Security rules may block or challenge requests considered suspicious; legitimate visitors may occasionally encounter such checks.",

      "These controls apply within the scope of the relevant service. Requests sent directly to external providers, including Formspree submissions, are subject to those providers' own controls.",

      "Security controls are periodically reviewed and updated to reduce potential risks. However, no method of electronic transmission or storage can guarantee absolute security.",
    ],
  },

  {
    id: "data-retention",

    title: "Data Retention",

    paragraphs: [
      "Contact form submissions and email correspondence may be retained as needed to respond to inquiries, maintain relevant correspondence, or meet applicable obligations.",

      "Accessibility preferences may remain stored in your browser until you reset them, clear your browser storage, or remove the website's stored data.",

      "Formspree may retain submitted messages in its submission history. Copies may also remain in the receiving email accounts. Retention and deletion depend on the applicable provider policies and settings.",

      "Network logs, security events, traffic statistics, and other technical information processed by Cloudflare, Netlify, or other service providers may be retained according to their service settings and respective policies. No fixed retention period is promised for records held by these providers.",

      "You may contact the website owner to ask about the retention or deletion of personal information associated with your communication.",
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
      `${SITE_NAME} may contain links to professional networks, social media platforms, code repositories, educational services, and external document hosting platforms.`,

      "External images and documents may also be delivered by third-party services.",

      "Cloudflare provides authoritative DNS, reverse proxy, content delivery, and network security services for the website. Netlify hosts and delivers the application. Formspree processes contact form submissions.",

      "These providers may process information in the United States or other countries where their infrastructure or service operations are located. Their applicable privacy policies describe their own data handling practices.",

      "These services operate independently and may process information according to their own privacy policies.",

      "Visitors are encouraged to review the privacy practices of external services before providing personal information.",
    ],
  },

  {
    id: "contact-form",

    title: "Contact Form and Communication",

    paragraphs: [
      "The contact form is designed to submit your inquiry directly to Formspree when you select Send Message, without requiring you to open an email application.",

      "The submission includes your name, email address, subject, message, and optional CC selection. Formspree processes the submission and routes email notifications to the configured primary recipient and, where enabled and selected, an authorized additional recipient.",

      "Selecting an additional recipient means that your contact details and message may also be shared with that recipient. You may leave the CC field unselected.",

      "Your email address may be used as the reply-to address so that the recipient can respond to your inquiry.",

      "Formspree and the receiving email services may store copies of the submission. A successful form submission does not guarantee immediate delivery to an email inbox.",

      "Please avoid including confidential or sensitive personal information in your message. You may use the direct contact email instead if you prefer not to submit information through Formspree.",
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

    title: "Contact",

    paragraphs: [
      "If you have questions about this Privacy Policy or would like to request access, correction, or deletion of your personal information, please use the contact page or its listed direct email address.",
    ],
  },
];


/* ========================================
   DATE FORMATTER
======================================== */

function formatDate(date) {
  if (!date) return null;

  const value = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(value.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}


/* ========================================
   ACTIVE SECTION HOOK
======================================== */

function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState(sections[0].id);

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      let current = sections[0].id;

      for (const section of sections) {
        const element = document.getElementById(
          section.id
        );

        if (!element) continue;

        const offset =
          parseFloat(
            getComputedStyle(element).scrollMarginTop
          ) || 88;

        if (
          element.getBoundingClientRect().top <=
          offset + 4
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

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    window.addEventListener(
      "hashchange",
      handleScroll
    );

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      window.removeEventListener(
        "hashchange",
        handleScroll
      );
    };
  }, []);

  return [activeSection, setActiveSection];
}


/* ========================================
   LEGAL NAVIGATION
======================================== */

function LegalNavigation() {
  const links = [
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
      active: true,
    },
    {
      label: "Terms of Use",
      href: "/terms",
    },
    {
      label: "Accessibility",
      href: "/accessibility",
    },
  ];

  return (
    <nav
      aria-label="Legal navigation"
      className="
        mb-6
        flex flex-wrap
        items-center gap-2

        md:mb-8

        print:hidden
      "
    >
      {links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={
            item.active ? "page" : undefined
          }
          className={`
            inline-flex min-h-[44px]
            max-w-full items-center

            rounded-sm
            px-4 py-2

            text-sm
            font-medium
            leading-relaxed

            motion-safe:transition-colors

            ${
              item.active
                ? "bg-foreground text-background"
                : `
                  bg-surface-alt text-muted
                  hover:bg-foreground
                  hover:text-background
                `
            }
          `}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}


/* ========================================
   PRIVACY HEADER
======================================== */

function PrivacyHeader() {
  const updatedDate = formatDate(LAST_UPDATED);

  return (
    <header className="mb-8 md:mb-10">

      <h1
        id="privacy-title"
        className="display text-foreground"
      >
        Privacy Policy
      </h1>

      <p
        className="
          mt-3 max-w-[80ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        Learn how information is handled when
        you visit, interact with, or communicate
        through VINS Portfolio.
      </p>

      <div
        className="
          mt-4

          flex flex-wrap
          items-center justify-between
          gap-3
        "
      >
        <p className="text-sm text-muted">
          {updatedDate ? (
            <>
              Last updated:{" "}

              <time dateTime={LAST_UPDATED}>
                {updatedDate}
              </time>
            </>
          ) : (
            "Draft policy"
          )}
        </p>

        <button
          type="button"
          onClick={() => window.print()}
          className="
            btn btn-secondary
            gap-2

            print:hidden
          "
        >
          <Printer
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
          />

          Print / Save as PDF
        </button>
      </div>

    </header>
  );
}


/* ========================================
   TABLE OF CONTENTS LINKS
======================================== */

function ContentsLinks({
  activeSection,
  onNavigate,
}) {
  return (
    <ol className="flex flex-col gap-1">

      {sections.map((section, index) => {
        const active =
          activeSection === section.id;

        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={() =>
                onNavigate(section.id)
              }
              aria-current={
                active ? "location" : undefined
              }
              className={`
                flex min-h-[44px]
                items-center gap-3

                rounded-sm
                px-3 py-2.5

                text-sm
                leading-relaxed

                motion-safe:transition-colors

                ${
                  active
                    ? `
                      bg-foreground
                      font-medium
                      text-background
                    `
                    : `
                      text-muted
                      hover:bg-surface-alt
                      hover:text-foreground
                    `
                }
              `}
            >
              <span
                aria-hidden="true"
                className="
                  shrink-0
                  text-xs tabular-nums
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0 wrap-anywhere">
                {section.title}
              </span>
            </a>
          </li>
        );
      })}

    </ol>
  );
}


/* ========================================
   DESKTOP TABLE OF CONTENTS
======================================== */

function DesktopContents({
  activeSection,
  onNavigate,
}) {
  return (
    <aside
      className="
        privacy-desktop-contents

        min-w-0

        print:hidden
      "
    >
      <nav
        aria-label="Privacy policy contents"
        className="privacy-contents-scroll"
      >
        <h2
          className="
            mb-3

            text-sm
            font-semibold
            text-foreground
          "
        >
          Contents
        </h2>

        <ContentsLinks
          activeSection={activeSection}
          onNavigate={onNavigate}
        />

      </nav>
    </aside>
  );
}


/* ========================================
   MOBILE TABLE OF CONTENTS
======================================== */

function MobileContents({
  activeSection,
  onNavigate,
}) {
  const detailsRef = useRef(null);

  function handleNavigate(id) {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }

    onNavigate(id);
  }

  return (
    <details
      ref={detailsRef}
      className="
        privacy-mobile-contents

        group mb-7

        rounded-lg
        bg-surface-alt

        print:hidden
      "
    >
      <summary
        className="
          flex min-h-[48px]
          cursor-pointer list-none

          items-center
          justify-between gap-3

          rounded-lg
          px-4 py-3

          text-sm
          font-semibold
          text-foreground

          [&::-webkit-details-marker]:hidden
        "
      >
        Table of Contents

        <ChevronDown
          size={19}
          strokeWidth={1.75}
          aria-hidden="true"
          className="
            shrink-0
            group-open:rotate-180

            motion-safe:transition-transform
          "
        />
      </summary>

      <nav
        aria-label="Mobile privacy contents"
        className="px-3 pb-3"
      >
        <ContentsLinks
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      </nav>
    </details>
  );
}


/* ========================================
   POLICY LIST
======================================== */

function PolicyList({ items }) {
  if (!items?.length) return null;

  return (
    <ul
      className="
        list-disc
        space-y-2
        pl-5

        marker:text-foreground
      "
    >
      {items.map((item) => (
        <li
          key={item}
          className="wrap-anywhere"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}


/* ========================================
   POLICY SECTION
======================================== */

function PolicySection({
  section,
  index,
}) {
  return (
    <section
      id={section.id}
      tabIndex={-1}
      aria-labelledby={`${section.id}-title`}
      className="privacy-policy-section min-w-0"
    >

      {/* Section title */}

      <h2
        id={`${section.id}-title`}
        className="
          wrap-anywhere

          text-xl
          font-semibold
          leading-snug
          tracking-tight
          text-foreground

          md:text-2xl
        "
      >
        {index + 1}. {section.title}
      </h2>


      {/* Section content */}

      <div
        className="
          privacy-policy-body

          mt-4
          space-y-4

          text-base
          leading-[1.85]
          text-muted
        "
      >

        {section.paragraphs?.map(
          (paragraph, index) => (
            <p
              key={index}
              className="wrap-anywhere"
            >
              {paragraph}
            </p>
          )
        )}


        {section.id === "third-party-links" && (
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-foreground">
              Service Provider Privacy Policies
            </h3>

            <ul className="list-disc space-y-2 pl-5 marker:text-foreground">
              {privacyResources.map((resource) => (
                <li key={resource.href} className="wrap-anywhere">
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    {resource.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Main list */}

        <PolicyList items={section.items} />


        {/* Content groups */}

        {section.groups?.map((group) => (
          <div
            key={group.title}
            className="space-y-3 pt-2"
          >
            <h3
              className="
                text-base
                font-semibold
                leading-relaxed
                text-foreground
              "
            >
              {group.title}
            </h3>

            {group.description && (
              <p className="wrap-anywhere">
                {group.description}
              </p>
            )}

            <PolicyList items={group.items} />
          </div>
        ))}


        {/* Contact action */}

        {section.id === "contact-us" && (
          <Link
            href="/contact"
            className="
              btn btn-primary
              mt-2 gap-2

              print:hidden
            "
          >
            Contact

            <ArrowUpRight
              size={17}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        )}

      </div>

    </section>
  );
}


/* ========================================
   POLICY DOCUMENT
======================================== */

function PolicyDocument() {
  return (
    <article
      aria-label="Privacy policy document"
      className="
        privacy-policy-document

        min-w-0

        flex flex-col
        gap-9

        md:gap-10
        lg:gap-12
      "
    >
      {sections.map((section, index) => (
        <PolicySection
          key={section.id}
          section={section}
          index={index}
        />
      ))}
    </article>
  );
}


/* ========================================
   PRIVACY FOOTNOTE
======================================== */

function PrivacyFootnote() {
  return (
    <div
      className="
        mt-10

        flex flex-wrap
        items-center justify-between
        gap-3

        md:mt-12
      "
    >
      <p
        className="
          text-xs
          leading-relaxed
          text-muted
        "
      >
        {SITE_NAME} · Privacy & Terms
      </p>

      <Link
        href="/terms"
        className="
          inline-flex min-h-[44px]
          items-center gap-2

          text-sm
          font-medium
          text-foreground

          underline-offset-4
          hover:underline

          print:hidden
        "
      >
        Terms of Use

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
   PRIVACY POLICY PAGE
======================================== */

export default function PrivacyPolicyPage() {
  const [
    activeSection,
    setActiveSection,
  ] = useActiveSection();

  function navigateToSection(id) {
    setActiveSection(id);

    document.getElementById(id)?.focus({
      preventScroll: true,
    });
  }

  return (
    <section
      aria-labelledby="privacy-title"
      className="
        privacy-page

        w-full

        bg-background
        font-sans
        text-foreground

        pt-8 pb-12

        md:pt-10 md:pb-14
        lg:pt-14 lg:pb-16

        print:py-0
      "
    >
      <div className="container-main">

        {/* Legal navigation */}

        <LegalNavigation />


        {/* Page header */}

        <PrivacyHeader />


        {/* Mobile contents */}

        <MobileContents
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />


        {/* Document layout */}

        <div className="privacy-layout">

          <DesktopContents
            activeSection={activeSection}
            onNavigate={navigateToSection}
          />

          <PolicyDocument />

        </div>


        {/* Bottom information */}

        <PrivacyFootnote />

      </div>
    </section>
  );
}