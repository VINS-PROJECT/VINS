"use client";

import { useState } from "react";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  GraduationCap,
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
    title: "A little about me.",
    description:
      "I'm an informatics graduate interested in UI/UX design, web development, and data analysis.",
    detail:
      "My projects reflect how I approach problems through design and technology.",
    button: "More about me",
    href: "/about",
  },

  project: {
    title: "Projects and case studies.",
    description:
      "A collection of my work in interface design, website development, and data analysis.",
    detail: null,
    button: "View all projects",
    href: "/projects",
  },
};

const profile = [
  {
    label: "Education",
    title: "Informatics",
    icon: GraduationCap,
  },
  {
    label: "Design",
    title: "UI/UX Design",
    icon: LayoutDashboard,
  },
  {
    label: "Development",
    title: "Web Development",
    icon: Code2,
  },
  {
    label: "Analytics",
    title: "Data Analysis",
    icon: ChartNoAxesCombined,
  },
];

const categories = [
  {
    title: "UI/UX Design",
    description: "Interfaces and interactive prototypes",
    icon: LayoutDashboard,
  },
  {
    title: "Web Development",
    description: "Responsive and functional websites",
    icon: Code2,
  },
  {
    title: "Data Analysis",
    description: "Dashboards and analytical insights",
    icon: ChartNoAxesCombined,
  },
];


/* Profile overview */

function ProfileOverview() {
  return (
    <ul className="grid gap-4">
      {profile.map((item) => {
        const Icon = item.icon;

        return (
          <li
            key={item.label}
            className="flex items-center gap-3"
          >
            <div
              className="
                grid size-10 shrink-0
                place-items-center
                rounded-md
                bg-background
                text-foreground
              "
            >
              <Icon
                size={19}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted">
                {item.label}
              </p>

              <p className="mt-0.5 text-sm font-medium">
                {item.title}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}


/* Project categories */

function ProjectCategories() {
  return (
    <ul className="grid gap-5">
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <li
            key={category.title}
            className="flex items-start gap-3"
          >
            <div
              className="
                grid size-11 shrink-0
                place-items-center

                rounded-md
                bg-background
                text-foreground
              "
            >
              <Icon
                size={21}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h3
                className="
                  text-[15px]
                  font-semibold
                  leading-relaxed
                "
              >
                {category.title}
              </h3>

              <p className="mt-1 text-sm text-muted">
                {category.description}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}


/* Main section */

export default function AboutProjectSection() {
  const [active, setActive] = useState("about");

  const reduceMotion = useReducedMotion();

  const isAbout = active === "about";
  const current = contents[active];

  const transition = {
    duration: reduceMotion ? 0 : 0.25,
    ease: "easeInOut",
  };

  return (
    <section
      id="discover"
      aria-labelledby="discover-title"
      className="
        w-full
        bg-background
        text-foreground

        py-6
        md:py-8
        lg:py-10
      "
    >
      <div className="container-main">

        {/* Section heading and content switch */}

        <div
          className="
            mb-5
            flex flex-col gap-3

            sm:flex-row
            sm:items-center
            sm:justify-between

            md:mb-6
          "
        >
          <h2
            id="discover-title"
            className="heading-lg"
          >
            Explore my portfolio
          </h2>

          <div
            role="group"
            aria-label="Portfolio content"
            className="
              inline-flex w-fit
              shrink-0 items-center gap-1

              rounded-md
              bg-surface-alt
              p-1
            "
          >
            {tabs.map((tab) => {
              const selected = active === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActive(tab.key)}
                  aria-pressed={selected}
                  aria-controls="discover-content"
                  className={`
                    min-h-11
                    whitespace-nowrap

                    rounded-sm
                    px-4

                    text-sm font-medium
                    transition-colors duration-200

                    ${
                      selected
                        ? "bg-foreground text-background"
                        : `
                          text-muted
                          hover:bg-foreground
                          hover:text-background
                        `
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>


        {/* Content layout */}

        <div
          id="discover-content"
          className="
            grid items-stretch
            gap-4

            md:grid-cols-2
            md:gap-6

            lg:gap-8
          "
        >

          {/* Text content */}

          <motion.div
            layout={reduceMotion ? false : "position"}
            transition={transition}
            className={`
              order-1
              flex min-w-0
              items-center

              py-2
              md:px-4 md:py-6
              lg:px-6

              ${isAbout ? "md:order-2" : "md:order-1"}
            `}
          >
            <motion.div
              key={active}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 5 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={transition}
              className="w-full"
            >
              <h3 className="heading-md">
                {current.title}
              </h3>

              <p
                className="
                  mt-3
                  max-w-[55ch]

                  text-[15px]
                  leading-[1.75]
                  text-muted
                "
              >
                {current.description}
              </p>

              {current.detail && (
                <p
                  className="
                    mt-2
                    max-w-[55ch]

                    text-[15px]
                    leading-[1.75]
                    text-muted
                  "
                >
                  {current.detail}
                </p>
              )}

              <Link
                href={current.href}
                className="btn btn-primary mt-5"
              >
                {current.button}

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>


          {/* Profile or project overview */}

          <motion.div
            layout={reduceMotion ? false : "position"}
            transition={transition}
            className={`
              order-2 min-w-0

              ${
                isAbout
                  ? "md:order-1"
                  : "md:order-2"
              }
            `}
          >
            <div
              className="
                flex h-full
                flex-col justify-center

                rounded-lg
                bg-surface-alt

                p-5
                md:p-6
              "
            >
              <motion.div
                key={active}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={transition}
              >
                {isAbout ? (
                  <ProfileOverview />
                ) : (
                  <ProjectCategories />
                )}
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}