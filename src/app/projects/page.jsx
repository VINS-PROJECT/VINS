
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { projectsData } from "@/data/projects";

const categories = [
  {
    key: "all",
    label: "All",
  },
  ...Array.from(
    new Set(
      projectsData
        .map((project) => project.category)
        .filter(Boolean)
    )
  ).map((category) => ({
    key: category,
    label: category === "UI/UX Design" ? "UI/UX" : category,
  })),
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "all"
      ? projectsData
      : projectsData.filter(
          (project) => project.category === filter
        );

  return (
    <main className="section-space bg-white font-sans text-[var(--color-foreground)]">
      <div className="container-main">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mb-10 lg:mb-14"
        >
          <h1 className="display">
            Selected{" "}
            <span className="text-[var(--color-brand-ink)]">
              Projects.
            </span>
          </h1>

          <p className="body-large mt-6 max-w-2xl">
            A collection of digital products, interfaces,
            and creative solutions that I have designed
            and developed.
          </p>
        </motion.header>

        <div
          className="
            mb-8 flex flex-col gap-5
            sm:flex-row sm:items-center
            sm:justify-between lg:mb-10
          "
        >
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                aria-pressed={filter === item.key}
                className={`
                  rounded-[var(--radius-sm)]
                  border px-4 py-2.5
                  text-sm font-medium
                  transition-colors
                  ${
                    filter === item.key
                      ? `
                        border-[var(--color-brand)]
                        bg-[var(--color-brand)]
                        text-[var(--color-on-brand)]
                      `
                      : `
                        border-[var(--color-border)]
                        bg-white
                        text-[var(--color-muted)]
                        hover:border-[var(--color-brand)]
                        hover:text-[var(--color-brand-ink)]
                      `
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span
            aria-live="polite"
            className="shrink-0 text-sm tabular-nums text-muted"
          >
            {filtered.length}{" "}
            {filtered.length === 1 ? "Project" : "Projects"}
          </span>
        </div>

        {filtered.length > 0 ? (
          <div
            className="
              grid auto-rows-fr gap-5
              md:grid-cols-2 lg:gap-7
            "
          >
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        ) : (
          <div
            className="
              flex min-h-[360px]
              flex-col items-center justify-center
              rounded-[var(--radius-lg)]
              border border-dashed
              border-[var(--color-border)]
              px-6 py-16 text-center
            "
          >
            <div
              className="
                grid size-20 place-items-center
                rounded-[var(--radius-lg)]
                bg-[var(--color-brand-soft)]
                text-[var(--color-brand-ink)]
              "
            >
              <FolderOpen
                size={34}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <h2 className="mt-6 text-xl font-semibold">
              No projects found.
            </h2>

            <p className="body-large mt-3">
              There are no projects in this category yet.
            </p>

            <button
              type="button"
              onClick={() => setFilter("all")}
              className="btn btn-secondary mt-7"
            >
              View All Projects
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function ProjectCard({ project, index, reduceMotion }) {
  const technologies = Array.isArray(project.tech)
    ? project.tech
    : [];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: "easeOut",
      }}
      className="h-full min-w-0"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="
          group flex h-full flex-col
          overflow-hidden
          rounded-[var(--radius-lg)]
          border border-[var(--color-border)]
          bg-white
          transition-[border-color,box-shadow]
          duration-300
          hover:border-[var(--color-brand)]
          hover:shadow-[var(--shadow-soft)]
        "
      >
        <div
          className="
            relative aspect-[16/10]
            w-full overflow-hidden
            bg-[var(--color-surface-alt)]
          "
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="
              (min-width: 1440px) 658px,
              (min-width: 768px) 50vw,
              100vw
            "
            className="
              object-cover
              motion-safe:transition-transform
              motion-safe:duration-700
              motion-safe:group-hover:scale-105
            "
          />
        </div>

        <div className="flex flex-1 flex-col p-6 lg:p-7">
          <div className="flex items-center justify-between gap-4">
            <span
              className="
                text-[11px] font-semibold
                uppercase tracking-[0.12em]
                text-[var(--color-brand-ink)]
              "
            >
              {project.category}
            </span>

            {project.year && (
              <span className="shrink-0 text-xs tabular-nums text-muted">
                {project.year}
              </span>
            )}
          </div>

          <h2
            className="
              mt-3 text-2xl font-semibold
              leading-snug tracking-[-0.035em]
              text-[var(--color-foreground)]
              transition-colors
              group-hover:text-[var(--color-brand-ink)]
              lg:text-3xl
            "
          >
            {project.title}
          </h2>

          {technologies.length > 0 && (
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {technologies.slice(0, 4).map((tech) => (
                <li
                  key={tech}
                  className="
                    rounded-[var(--radius-sm)]
                    bg-[var(--color-surface-alt)]
                    px-3 py-1.5
                    text-xs font-medium
                    text-[var(--color-muted)]
                    transition-colors
                    group-hover:bg-[var(--color-brand-soft)]
                    group-hover:text-[var(--color-brand-ink)]
                  "
                >
                  {tech}
                </li>
              ))}

              {technologies.length > 4 && (
                <li
                  className="
                    rounded-[var(--radius-sm)]
                    bg-[var(--color-surface-alt)]
                    px-3 py-1.5
                    text-xs font-medium text-muted
                  "
                >
                  +{technologies.length - 4}
                </li>
              )}
            </ul>
          )}

          <div className="mt-auto pt-6">
            <div
              className="
                flex items-center justify-between gap-4
                border-t border-[var(--color-border)]
                pt-4
              "
            >
              <span
                className="
                  text-sm font-semibold
                  text-[var(--color-brand-ink)]
                "
              >
                View Project
              </span>

              <div
                className="
                  grid size-10 shrink-0
                  place-items-center
                  rounded-[var(--radius-sm)]
                  bg-[var(--color-surface-alt)]
                  text-[var(--color-brand-ink)]
                  transition-colors
                  group-hover:bg-[var(--color-brand)]
                  group-hover:text-[var(--color-on-brand)]
                "
              >
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    motion-safe:transition-transform
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
