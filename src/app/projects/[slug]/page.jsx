
"use client";

import { use, useState, useRef } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  User,
  Users,
  Hash,
  X,
  FileText,
  Github,
  Globe,
  Figma,
  CircleCheck,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projectsData } from "@/data/projects";

export default function ProjectDetail({ params }) {
  const { slug } = use(params);
  const reduceMotion = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const dialogRef = useRef(null);

  const project = projectsData.find(
    (item) => item.slug === slug
  );

  if (!project) return notFound();

  const gallery = project.gallery ?? [];
  const technologies = project.tech ?? [];
  const features = project.features ?? [];

  const metadata = [
    {
      icon: CalendarDays,
      value: project.year,
    },
    {
      icon: User,
      value: project.role,
    },
    {
      icon: Users,
      value: project.team,
    },
    {
      icon: Hash,
      value: project.category,
    },
  ].filter((item) => item.value);

  const resources = [
    {
      icon: Globe,
      label: "Live Demo",
      href: project.links?.live,
      primary: true,
    },
    {
      icon: Github,
      label: "GitHub",
      href: project.links?.github,
    },
    {
      icon: Figma,
      label: "Figma",
      href: project.links?.figma,
    },
    {
      icon: FileText,
      label: "Case Study PDF",
      href: project.links?.pdf,
    },
  ].filter((item) => item.href);

  function openGallery(index) {
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function previousImage() {
    setSelectedIndex((previous) =>
      (previous - 1 + gallery.length) % gallery.length
    );
  }

  function nextImage() {
    setSelectedIndex((previous) =>
      (previous + 1) % gallery.length
    );
  }

  function handleGalleryKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }
  }

  return (
    <main className="section-space bg-white font-sans text-[var(--color-foreground)]">
      <div className="container-main">
        <article className="mx-auto w-full max-w-[1120px]">
          <Link
            href="/projects"
            className="
              group mb-10
              inline-flex min-h-11
              items-center gap-2
              text-sm font-medium
              text-[var(--color-muted)]
              transition-colors
              hover:text-[var(--color-brand-ink)]
              lg:mb-12
            "
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                motion-safe:transition-transform
                motion-safe:group-hover:-translate-x-1
              "
            />

            Back to Projects
          </Link>

          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
          >
            <span
              className="
                text-xs font-semibold
                uppercase tracking-[0.14em]
                text-[var(--color-brand-ink)]
              "
            >
              {project.category}
            </span>

            <h1
              className="
                mt-5
                text-[clamp(2.5rem,5vw,4.5rem)]
                font-semibold
                leading-[1.12]
                tracking-[-0.05em]
                text-[var(--color-foreground)]
              "
            >
              {project.title}
            </h1>

            {project.desc && (
              <p className="body-large mt-6 w-full text-justify md:text-lg">
                {project.desc}
              </p>
            )}

            <div
              className="
                mt-7 flex flex-wrap
                items-center gap-x-6 gap-y-3
                text-sm text-muted
              "
            >
              {metadata.map(({ icon: Icon, value }, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0"
                  />

                  {value}
                </span>
              ))}
            </div>
          </motion.header>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
            className="
              relative mt-10
              aspect-video w-full
              overflow-hidden
              rounded-[var(--radius-lg)]
              border border-[var(--color-border)]
              bg-[var(--color-surface-alt)]
              lg:mt-12
            "
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(min-width: 1280px) 1120px, 100vw"
              className="object-cover"
            />
          </motion.div>

          {technologies.length > 0 && (
            <ProjectSection title="Tech Stack">
              <ul className="flex flex-wrap gap-2.5">
                {technologies.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="
                      rounded-[var(--radius-sm)]
                      border border-[var(--color-border)]
                      bg-[var(--color-surface-alt)]
                      px-4 py-2.5
                      text-sm font-medium
                      text-[var(--color-muted)]
                      transition-colors
                      hover:border-[var(--color-brand)]
                      hover:bg-[var(--color-brand-soft)]
                      hover:text-[var(--color-brand-ink)]
                    "
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </ProjectSection>
          )}

          {features.length > 0 && (
            <ProjectSection title="Key Features">
              <ul className="space-y-5">
                {features.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <CircleCheck
                      size={20}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="
                        mt-1 shrink-0
                        text-[var(--color-brand-ink)]
                      "
                    />

                    <p className="flex-1 text-justify text-base leading-8 text-muted">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </ProjectSection>
          )}

          {gallery.length > 0 && (
            <ProjectSection
              title="Project Gallery"
              description="Explore the visual details and interfaces of this project."
              count={`${gallery.length} Images`}
            >
              <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => openGallery(index)}
                    aria-label={`View project image ${index + 1}`}
                    className="
                      group relative
                      aspect-[16/10] w-full
                      overflow-hidden
                      rounded-[var(--radius-lg)]
                      border border-[var(--color-border)]
                      bg-[var(--color-surface-alt)]
                      transition-colors
                      hover:border-[var(--color-brand)]
                    "
                  >
                    <Image
                      src={image}
                      alt={`${project.title} preview ${index + 1}`}
                      fill
                      sizes="
                        (min-width: 1280px) 548px,
                        (min-width: 768px) 50vw,
                        100vw
                      "
                      className="
                        object-cover
                        motion-safe:transition-transform
                        motion-safe:duration-500
                        motion-safe:group-hover:scale-105
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        bg-black/0
                        transition-colors
                        group-hover:bg-black/15
                      "
                    />

                    <div
                      className="
                        absolute bottom-4 left-4
                        rounded-[var(--radius-sm)]
                        bg-white/95
                        px-3 py-1.5
                        text-xs font-medium
                        text-[var(--color-foreground)]
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                      {" / "}
                      {String(gallery.length).padStart(2, "0")}
                    </div>

                    <div
                      className="
                        absolute bottom-4 right-4
                        grid size-10 place-items-center
                        rounded-[var(--radius-sm)]
                        bg-white
                        text-[var(--color-brand-ink)]
                        transition-colors
                        group-hover:bg-[var(--color-brand)]
                        group-hover:text-[var(--color-on-brand)]
                      "
                    >
                      <ZoomIn
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </ProjectSection>
          )}

          {resources.length > 0 && (
            <ProjectSection
              title="Project Resources"
              description="Explore the available project files, source code, prototypes, and documentation."
            >
              <div className="flex flex-wrap items-center gap-3">
                {resources.map((resource) => (
                  <ResourceButton
                    key={resource.label}
                    {...resource}
                  />
                ))}
              </div>
            </ProjectSection>
          )}

          <div
            className="
              mt-16 flex flex-wrap
              items-center justify-between gap-5
              border-t border-[var(--color-border)]
              pt-7 lg:mt-20
            "
          >
            <span className="text-sm text-muted">
              AUREN · Selected Projects
            </span>

            <Link
              href="/projects"
              className="
                group inline-flex items-center gap-2
                text-sm font-semibold
                text-[var(--color-brand-ink)]
                hover:text-[var(--color-foreground)]
              "
            >
              Explore Other Projects

              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  motion-safe:transition-transform
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>
          </div>
        </article>
      </div>

      {gallery.length > 0 && (
        <dialog
          ref={dialogRef}
          aria-label="Project gallery preview"
          onKeyDown={handleGalleryKeyDown}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeGallery();
            }
          }}
          className="
            fixed inset-0 m-auto
            h-full max-h-none
            w-full max-w-none
            overflow-hidden
            bg-black/90 text-white
            backdrop:bg-black/90
          "
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-5 sm:p-16">
            <div className="relative h-[78dvh] w-full max-w-[1400px]">
              <Image
                src={gallery[selectedIndex]}
                alt={`${project.title} preview ${selectedIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={closeGallery}
            aria-label="Close gallery"
            className="
              absolute right-5 top-5
              grid size-11 place-items-center
              rounded-full
              border border-white/20
              bg-white/10
              transition-colors
              hover:bg-white/20
              sm:right-8 sm:top-8
            "
          >
            <X size={23} strokeWidth={1.7} />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="
                  absolute left-3 top-1/2
                  grid size-11 place-items-center
                  -translate-y-1/2
                  rounded-full
                  border border-white/20
                  bg-black/40
                  transition-colors
                  hover:bg-white/20
                  sm:left-8 sm:size-12
                "
              >
                <ChevronLeft size={24} strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="
                  absolute right-3 top-1/2
                  grid size-11 place-items-center
                  -translate-y-1/2
                  rounded-full
                  border border-white/20
                  bg-black/40
                  transition-colors
                  hover:bg-white/20
                  sm:right-8 sm:size-12
                "
              >
                <ChevronRight size={24} strokeWidth={1.7} />
              </button>
            </>
          )}

          <div
            aria-live="polite"
            className="
              pointer-events-none
              absolute bottom-6 left-1/2
              -translate-x-1/2
              rounded-full
              bg-white/10
              px-5 py-2
              text-sm font-medium tabular-nums
            "
          >
            {selectedIndex + 1} / {gallery.length}
          </div>
        </dialog>
      )}
    </main>
  );
}

function ProjectSection({
  title,
  description,
  count,
  children,
}) {
  return (
    <section
      className="
        mt-12
        border-t border-[var(--color-border)]
        pt-10 lg:mt-16 lg:pt-12
      "
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="heading-lg">
            {title}
            <span className="text-[var(--color-brand-ink)]">
              .
            </span>
          </h2>

          {description && (
            <p className="body-large mt-3 text-justify">
              {description}
            </p>
          )}
        </div>

        {count && (
          <span className="text-sm tabular-nums text-muted">
            {count}
          </span>
        )}
      </div>

      {children}
    </section>
  );
}

function ResourceButton({
  icon: Icon,
  label,
  href,
  primary = false,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        btn group
        ${primary ? "btn-primary" : "btn-secondary"}
      `}
    >
      <Icon
        size={18}
        strokeWidth={1.7}
        aria-hidden="true"
      />

      {label}

      <ArrowUpRight
        size={16}
        strokeWidth={1.7}
        aria-hidden="true"
        className="
          motion-safe:transition-transform
          motion-safe:group-hover:translate-x-0.5
          motion-safe:group-hover:-translate-y-0.5
        "
      />
    </a>
  );
}
