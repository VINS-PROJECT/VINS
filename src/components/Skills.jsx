
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  LayoutDashboard,
  Code2,
  ChartNoAxesCombined,
} from "lucide-react";

const tabs = [
  {
    key: "about",
    label: "About Me",
  },
  {
    key: "project",
    label: "Projects",
  },
];

const contents = {
  about: {
    title: "Creating digital products with purpose.",
    description:
      "I'm Kevin Simorangkir, an informatics graduate focused on crafting meaningful digital experiences through design, technology, and analytical thinking.",
    button: "Get to Know Me",
    href: "/about",
  },
  project: {
    title: "Turning ideas into digital experiences.",
    description:
      "Explore my collection of projects, ranging from UI/UX design and web development to data analysis and creative digital solutions.",
    button: "View Projects",
    href: "/projects",
  },
};

const categories = [
  {
    title: "UI/UX Design",
    description: "User-centered digital experiences",
    icon: LayoutDashboard,
  },
  {
    title: "Web Development",
    description: "Modern and responsive websites",
    icon: Code2,
  },
  {
    title: "Data Analysis",
    description: "Data-driven insights and solutions",
    icon: ChartNoAxesCombined,
  },
];

export default function AboutProjectSection() {
  const [active, setActive] = useState("about");

  const reduceMotion = useReducedMotion();

  const isAbout = active === "about";
  const current = contents[active];

  return (
    <section
      id="discover"
      aria-labelledby="discover-title"
      className="section-space bg-white"
    >
      <div className="container-main">
        <div
          className="
            mb-12
            flex flex-col gap-6
            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <h2
            id="discover-title"
            className="heading-xl"
          >
            Discover

            <span
              className="
                block
                text-[var(--color-brand-ink)]
              "
            >
              My Work.
            </span>
          </h2>

          <div
            role="group"
            aria-label="Discover content"
            className="
              flex w-fit items-center gap-1
              rounded-[var(--radius-md)]
              border border-[var(--color-border)]
              bg-white p-1
            "
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                aria-pressed={active === tab.key}
                className={`
                  rounded-[var(--radius-sm)]
                  px-5 py-3
                  text-sm font-medium
                  whitespace-nowrap
                  transition-colors
                  sm:px-7

                  ${
                    active === tab.key
                      ? `
                        bg-[var(--color-brand)]
                        text-[var(--color-on-brand)]
                      `
                      : `
                        text-[var(--color-muted)]
                        hover:bg-[var(--color-brand-soft)]
                        hover:text-[var(--color-brand-ink)]
                      `
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="
            grid gap-5
            md:grid-cols-2
            lg:gap-6
          "
        >
          <motion.div
            layout={!reduceMotion}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: "easeInOut",
            }}
            className={`
              min-w-0
              ${isAbout ? "order-1" : "order-2"}
            `}
          >
            <div
              className="
                relative h-full
                min-h-[360px]
                overflow-hidden
                rounded-[var(--radius-lg)]
                border border-[var(--color-border)]
                bg-[var(--color-surface-alt)]
                md:min-h-[460px]
                lg:min-h-[520px]
              "
            >
              {isAbout ? (
                <motion.div
                  key="about-image"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0 }
                  }
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/hero.png"
                    alt="Kevin Simorangkir"
                    fill
                    sizes="(min-width: 1440px) 660px, (min-width: 768px) 50vw, 100vw"
                    className="object-contain object-bottom"
                  />

                  <div
                    aria-hidden="true"
                    className="
                      absolute bottom-0 left-0
                      h-1 w-20
                      bg-[var(--color-brand)]
                    "
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="project-content"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                  }}
                  className="
                    flex h-full min-h-[360px]
                    flex-col justify-center
                    p-7
                    md:min-h-[460px]
                    lg:min-h-[520px] lg:p-12
                  "
                >
                  {categories.map((category, index) => {
                    const Icon = category.icon;

                    return (
                      <div
                        key={category.title}
                        className="
                          group flex items-center
                          gap-4
                          border-b
                          border-[var(--color-border)]
                          py-7
                          last:border-b-0
                          lg:gap-6
                        "
                      >
                        <div
                          className="
                            grid size-12 shrink-0
                            place-items-center
                            rounded-[var(--radius-md)]
                            bg-[var(--color-brand-soft)]
                            text-[var(--color-brand-ink)]
                            lg:size-14
                          "
                        >
                          <Icon
                            size={24}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3
                            className="
                              text-lg font-semibold
                              tracking-tight
                              lg:text-xl
                            "
                          >
                            {category.title}
                          </h3>

                          <p className="mt-1 text-sm text-muted">
                            {category.description}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="
                            hidden text-xs
                            font-medium
                            text-[var(--color-brand-ink)]
                            sm:block
                          "
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div
            layout={!reduceMotion}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: "easeInOut",
            }}
            className={`
              min-w-0
              ${isAbout ? "order-2" : "order-1"}
            `}
          >
            <div
              className="
                flex h-full
                min-h-[360px]
                items-center
                rounded-[var(--radius-lg)]
                border border-[var(--color-border)]
                bg-white
                p-7
                transition-colors
                hover:border-[var(--color-brand)]
                md:min-h-[460px]
                lg:min-h-[520px] lg:p-12
              "
            >
              <motion.div
                key={active}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease: "easeOut",
                }}
                className="w-full"
              >
                <h3
                  className="
                    heading-lg
                    max-w-xl
                    text-[var(--color-foreground)]
                  "
                >
                  {current.title}
                </h3>

                <p
                  className="
                    body-large
                    mt-6 max-w-lg
                  "
                >
                  {current.description}
                </p>

                <Link
                  href={current.href}
                  className="btn btn-primary group mt-8"
                >
                  {current.button}

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      motion-safe:transition-transform
                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:-translate-y-0.5
                    "
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
