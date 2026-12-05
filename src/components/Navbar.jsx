
"use client";

import Image from "next/image";
import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";

import {
  ArrowUpRight,
  Menu,
  MessageSquare,
  Search,
  X,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";

/* ========================================
   CONFIGURATION
======================================== */

const LOGO = "/Logos/AUREN.svg";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/article", label: "Articles" },
];

const pages = [
  ...links,
  { href: "/contact", label: "Contact" },
];

const iconClass = `
  grid size-10 shrink-0
  place-items-center
  rounded-md
  text-[var(--color-foreground)]
  transition-colors
  hover:bg-[var(--color-brand-soft)]
  hover:text-[var(--color-brand-ink)]
`;

/* ========================================
   HELPERS
======================================== */

function isActive(path, href) {
  return (
    path === href ||
    (href !== "/" && path.startsWith(href + "/"))
  );
}

/* ========================================
   NAVIGATION LINKS
======================================== */

function MenuLinks({ path, onNavigate }) {
  return (
    <ul
      className="
        flex flex-col gap-1
        lg:flex-row lg:items-center lg:gap-7
        xl:gap-9
      "
    >
      {links.map(({ href, label }) => {
        const active = isActive(path, href);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`
                relative
                flex min-h-11 items-center
                rounded-md px-4

                text-sm font-medium
                transition-colors

                lg:rounded-none lg:px-0

                ${
                  active
                    ? `
                      bg-[var(--color-brand-soft)]
                      text-[var(--color-brand-ink)]
                      lg:bg-transparent
                    `
                    : `
                      text-[var(--color-muted)]
                      hover:text-[var(--color-brand-ink)]
                    `
                }
              `}
            >
              {label}

              {active && (
                <span
                  className="
                    absolute inset-x-0 bottom-0
                    hidden h-0.5
                    bg-[var(--color-brand)]
                    lg:block
                  "
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* ========================================
   NAVBAR
======================================== */

export default function Navbar() {
  const path = usePathname() || "/";

  return <Header key={path} path={path} />;
}

/* ========================================
   HEADER
======================================== */

function Header({ path }) {
  const router = useRouter();

  const headerRef = useRef(null);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const [panel, setPanel] = useState(null);
  const [query, setQuery] = useState("");
  const [searchError, setSearchError] = useState("");

  const menuOpen = panel === "menu";
  const searchOpen = panel === "search";

  /* Close outside and escape */

  useEffect(() => {
    if (!panel) return;

    function handleOutside(event) {
      if (!headerRef.current?.contains(event.target)) {
        setPanel(null);
      }
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;

      const trigger =
        panel === "menu" ? menuRef : searchRef;

      setPanel(null);
      trigger.current?.focus();
    }

    document.addEventListener(
      "pointerdown",
      handleOutside
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutside
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [panel]);

  /* Search autofocus */

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  /* Close mobile menu on desktop */

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 64rem)"
    );

    function handleResize(event) {
      if (event.matches) {
        setPanel((current) =>
          current === "menu" ? null : current
        );
      }
    }

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* Panel controls */

  function closePanel() {
    setPanel(null);
    setSearchError("");
  }

  function togglePanel(name) {
    setSearchError("");

    setPanel((current) =>
      current === name ? null : name
    );
  }

  /* Search navigation */

  function searchPage(event) {
    event.preventDefault();

    const term = query.trim().toLowerCase();

    if (!term) {
      inputRef.current?.focus();
      return;
    }

    const match =
      pages.find(
        ({ label, href }) =>
          label.toLowerCase() === term ||
          href.toLowerCase() === term
      ) ||
      pages.find(
        ({ label, href }) =>
          label.toLowerCase().includes(term) ||
          href.toLowerCase().includes(term)
      );

    if (!match) {
      setSearchError(
        `No page found for "${query.trim()}".`
      );

      inputRef.current?.focus();
      return;
    }

    setQuery("");
    closePanel();

    router.push(match.href);
  }

  return (
    <header
      ref={headerRef}
      className="
        fixed inset-x-0 top-0 z-50

        border-b
        border-[var(--color-border)]

        bg-white
        font-sans
      "
    >
      {/* ========================================
          MAIN NAVIGATION
      ======================================== */}

      <div
        className="
          container-main

          flex h-16
          items-center justify-between
          gap-4

          lg:h-[76px]
        "
      >
        {/* LOGO */}

        <Link
          href="/"
          onClick={closePanel}
          aria-label="AUREN Home"
          className="shrink-0"
        >
          <Image
            src={LOGO}
            alt="AUREN"
            width={160}
            height={40}
            priority
            className="
              h-auto w-24
              object-contain

              sm:w-28
              lg:w-32
            "
          />
        </Link>

        {/* DESKTOP MENU */}

        <nav
          aria-label="Main navigation"
          className="hidden lg:block"
        >
          <MenuLinks
            path={path}
            onNavigate={closePanel}
          />
        </nav>

        {/* ACTIONS */}

        <div
          className="
            flex items-center
            gap-1 sm:gap-2 lg:gap-3
          "
        >
          {/* SEARCH BUTTON */}

          <button
            ref={searchRef}
            type="button"
            aria-label={
              searchOpen ? "Close search" : "Open search"
            }
            aria-expanded={searchOpen}
            aria-controls="navbar-search"
            onClick={() => togglePanel("search")}
            className={iconClass}
          >
            {searchOpen ? (
              <X size={20} strokeWidth={1.75} />
            ) : (
              <Search size={20} strokeWidth={1.75} />
            )}
          </button>

          {/* FEEDBACK BUTTON */}

          <Link
            href="/contact"
            aria-label="Feedback"
            onClick={closePanel}
            className={iconClass}
          >
            <MessageSquare
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>

          {/* DESKTOP DIVIDER */}

          <span
            aria-hidden="true"
            className="
              hidden h-6 w-px
              bg-[var(--color-border)]
              lg:block
            "
          />

          {/* CONTACT BUTTON */}

          <div className="hidden lg:block">
            <Link
              href="/contact"
              onClick={closePanel}
              aria-current={
                isActive(path, "/contact")
                  ? "page"
                  : undefined
              }
              className="
                btn btn-primary
                whitespace-nowrap
              "
            >
              Contact
              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            ref={menuRef}
            type="button"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => togglePanel("menu")}
            className={`${iconClass} lg:hidden`}
          >
            {menuOpen ? (
              <X size={23} strokeWidth={1.75} />
            ) : (
              <Menu size={23} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* ========================================
          SEARCH PANEL
      ======================================== */}

      <div
        id="navbar-search"
        hidden={!searchOpen}
        className="
          border-t
          border-[var(--color-border)]
          bg-white
        "
      >
        <div className="container-main py-7">
          <form
            role="search"
            onSubmit={searchPage}
            className="mx-auto max-w-xl"
          >
            <label
              htmlFor="search-page"
              className="eyebrow mb-4 block"
            >
              Search AUREN
            </label>

            {/* SEARCH INPUT */}

            <div
              className="
                flex items-center gap-3

                rounded-lg
                border
                border-[var(--color-border)]

                px-4 py-3

                transition-colors

                focus-within:border-[var(--color-brand)]
              "
            >
              <Search
                size={19}
                aria-hidden="true"
                className="text-[var(--color-brand-ink)]"
              />

              <input
                id="search-page"
                ref={inputRef}
                type="search"
                value={query}
                placeholder="Search a page..."
                autoComplete="off"
                enterKeyHint="search"
                aria-describedby={
                  searchError ? "search-error" : undefined
                }
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchError("");
                }}
                className="
                  min-w-0 flex-1
                  bg-transparent

                  text-base
                  outline-none

                  placeholder:text-[var(--color-muted)]

                  focus-visible:outline-none

                  sm:text-sm
                "
              />

              <button
                type="submit"
                className="
                  text-sm font-semibold
                  text-[var(--color-brand-ink)]

                  transition-colors
                  hover:text-[var(--color-foreground)]
                "
              >
                Search
              </button>
            </div>

            {/* SEARCH ERROR */}

            {searchError && (
              <p
                id="search-error"
                role="status"
                className="mt-3 break-words text-sm text-muted"
              >
                {searchError}
              </p>
            )}

            {/* QUICK LINKS */}

            <div
              className="
                mt-5 flex flex-wrap
                items-center gap-4
                text-xs
              "
            >
              <span className="text-muted">
                Quick links:
              </span>

              {pages.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closePanel}
                  className="link-hover"
                >
                  {label}
                </Link>
              ))}
            </div>
          </form>
        </div>
      </div>

      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`
          max-h-[calc(100dvh-4rem)]
          overflow-y-auto

          border-t
          border-[var(--color-border)]

          bg-white

          lg:hidden

          ${menuOpen ? "block" : "hidden"}
        `}
      >
        <div className="container-main py-6">

          <p className="eyebrow mb-4">
            Navigation
          </p>

          <MenuLinks
            path={path}
            onNavigate={closePanel}
          />

          {/* MOBILE CONTACT */}

          <Link
            href="/contact"
            onClick={closePanel}
            aria-current={
              isActive(path, "/contact")
                ? "page"
                : undefined
            }
            className="
              btn btn-primary
              mt-6 w-full
            "
          >
            Contact Me
            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </Link>

          {/* MOBILE FOOTNOTE */}

          <div
            className="
              mt-8 border-t
              border-[var(--color-border)]
              pt-5
            "
          >
            <p className="text-xs font-semibold">
              AUREN — Personal Portfolio
            </p>

            <p className="mt-2 text-xs text-muted">
              Where Creativity Meets Technology.
            </p>

            <p className="mt-4 text-xs text-muted">
              © {new Date().getFullYear()} AUREN.
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
