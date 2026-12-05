
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  BriefcaseBusiness,
  ChevronRight,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Present",
    type: "Full-time",
    logo: null,
    current: true,
  },
  {
    id: 2,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Month Year",
    type: "Contract",
    logo: null,
    current: false,
  },
  {
    id: 3,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Month Year",
    type: "Internship",
    logo: null,
    current: false,
  },
  {
    id: 4,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Month Year",
    type: "Internship",
    logo: null,
    current: false,
  },
  {
    id: 5,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Month Year",
    type: "Part-time",
    logo: null,
    current: false,
  },
  {
    id: 6,
    position: "Job Position",
    company: "Company Name",
    period: "Month Year — Month Year",
    type: "Freelance",
    logo: null,
    current: false,
  },
];

const ITEMS_PER_ROW = 5;

const rows = Array.from(
  {
    length: Math.ceil(
      experiences.length / ITEMS_PER_ROW
    ),
  },
  (_, index) =>
    experiences.slice(
      index * ITEMS_PER_ROW,
      (index + 1) * ITEMS_PER_ROW
    )
);

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="
        section-space
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div className="container-main">
        <div className="mb-14 lg:mb-20">
          <h2
            id="experience-title"
            className="heading-xl"
          >
            Work{" "}
            <span className="text-[var(--color-brand-ink)]">
              Experience.
            </span>
          </h2>

          <p className="body-large mt-5 max-w-2xl">
            A journey of professional growth, learning,
            and meaningful contributions across design,
            technology, and data.
          </p>
        </div>

        <div className="w-full">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex}>
              <ol
                start={rowIndex * ITEMS_PER_ROW + 1}
                className="
                  grid gap-x-6 gap-y-12
                  sm:grid-cols-2
                  md:grid-cols-3
                  xl:grid-cols-5
                  xl:gap-x-0
                "
              >
                {row.map((experience, index) => (
                  <motion.li
                    key={experience.id}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 12 }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion ? 0 : index * 0.08,
                      ease: "easeOut",
                    }}
                    className="
                      group relative
                      flex min-w-0 flex-col
                      items-center
                      px-4 text-center
                    "
                  >
                    <div
                      className="
                        relative
                        grid size-20
                        shrink-0
                        place-items-center

                        rounded-[var(--radius-lg)]
                        border
                        border-[var(--color-brand)]

                        bg-[var(--color-surface-alt)]

                        transition-colors
                        duration-300

                        group-hover:bg-[var(--color-brand-soft)]
                      "
                    >
                      {experience.logo ? (
                        <Image
                          src={experience.logo}
                          alt={`${experience.company} logo`}
                          width={52}
                          height={52}
                          className="
                            size-12
                            object-contain
                          "
                        />
                      ) : (
                        <BriefcaseBusiness
                          size={30}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="
                            text-[var(--color-brand-ink)]
                          "
                        />
                      )}

                      <span
                        aria-hidden="true"
                        className={`
                          absolute -right-2 -top-2
                          grid size-6
                          place-items-center
                          rounded-full
                          border-2 border-white
                          text-[10px] font-semibold

                          ${
                            experience.current
                              ? `
                                bg-[var(--color-brand)]
                                text-[var(--color-on-brand)]
                              `
                              : `
                                bg-[var(--color-surface-alt)]
                                text-[var(--color-muted)]
                              `
                          }
                        `}
                      >
                        {String(
                          rowIndex * ITEMS_PER_ROW +
                            index +
                            1
                        ).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className="
                        mt-5
                        text-base
                        font-semibold
                        leading-snug
                        tracking-tight
                        text-[var(--color-foreground)]
                      "
                    >
                      {experience.position}
                    </h3>

                    <p
                      className="
                        mt-2 text-sm
                        font-medium
                        text-[var(--color-muted)]
                      "
                    >
                      {experience.company}
                    </p>

                    <p
                      className="
                        mt-2 text-xs
                        font-medium
                        leading-relaxed
                        text-[var(--color-brand-ink)]
                      "
                    >
                      {experience.period}
                    </p>

                    <span
                      className="
                        mt-3
                        inline-flex
                        rounded-[var(--radius-sm)]
                        bg-[var(--color-surface-alt)]
                        px-3 py-1
                        text-[11px]
                        font-medium
                        text-[var(--color-muted)]
                      "
                    >
                      {experience.type}
                    </span>

                    {index < row.length - 1 && (
                      <ChevronRight
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="
                          absolute
                          -right-[11px]
                          top-[29px]
                          hidden
                          text-[var(--color-brand)]
                          xl:block
                        "
                      />
                    )}
                  </motion.li>
                ))}
              </ol>

              {rowIndex < rows.length - 1 && (
                <div
                  aria-hidden="true"
                  className="
                    relative
                    my-8
                    h-px
                    bg-[var(--color-border)]
                    xl:mx-[10%]
                    xl:my-8
                    xl:h-16
                    xl:bg-transparent
                  "
                >
                  <svg
                    viewBox="0 0 1000 64"
                    preserveAspectRatio="none"
                    className="
                      hidden h-full w-full
                      overflow-visible
                      xl:block
                    "
                    fill="none"
                  >
                    <path
                      d="
                        M 1000 0
                        V 12
                        Q 1000 32 980 32
                        H 20
                        Q 0 32 0 52
                        V 64
                      "
                      stroke="var(--color-brand)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="
                      absolute
                      -bottom-1
                      -left-2
                      hidden size-4
                      xl:block
                    "
                  >
                    <path
                      d="M 3 6 L 8 11 L 13 6"
                      stroke="var(--color-brand)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
