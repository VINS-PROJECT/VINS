"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  FolderOpen,
  ImageOff,
  Maximize2,
} from "lucide-react";

import { projectsData } from "@/data/projects";
import ProjectPreview from "@/components/projects/ProjectPreview";


/* ========================================
   PROJECT CONFIGURATION
======================================== */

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

    label:
      category === "UI/UX Design"
        ? "UI/UX"
        : category,
  })),
];


/* ========================================
   PROJECT DISPLAY MODE
======================================== */

function isPreviewProject(project) {
  if (project.displayMode === "detail") {
    return false;
  }

  return (
    project.displayMode === "preview" ||
    project.category === "Graphic Design"
  );
}


/* ========================================
   PAGE HEADER
======================================== */

function ProjectsHeader() {
  return (
    <header className="mb-6 md:mb-8">
      <h1
        id="projects-title"
        className="display text-foreground"
      >
        Projects
      </h1>

      <p
        className="
          mt-3 max-w-[65ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        A collection of my work across design,
        development, and data analysis.
      </p>
    </header>
  );
}


/* ========================================
   PROJECT FILTER
======================================== */

function ProjectFilter({
  filter,
  onFilter,
  total,
}) {
  return (
    <div
      className="
        mb-6

        flex flex-wrap
        items-center justify-between

        gap-x-4 gap-y-3

        md:mb-8
      "
    >
      <div
        role="group"
        aria-label="Filter projects"

        className="
          flex flex-wrap
          items-center gap-2
        "
      >
        {categories.map((category) => {
          const active =
            filter === category.key;

          return (
            <button
              key={category.key}
              type="button"

              onClick={() =>
                onFilter(category.key)
              }

              aria-pressed={active}
              aria-controls="projects-results"

              className={`
                min-h-11
                max-w-full

                rounded-sm

                px-4 py-2

                text-sm
                font-medium
                leading-relaxed

                motion-safe:transition-colors
                motion-safe:duration-200

                ${
                  active
                    ? `
                      bg-foreground
                      text-background
                    `
                    : `
                      bg-surface-alt
                      text-muted

                      hover:bg-foreground
                      hover:text-background
                    `
                }
              `}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"

        className="
          text-sm
          tabular-nums
          text-muted
        "
      >
        {total}{" "}
        {total === 1 ? "Project" : "Projects"}
      </p>
    </div>
  );
}


/* ========================================
   PROJECT THUMBNAIL
======================================== */

function ProjectThumbnail({ project }) {
  const [failed, setFailed] = useState(false);

  const preview = isPreviewProject(project);

  return (
    <div
      className="
        relative

        aspect-[16/10]
        w-full

        overflow-hidden
        rounded-lg
        bg-surface-alt
      "
    >
      {project.image && !failed ? (
        <Image
          src={project.image}
          alt={project.imageAlt || ""}

          fill
          unoptimized
          draggable={false}

          onError={() => setFailed(true)}

          sizes="
            (max-width: 767px) 100vw,
            (max-width: 1279px) 50vw,
            620px
          "

          className={`
            ${
              preview
                ? "object-contain"
                : "object-cover"
            }

            motion-safe:transition-transform
            motion-safe:duration-300
            motion-safe:group-hover:scale-[1.025]
          `}
        />
      ) : (
        <div
          className="
            absolute inset-0

            flex flex-col
            items-center justify-center

            gap-2 p-4

            text-center
            text-muted
          "
        >
          <ImageOff
            size={26}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span className="text-xs">
            Preview unavailable
          </span>
        </div>
      )}
    </div>
  );
}


/* ========================================
   PROJECT TECHNOLOGIES
======================================== */

function ProjectTechnologies({
  technologies = [],
}) {
  if (!technologies.length) {
    return null;
  }

  const visible =
    technologies.slice(0, 4);

  const remaining =
    technologies.length - visible.length;

  return (
    <ul
      aria-label="Project technologies"

      className="
        mt-2

        flex flex-wrap
        items-center

        gap-x-2 gap-y-1

        text-xs
        leading-relaxed
        text-muted
      "
    >
      {visible.map((tech, index) => (
        <li
          key={`${tech}-${index}`}

          className="
            inline-flex
            items-center gap-2
          "
        >
          {index > 0 && (
            <span aria-hidden="true">
              ·
            </span>
          )}

          <span className="wrap-anywhere">
            {tech}
          </span>
        </li>
      ))}

      {remaining > 0 && (
        <li>
          <span aria-hidden="true">
            ·{" "}
          </span>

          +{remaining} more
        </li>
      )}
    </ul>
  );
}


/* ========================================
   PROJECT CARD
======================================== */

function ProjectCard({
  project,
  onPreview,
}) {
  const preview = isPreviewProject(project);

  const technologies =
    Array.isArray(project.tech)
      ? project.tech
      : [];

  const titleId =
    `project-title-${project.slug}`;

  const ActionIcon =
    preview ? Maximize2 : ArrowUpRight;

  const actionClass = `
    absolute inset-0 z-10

    cursor-pointer
    rounded-lg

    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-foreground
  `;

  return (
    <article
      className="
        group relative
        h-full min-w-0
        rounded-lg
      "
    >

      {/* Project thumbnail */}

      <ProjectThumbnail
        key={`${project.slug}-${project.image}`}
        project={project}
      />


      {/* Project information */}

      <div className="pt-3 md:pt-4">

        {/* Category and year */}

        <div
          className="
            flex flex-wrap
            items-center justify-between

            gap-x-3 gap-y-1

            text-xs
            leading-relaxed
            text-muted
          "
        >
          {project.category && (
            <span>
              {project.category}
            </span>
          )}

          {project.year && (
            <span className="tabular-nums">
              {project.year}
            </span>
          )}
        </div>


        {/* Project title and icon */}

        <div
          className="
            mt-2

            flex items-start
            justify-between gap-3
          "
        >
          <h2
            id={titleId}

            className="
              min-w-0 flex-1
              wrap-anywhere

              text-lg
              font-semibold
              leading-snug
              tracking-tight

              text-foreground
              underline-offset-4

              group-hover:underline
              group-focus-within:underline

              lg:text-xl
            "
          >
            {project.title}
          </h2>

          <span
            aria-hidden="true"

            className="
              grid size-10
              shrink-0
              place-items-center

              rounded-sm

              bg-surface-alt
              text-foreground

              motion-safe:transition-colors
              motion-safe:duration-200

              group-hover:bg-foreground
              group-hover:text-background

              group-focus-within:bg-foreground
              group-focus-within:text-background
            "
          >
            <ActionIcon
              size={19}
              strokeWidth={1.75}
            />
          </span>
        </div>


        {/* Technologies */}

        <ProjectTechnologies
          technologies={technologies}
        />

      </div>


      {/* Project interaction */}

      {preview ? (
        <button
          type="button"

          aria-labelledby={titleId}
          aria-haspopup="dialog"

          onClick={(event) =>
            onPreview(
              project,
              event.currentTarget
            )
          }

          className={actionClass}
        />
      ) : (
        <Link
          href={`/projects/${project.slug}`}
          aria-labelledby={titleId}
          className={actionClass}
        />
      )}

    </article>
  );
}


/* ========================================
   EMPTY STATE
======================================== */

function EmptyState({
  onReset,
  hasProjects,
}) {
  return (
    <div
      className="
        flex min-h-[280px]
        flex-col

        items-center justify-center

        rounded-lg
        bg-surface-alt

        px-5 py-10
        text-center
      "
    >
      <div
        className="
          grid size-14
          place-items-center

          rounded-lg
          bg-background

          text-muted
        "
      >
        <FolderOpen
          size={27}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <h2
        className="
          mt-4

          text-lg
          font-semibold
          text-foreground
        "
      >
        No projects found
      </h2>

      <p
        className="
          mt-2 max-w-sm

          text-sm
          leading-relaxed
          text-muted
        "
      >
        {hasProjects
          ? "There are no projects in this category."
          : "New projects will appear here when available."}
      </p>

      {hasProjects && (
        <button
          type="button"
          onClick={onReset}
          className="btn btn-secondary mt-5"
        >
          View all projects
        </button>
      )}
    </div>
  );
}


/* ========================================
   PROJECTS PAGE
======================================== */

export default function ProjectsPage() {
  const [filter, setFilter] =
    useState("all");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const previewTriggerRef =
    useRef(null);


  /* Filter projects */

  const filtered =
    filter === "all"
      ? projectsData
      : projectsData.filter(
          (project) =>
            project.category === filter
        );


  /* Open image preview */

  function openPreview(project, trigger) {
    previewTriggerRef.current = trigger;

    setSelectedProject(project);
  }


  /* Close image preview */

  function closePreview() {
    setSelectedProject(null);

    previewTriggerRef.current?.focus({
      preventScroll: true,
    });

    previewTriggerRef.current = null;
  }


  return (
    <section
      aria-labelledby="projects-title"

      className="
        w-full

        bg-background
        font-sans
        text-foreground

        pt-8 pb-12

        md:pt-10 md:pb-14
        lg:pt-14 lg:pb-16
      "
    >
      <div className="container-main">

        {/* Page header */}

        <ProjectsHeader />


        {/* Category filters */}

        <ProjectFilter
          filter={filter}
          onFilter={setFilter}
          total={filtered.length}
        />


        {/* Project gallery */}

        <div id="projects-results">

          {filtered.length > 0 ? (
            <div
              className="
                projects-grid

                grid grid-cols-1

                gap-x-6 gap-y-8

                md:grid-cols-2
                lg:gap-y-10
              "
            >
              {filtered.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onPreview={openPreview}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              hasProjects={
                projectsData.length > 0
              }

              onReset={() =>
                setFilter("all")
              }
            />
          )}

        </div>

      </div>


      {/* Graphic design preview */}

      {selectedProject && (
        <ProjectPreview
          key={selectedProject.slug}
          project={selectedProject}
          onClose={closePreview}
        />
      )}

    </section>
  );
}