"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";


/* ========================================
   VINS PORTFOLIO 2027
   FOOTER CONFIGURATION
======================================== */

const LOGO = "/icons/VINS-White.svg";
const VERSION = "1.0.1";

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
    url: "https://www.instagram.com/kevsrk_/",
  },
];

const footerLinks = [
  {
    title: "Navigation",

    links: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/experience" },
      { label: "About", href: "/about" },
      { label: "Articles", href: "/article" },
      { label: "Contact", href: "/contact" },
    ],
  },

  {
    title: "Updates",

    links: [
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },

  {
    title: "Legal",

    links: [
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        label: "Terms of Use",
        href: "/terms",
      },
      {
        label: "Accessibility Statement",
        href: "/accessibility",
      },
    ],
  },
];


/* ========================================
   FOOTER LOGO
======================================== */

function FooterLogo() {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href="/"
      aria-label="VINS Portfolio Home"

      className="
        inline-flex
        w-fit max-w-full
        items-center

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
      "
    >
      {!failed ? (
        <Image
          src={LOGO}
          alt="VINS"

          width={160}
          height={40}

          unoptimized
          draggable={false}

          onError={() => setFailed(true)}

          className="
            h-auto w-24
            object-contain

            sm:w-28
            lg:w-32
          "
        />
      ) : (
        <span
          className="
            text-xl
            font-semibold
            tracking-tight
            text-white
          "
        >
          VINS
        </span>
      )}
    </Link>
  );
}


/* ========================================
   SOCIAL MEDIA
======================================== */

function SocialLinks() {
  return (
    <div
      role="group"
      aria-label="Social media links"

      className="
        mt-4

        flex flex-wrap
        items-center gap-1
      "
    >
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}

          target="_blank"
          rel="noopener noreferrer"

          aria-label={`${social.name} (opens in a new tab)`}

          className="
            grid size-11
            shrink-0
            place-items-center

            rounded-sm
            text-white

            motion-safe:transition-colors
            motion-safe:duration-200

            hover:bg-white
            hover:text-black

            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white
          "
        >
          <Icon
            icon={social.icon}
            width={21}
            height={21}
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}


/* ========================================
   BRAND INFORMATION
======================================== */

function FooterBrand() {
  return (
    <div
      className="
        col-span-full
        min-w-0

        lg:col-span-1
      "
    >
      <FooterLogo />

      <p
        className="
          mt-4
          max-w-[280px]

          text-sm
          leading-relaxed
          text-neutral-400
        "
      >
        A personal portfolio exploring design,
        technology, and data.
      </p>

      <SocialLinks />
    </div>
  );
}


/* ========================================
   FOOTER NAVIGATION
======================================== */

function FooterColumn({ title, links }) {
  return (
    <nav
      aria-label={`Footer ${title}`}
      className="min-w-0"
    >
      <h2
        className="
          mb-3

          text-sm
          font-semibold
          text-white
        "
      >
        {title}
      </h2>

      <ul className="flex flex-col gap-1">

        {links.map(({ label, href }) => (
          <li
            key={href}
            className="min-w-0"
          >
            <Link
              href={href}

              className="
                inline-flex
                min-h-8
                max-w-full
                items-center

                wrap-anywhere

                text-sm
                leading-relaxed
                text-neutral-400

                underline-offset-4

                motion-safe:transition-colors
                motion-safe:duration-200

                hover:text-white
                hover:underline

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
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


/* ========================================
   FOOTER BOTTOM
======================================== */

function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div
      className="
        mt-7

        flex flex-col
        gap-2

        pb-6 pt-4

        md:mt-8
        md:flex-row
        md:items-center
        md:justify-between

        lg:mt-10
      "
    >

      {/* Copyright */}

      <p
        className="
          text-xs
          leading-relaxed
          text-neutral-400
        "
      >
        © {year} Kevin Simorangkir.
        All rights reserved.
      </p>


      {/* Version */}

      <Link
        href="/changelog"

        aria-label={`View changelog for version ${VERSION}`}

        className="
          inline-flex
          min-h-11
          w-fit shrink-0
          items-center

          text-xs
          tabular-nums
          text-neutral-400

          underline-offset-4

          motion-safe:transition-colors
          motion-safe:duration-200

          hover:text-white
          hover:underline

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-white
        "
      >
        Version {VERSION}
      </Link>

    </div>
  );
}


/* ========================================
   FOOTER
======================================== */

export default function Footer() {
  return (
    <footer
      className="
        w-full

        bg-black
        font-sans
        text-white
      "
    >
      <div
        className="
          container-main

          pt-8
          md:pt-10
          lg:pt-12
        "
      >

        {/* Main footer content */}

        <div
          className="
            grid

            grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))]

            gap-x-5
            gap-y-7

            sm:gap-x-8

            lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]
            lg:gap-x-10
          "
        >

          {/* Brand and social media */}

          <FooterBrand />


          {/* Navigation columns */}

          {footerLinks.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}

        </div>


        {/* Copyright and version */}

        <FooterBottom />

      </div>
    </footer>
  );
}