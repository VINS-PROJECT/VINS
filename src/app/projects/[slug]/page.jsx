"use client";

import { use, useState, useRef } from "react";
import { notFound } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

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
  Check,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ImageOff,
} from "lucide-react";

import { projectsData } from "@/data/projects";


/* ========================================
   PROJECT IMAGE
======================================== */

function ProjectImage({
  src,
  alt = "",
  contain = false,
  eager = false,
  sizes = "100vw",
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="
          absolute inset-0
          flex flex-col
          items-center justify-center
          gap-2 p-4

          text-center text-inherit
        "
      >
        <ImageOff
          size={28}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <span className="text-xs">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={
        contain
          ? "object-contain"
          : "object-cover"
      }
    />
  );
}


/* ========================================
   BACK NAVIGATION
======================================== */

function BackNavigation() {
  return (
    <Link
      href="/projects"
      className="
        mb-5
        inline-flex min-h-[44px]
        items-center gap-2

        text-sm font-medium
        text-muted

        underline-offset-4

        hover:text-foreground
        hover:underline

        md:mb-7
      "
    >
      <ArrowLeft
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />

      Back to projects
    </Link>
  );
}


/* ========================================
   PROJECT METADATA
======================================== */

function ProjectMetadata({ project }) {
  const metadata = [
    {
      icon: CalendarDays,
      label: "Year",
      value: project.year,
    },
    {
      icon: User,
      label: "Role",
      value: project.role,
    },
    {
      icon: Users,
      label: "Team",
      value: project.team,
    },
    {
      icon: Hash,
      label: "Category",
      value: project.category,
    },
  ].filter((item) => item.value);

  if (!metadata.length) return null;

  return (
    <dl
      className="
        project-metadata

        mt-6
        grid grid-cols-2
        gap-x-5 gap-y-5

        lg:mt-8
        lg:grid-cols-4
      "
    >
      {metadata.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="min-w-0"
        >
          <dt
            className="
              flex items-center gap-2

              text-xs
              leading-relaxed
              text-muted
            "
          >
            <Icon
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />

            {label}
          </dt>

          <dd
            className="
              mt-2
              wrap-anywhere

              text-sm
              font-medium
              leading-relaxed
              text-foreground
            "
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}


/* ========================================
   PROJECT RESOURCES
======================================== */

function ProjectResources({ links }) {
  const resources = [
    {
      icon: Globe,
      label: "Live Demo",
      href: links?.live,
      primary: true,
    },
    {
      icon: Github,
      label: "GitHub",
      href: links?.github,
    },
    {
      icon: Figma,
      label: "Figma",
      href: links?.figma,
    },
    {
      icon: FileText,
      label: "Case Study PDF",
      href: links?.pdf,
    },
  ].filter((item) => item.href);

  if (!resources.length) return null;

  return (
    <div
      role="group"
      aria-label="Project resources"
      className="
        mt-6
        flex flex-wrap
        items-center gap-2.5

        md:mt-8
      "
    >
      {resources.map(
        ({
          icon: Icon,
          label,
          href,
          primary,
        }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              btn
              max-w-full
              gap-2

              ${
                primary
                  ? "btn-primary"
                  : "btn-secondary"
              }
            `}
          >
            <Icon
              size={17}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />

            <span className="wrap-anywhere">
              {label}
            </span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />

            <span className="sr-only">
              (opens in a new tab)
            </span>
          </a>
        )
      )}
    </div>
  );
}


/* ========================================
   PROJECT HEADER
======================================== */

function ProjectHeader({ project }) {
  return (
    <header>
      <h1
        id="project-title"
        className="
          wrap-anywhere

          text-[1.75rem]
          font-semibold
          leading-tight
          tracking-tight

          text-foreground

          md:text-[2rem]
          lg:text-[2.5rem]
        "
      >
        {project.title}
      </h1>

      {project.desc && (
        <p
          className="
            mt-4
            max-w-[80ch]

            text-base
            leading-[1.8]
            text-muted
          "
        >
          {project.desc}
        </p>
      )}

      <ProjectMetadata project={project} />

      <ProjectResources links={project.links} />
    </header>
  );
}


/* ========================================
   PROJECT COVER
======================================== */

function ProjectCover({ project }) {
  return (
    <div
      className="
        relative
        mt-7
        aspect-video
        w-full
        overflow-hidden

        rounded-lg
        bg-surface-alt
        text-muted

        md:mt-9
        lg:mt-10
      "
    >
      <ProjectImage
        key={project.image}
        src={project.image}
        alt={
          project.imageAlt ||
          `${project.title} project preview`
        }
        eager
        sizes="(min-width: 1280px) 1120px, 100vw"
      />
    </div>
  );
}


/* ========================================
   PROJECT SECTION
======================================== */

function ProjectSection({
  id,
  title,
  description,
  count,
  children,
}) {
  return (
    <section
      aria-labelledby={id}
      className="
        mt-9
        min-w-0

        md:mt-10
        lg:mt-12
      "
    >
      <div
        className="
          mb-4
          flex flex-wrap
          items-center justify-between
          gap-3

          md:mb-5
        "
      >
        <h2
          id={id}
          className="heading-lg"
        >
          {title}
        </h2>

        {count && (
          <span
            className="
              text-xs
              tabular-nums
              text-muted
            "
          >
            {count}
          </span>
        )}
      </div>

      {description && (
        <p
          className="
            mb-5
            text-sm
            leading-relaxed
            text-muted
          "
        >
          {description}
        </p>
      )}

      {children}
    </section>
  );
}


/* ========================================
   TECH STACK
======================================== */

function TechStack({ technologies }) {
  if (!technologies.length) return null;

  return (
    <ProjectSection
      id="tech-stack-title"
      title="Tech Stack"
    >
      <ul className="flex flex-wrap gap-2">
        {technologies.map((technology, index) => (
          <li
            key={`${technology}-${index}`}
            className="
              max-w-full
              wrap-anywhere

              rounded-sm
              bg-surface-alt

              px-3 py-2

              text-sm
              font-medium
              leading-relaxed
              text-foreground
            "
          >
            {technology}
          </li>
        ))}
      </ul>
    </ProjectSection>
  );
}


/* ========================================
   KEY FEATURES
======================================== */

function KeyFeatures({ features }) {
  if (!features.length) return null;

  return (
    <ProjectSection
      id="key-features-title"
      title="Key Features"
    >
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li
            key={index}
            className="
              flex min-w-0
              items-start gap-3
            "
          >
            <Check
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="
                mt-1 shrink-0
                text-foreground
              "
            />

            <p
              className="
                min-w-0 flex-1
                wrap-anywhere

                text-sm
                leading-[1.8]
                text-muted

                md:text-base
              "
            >
              {feature}
            </p>
          </li>
        ))}
      </ul>
    </ProjectSection>
  );
}


/* ========================================
   GALLERY THUMBNAIL
======================================== */

function GalleryThumbnail({
  image,
  alt,
  index,
  total,
  onOpen,
}) {
  return (
    <button
      type="button"
      onClick={(event) =>
        onOpen(index, event.currentTarget)
      }
      aria-label={`Open image ${index + 1} of ${total}: ${alt}`}
      aria-haspopup="dialog"
      className="
        group relative
        aspect-[16/10]

        w-full
        overflow-hidden

        rounded-lg
        bg-surface-alt
        text-muted

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-foreground
      "
    >
      <ProjectImage
        src={image}
        alt=""
        sizes="
          (min-width: 1280px) 548px,
          (min-width: 768px) 50vw,
          100vw
        "
      />

      {/* Image number */}

      <span
        aria-hidden="true"
        className="
          absolute bottom-3 left-3

          rounded-sm
          bg-black
          px-2.5 py-1.5

          text-xs
          font-medium
          tabular-nums
          text-white
        "
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Zoom icon */}

      <span
        aria-hidden="true"
        className="
          absolute bottom-3 right-3

          grid size-[40px]
          place-items-center

          rounded-sm
          bg-white
          text-black

          motion-safe:transition-colors

          group-hover:bg-black
          group-hover:text-white
        "
      >
        <ZoomIn
          size={19}
          strokeWidth={1.75}
        />
      </span>
    </button>
  );
}


/* ========================================
   LIGHTBOX BUTTON
======================================== */

function LightboxButton({
  icon: Icon,
  label,
  onClick,
  buttonRef,
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="
        grid size-[44px]
        shrink-0 place-items-center

        rounded-md
        border border-neutral-700

        bg-neutral-900
        text-white

        motion-safe:transition-colors

        hover:border-white
        hover:bg-white
        hover:text-black

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white

        md:size-[48px]
      "
    >
      <Icon
        size={21}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}


/* ========================================
   PROJECT GALLERY
======================================== */

function ProjectGallery({
  gallery,
  projectTitle,
  galleryAlt,
}) {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  if (!gallery.length) return null;

  const total = gallery.length;

  function getImageAlt(index) {
    return (
      galleryAlt?.[index] ||
      `${projectTitle} preview ${index + 1}`
    );
  }

  function openGallery(index, trigger) {
    triggerRef.current = trigger;

    setSelectedIndex(index);

    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function restoreFocus() {
    triggerRef.current?.focus({
      preventScroll: true,
    });
  }

  function previousImage() {
    setSelectedIndex(
      (previous) =>
        (previous - 1 + total) % total
    );
  }

  function nextImage() {
    setSelectedIndex(
      (previous) =>
        (previous + 1) % total
    );
  }

  function handleKeyDown(event) {
    if (total <= 1) return;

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
    <>
      <ProjectSection
        id="project-gallery-title"
        title="Project Gallery"
        count={`${total} ${total === 1 ? "Image" : "Images"}`}
      >
        <div
          className="
            project-gallery-grid
            grid grid-cols-1
            gap-4

            md:grid-cols-2
            lg:gap-5
          "
        >
          {gallery.map((image, index) => (
            <GalleryThumbnail
              key={`${image}-${index}`}
              image={image}
              alt={getImageAlt(index)}
              index={index}
              total={total}
              onOpen={openGallery}
            />
          ))}
        </div>
      </ProjectSection>


      {/* Fullscreen gallery dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-dialog-title"
        onClose={restoreFocus}
        onKeyDown={handleKeyDown}
        className="
          project-lightbox

          fixed inset-0
          m-0

          h-dvh max-h-none
          w-full max-w-none

          overflow-y-auto
          overscroll-contain

          border-0
          bg-black
          text-white

          backdrop:bg-black
        "
      >
        <div
          className="
            mx-auto flex
            min-h-full
            w-full
            flex-col justify-between
            gap-4

            p-4
            md:p-6
            lg:p-8
          "
        >

          {/* Lightbox header */}

          <header
            className="
              flex items-center
              justify-between gap-3
            "
          >
            <div className="min-w-0">
              <h2
                id="gallery-dialog-title"
                className="
                  wrap-anywhere
                  text-sm font-semibold
                  leading-relaxed
                  text-white
                "
              >
                {projectTitle}
              </h2>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-400
                "
              >
                Project Gallery
              </p>
            </div>

            <LightboxButton
              icon={X}
              label="Close gallery"
              onClick={closeGallery}
              buttonRef={closeRef}
            />
          </header>


          {/* Active image */}

          <div
            className="
              relative
              mx-auto
              h-[64dvh]
              min-h-[120px]

              w-full
              max-w-[1400px]

              text-neutral-300
            "
          >
            <ProjectImage
              key={selectedIndex}
              src={gallery[selectedIndex]}
              alt={getImageAlt(selectedIndex)}
              contain
              eager
              sizes="100vw"
            />
          </div>


          {/* Navigation controls */}

          <div
            className="
              flex flex-wrap
              items-center justify-center
              gap-4

              pb-[env(safe-area-inset-bottom)]
            "
          >
            {total > 1 && (
              <LightboxButton
                icon={ChevronLeft}
                label="Previous image"
                onClick={previousImage}
              />
            )}

            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="
                min-w-[64px]
                text-center

                text-sm
                font-medium
                tabular-nums
                text-white
              "
            >
              <span className="sr-only">
                Image
              </span>

              {selectedIndex + 1} / {total}
            </div>

            {total > 1 && (
              <LightboxButton
                icon={ChevronRight}
                label="Next image"
                onClick={nextImage}
              />
            )}
          </div>

        </div>
      </dialog>
    </>
  );
}


/* ========================================
   PROJECT BOTTOM NAVIGATION
======================================== */

function ProjectBottomNavigation() {
  return (
    <div
      className="
        mt-10
        flex flex-wrap
        items-center justify-between

        gap-x-4 gap-y-2

        md:mt-12
        lg:mt-14
      "
    >
      <span
        className="
          text-xs
          leading-relaxed
          text-muted
        "
      >
        VINS · Projects
      </span>

      <Link
        href="/projects"
        className="
          inline-flex min-h-[44px]
          items-center gap-2

          text-sm
          font-medium
          text-foreground

          underline-offset-4
          hover:underline
        "
      >
        Explore other projects

        <ArrowUpRight
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0"
        />
      </Link>
    </div>
  );
}


/* ========================================
   PROJECT DETAIL PAGE
======================================== */

export default function ProjectDetail({ params }) {
  const { slug } = use(params);

  const project = projectsData.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const gallery = Array.isArray(project.gallery)
    ? project.gallery.filter(Boolean)
    : [];

  const technologies = Array.isArray(project.tech)
    ? project.tech
    : [];

  const features = Array.isArray(project.features)
    ? project.features
    : [];

  return (
    <article
      aria-labelledby="project-title"
      className="
        w-full
        bg-background
        font-sans
        text-foreground

        pt-6 pb-12

        md:pt-8 md:pb-14
        lg:pt-10 lg:pb-16
      "
    >
      <div className="container-main">

        <div
          className="
            mx-auto
            w-full min-w-0
            max-w-[1120px]
          "
        >

          <BackNavigation />

          <ProjectHeader project={project} />

          <ProjectCover project={project} />

          <TechStack
            technologies={technologies}
          />

          <KeyFeatures
            features={features}
          />

          <ProjectGallery
            key={slug}
            gallery={gallery}
            galleryAlt={project.galleryAlt}
            projectTitle={project.title}
          />

          <ProjectBottomNavigation />

        </div>

      </div>
    </article>
  );
}