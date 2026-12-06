"use client";

import Image from "next/image";
import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  Menu,
  MessageSquare,
  Search,
  X,
} from "lucide-react";


/* ========================================
   VINS PORTFOLIO 2027
   NAVBAR CONFIGURATION
======================================== */

const LOGO = "/icons/VINS-Gold.svg";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/article", label: "Articles" },
];

const pages = [
  ...links,
  { href: "/contact", label: "Contact" },
];

const iconButton = `
  btn btn-ghost btn-icon

  hover:bg-foreground
  hover:text-background
`;


/* ========================================
   HELPERS
======================================== */

function isActive(path, href) {
  return (
    path === href ||
    (href !== "/" && path.startsWith(`${href}/`))
  );
}


/* ========================================
   BRAND LOGO
======================================== */

function BrandLogo({ onNavigate }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="VINS Home"
      className="
        inline-flex w-fit shrink-0
        items-center
      "
    >
      {logoFailed ? (
        <span
          className="
            text-lg
            font-semibold
            tracking-tight
            text-foreground
          "
        >
          VINS
        </span>
      ) : (
        <Image
          src={LOGO}
          alt="VINS"
          width={160}
          height={40}

          priority
          unoptimized
          draggable={false}

          onError={() => setLogoFailed(true)}

          className="
            h-auto w-24
            object-contain

            sm:w-28
            lg:w-32
          "
        />
      )}
    </Link>
  );
}


/* ========================================
   NAVIGATION LINKS
======================================== */

function NavigationLinks({
  path,
  items = links,
  mobile = false,
  onNavigate,
}) {
  return (
    <ul
      className={
        mobile
          ? "flex flex-col gap-1"
          : "flex items-center gap-6 xl:gap-8"
      }
    >
      {items.map(({ href, label }) => {
        const active = isActive(path, href);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}

              aria-current={
                active ? "page" : undefined
              }

              className={`
                flex min-h-11
                items-center

                text-sm

                motion-safe:transition-colors
                motion-safe:duration-200

                ${
                  mobile
                    ? "rounded-sm px-3"
                    : ""
                }

                ${
                  active
                    ? `
                      font-semibold
                      text-foreground

                      ${
                        mobile
                          ? "bg-surface-alt"
                          : ""
                      }
                    `
                    : `
                      font-medium
                      text-muted

                      hover:text-foreground

                      ${
                        mobile
                          ? "hover:bg-surface-alt"
                          : ""
                      }
                    `
                }
              `}
            >
              {label}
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

  return (
    <Header
      key={path}
      path={path}
    />
  );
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


  /* ========================================
     CLOSE OUTSIDE AND ESCAPE
  ======================================== */

  useEffect(() => {
    if (!panel) return;

    function handleOutside(event) {
      if (
        !headerRef.current?.contains(event.target)
      ) {
        setPanel(null);
        setSearchError("");
      }
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;

      const trigger =
        panel === "menu"
          ? menuRef
          : searchRef;

      setPanel(null);
      setSearchError("");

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


  /* ========================================
     SEARCH AUTOFOCUS
  ======================================== */

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);


  /* ========================================
     CLOSE MOBILE MENU ON DESKTOP
  ======================================== */

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 64rem)"
    );

    function handleResize(event) {
      if (event.matches) {
        setPanel((current) =>
          current === "menu"
            ? null
            : current
        );
      }
    }

    desktop.addEventListener(
      "change",
      handleResize
    );

    return () => {
      desktop.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);


  /* ========================================
     PANEL CONTROLS
  ======================================== */

  function closePanel() {
    setPanel(null);
    setSearchError("");
  }

  function togglePanel(name) {
    setSearchError("");

    setPanel((current) =>
      current === name
        ? null
        : name
    );
  }


  /* ========================================
     SEARCH PAGES
  ======================================== */

  function searchPage(event) {
    event.preventDefault();

    const term = query.trim().toLowerCase();

    if (!term) {
      setSearchError(
        "Enter a page name to search."
      );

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

    if (match.href === path) {
      searchRef.current?.focus();
      return;
    }

    router.push(match.href);
  }


  /* ========================================
     HEADER LAYOUT
  ======================================== */

  return (
    <header
      ref={headerRef}

      className="
        sticky top-0

        z-[var(--z-navbar)]
        w-full

        bg-background
        font-sans
      "
    >

      {/* Main navigation */}

      <div
        className="
          container-main

          flex h-[var(--navbar-height)]

          items-center
          justify-between
          gap-3

          lg:grid
          lg:grid-cols-[1fr_auto_1fr]
        "
      >

        {/* Brand logo */}

        <BrandLogo
          onNavigate={closePanel}
        />


        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"

          className="
            hidden
            lg:block
          "
        >
          <NavigationLinks
            path={path}
            onNavigate={closePanel}
          />
        </nav>


        {/* Navigation actions */}

        <div
          className="
            flex
            items-center gap-1

            sm:gap-2

            lg:justify-self-end
          "
        >

          {/* Search button */}

          <button
            ref={searchRef}
            type="button"

            aria-label={
              searchOpen
                ? "Close search"
                : "Open search"
            }

            aria-expanded={searchOpen}
            aria-controls="navbar-search"

            onClick={() =>
              togglePanel("search")
            }

            className={`
              ${iconButton}

              ${
                searchOpen
                  ? "bg-foreground text-background"
                  : ""
              }
            `}
          >
            {searchOpen ? (
              <X
                size={19}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <Search
                size={19}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
          </button>


          {/* Contact and feedback */}

          <Link
            href="/contact"

            onClick={closePanel}

            aria-label="Contact and feedback"

            aria-current={
              isActive(path, "/contact")
                ? "page"
                : undefined
            }

            className="
              btn btn-ghost

              size-11 p-0

              hover:bg-foreground
              hover:text-background

              lg:h-11
              lg:w-auto
              lg:bg-surface-alt
              lg:px-4
            "
          >
            <MessageSquare
              size={19}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />

            <span className="hidden lg:inline">
              Contact
            </span>
          </Link>


          {/* Mobile menu button */}

          <button
            ref={menuRef}
            type="button"

            aria-label={
              menuOpen
                ? "Close menu"
                : "Open menu"
            }

            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"

            onClick={() =>
              togglePanel("menu")
            }

            className={`
              ${iconButton}

              lg:hidden

              ${
                menuOpen
                  ? "bg-foreground text-background"
                  : ""
              }
            `}
          >
            {menuOpen ? (
              <X
                size={21}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <Menu
                size={21}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
          </button>

        </div>

      </div>


      {/* ========================================
          SEARCH POPUP
      ======================================== */}

      <div
        id="navbar-search"
        hidden={!searchOpen}

        className="
          pointer-events-none

          absolute inset-x-0
          top-full
        "
      >
        <div
          className="
            container-main

            flex justify-end
          "
        >
          <div
            className="
              pointer-events-auto

              w-full max-w-[400px]

              max-h-[calc(100dvh_-_var(--navbar-height)_-_16px)]

              overflow-y-auto

              rounded-lg

              bg-surface
              shadow-popup

              p-4 sm:p-5
            "
          >

            {/* Search form */}

            <form
              role="search"
              onSubmit={searchPage}
            >

              <label
                htmlFor="search-page"

                className="
                  form-label
                  mb-3 block
                "
              >
                Search pages
              </label>


              <div className="flex items-center gap-2">

                <div
                  className="
                    relative
                    min-w-0 flex-1
                  "
                >

                  <Search
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"

                    className="
                      pointer-events-none

                      absolute left-3 top-1/2

                      -translate-y-1/2
                      text-muted
                    "
                  />


                  <input
                    id="search-page"
                    ref={inputRef}

                    type="search"
                    value={query}

                    placeholder="Search a page..."

                    autoComplete="off"
                    enterKeyHint="search"

                    aria-invalid={
                      Boolean(searchError)
                    }

                    aria-describedby={
                      searchError
                        ? "navbar-search-error"
                        : undefined
                    }

                    onChange={(event) => {
                      setQuery(event.target.value);
                      setSearchError("");
                    }}

                    className="
                      form-input
                      pl-10
                    "
                  />

                </div>


                <button
                  type="submit"

                  className="
                    btn btn-secondary
                    shrink-0
                  "
                >
                  Search
                </button>

              </div>


              {/* Inline error */}

              {searchError && (
                <p
                  id="navbar-search-error"
                  role="status"

                  className="
                    form-error
                    mt-2 wrap-anywhere
                  "
                >
                  {searchError}
                </p>
              )}

            </form>


            {/* Quick links */}

            <div className="mt-4">

              <p
                className="
                  text-sm
                  font-medium
                  text-foreground
                "
              >
                Quick links
              </p>


              <div
                className="
                  mt-1

                  flex flex-wrap
                  gap-x-4
                "
              >
                {pages.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}

                    onClick={closePanel}

                    className="
                      link-hover

                      inline-flex min-h-11
                      items-center

                      text-sm
                    "
                  >
                    {label}
                  </Link>
                ))}

              </div>

            </div>

          </div>
        </div>
      </div>


      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <nav
        id="mobile-navigation"

        aria-label="Mobile navigation"

        hidden={!menuOpen}

        className="
          absolute inset-x-0
          top-full

          max-h-[calc(100dvh_-_var(--navbar-height))]
          overflow-y-auto

          bg-surface
          shadow-popup

          lg:hidden
        "
      >
        <div className="container-main py-3">

          <NavigationLinks
            path={path}
            items={pages}
            mobile
            onNavigate={closePanel}
          />

        </div>
      </nav>

    </header>
  );
}