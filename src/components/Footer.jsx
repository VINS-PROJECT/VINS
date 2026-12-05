
"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const socials = [
  {
    name: "LinkedIn",
    icon: "mdi:linkedin",
    url: "https://www.linkedin.com/in/kevinsimorangkir/",
  },
  {
    name: "GitHub",
    icon: "mdi:github",
    url: "https://github.com/kevinsimorangkir21/",
  },
  {
    name: "Instagram",
    icon: "mdi:instagram",
    url: "https://www.instagram.com/kvinsimorangkir/",
  },
];

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: "About", href: "/about" },
      { label: "Articles", href: "/article" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Updates",
    links: [
      {
        label: "Developer Message",
        href: "/developer-message",
      },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "System Status", href: "/status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="
        w-full
        border-t border-[var(--color-border)]
        bg-white
        text-[var(--color-foreground)]
        font-sans
      "
    >
      <div className="container-main pt-14 lg:pt-20">
        <div
          className="
            grid gap-x-10 gap-y-12
            sm:grid-cols-2
            lg:grid-cols-[1.6fr_1fr_1fr_1fr]
            lg:gap-12
          "
        >
          <div className="min-w-0">
            <Link
              href="/"
              aria-label="AUREN Home"
              className="inline-block"
            >
              <Image
                src="/Logos/AUREN.svg"
                alt="AUREN"
                width={160}
                height={40}
                className="
                  h-auto w-32
                  object-contain
                  lg:w-36
                "
              />
            </Link>

            <p
              className="
                mt-6 max-w-[320px]
                text-sm leading-7
                text-muted
              "
            >
              Building meaningful digital experiences
              through design, technology, and data.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="
                    grid size-10 shrink-0
                    place-items-center
                    rounded-[var(--radius-sm)]
                    border border-[var(--color-border)]
                    text-[var(--color-muted)]
                    transition-colors
                    hover:border-[var(--color-brand)]
                    hover:bg-[var(--color-brand-soft)]
                    hover:text-[var(--color-brand-ink)]
                  "
                >
                  <Icon
                    icon={social.icon}
                    width={19}
                    height={19}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>

        <div
          className="
            mt-12
            flex flex-col gap-4
            border-t border-[var(--color-border)]
            py-6
            text-xs
            text-muted
            md:flex-row
            md:items-center
            md:justify-between
            lg:mt-16
          "
        >
          <p>
            © {new Date().getFullYear()} Kevin Simorangkir.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className="
                font-semibold
                tracking-[0.12em]
                text-[var(--color-brand-ink)]
              "
            >
              AUREN.
            </span>

            <span
              aria-hidden="true"
              className="
                h-3 w-px
                bg-[var(--color-border)]
              "
            />

            <span className="tabular-nums">
              v5.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <nav aria-label={`Footer ${title}`}>
      <h3
        className="
          mb-5
          text-sm font-semibold
          text-[var(--color-foreground)]
        "
      >
        {title}
      </h3>

      <ul className="flex flex-col gap-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="
                inline-block
                text-sm
                text-[var(--color-muted)]
                transition-colors
                hover:text-[var(--color-brand-ink)]
              "
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
