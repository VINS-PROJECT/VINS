"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  X,
  ChevronLeft,
  ChevronRight,
  ImageOff,
} from "lucide-react";


/* ========================================
   PREVIEW CONFIGURATION
======================================== */

const controlClass = `
  grid size-11
  shrink-0 place-items-center

  rounded-sm

  text-white

  motion-safe:transition-colors
  motion-safe:duration-200

  hover:bg-white
  hover:text-black

  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-white
`;


/* ========================================
   GALLERY IMAGES
======================================== */

function getProjectImages(project) {
  const gallery = Array.isArray(project.gallery)
    ? project.gallery.filter(
        (image) =>
          typeof image === "string" &&
          image.trim().length > 0
      )
    : [];

  if (gallery.length > 0) {
    return [...new Set(gallery)];
  }

  return project.image
    ? [project.image]
    : [];
}


/* ========================================
   PREVIEW IMAGE
======================================== */

function PreviewImage({ src, alt }) {
  const [failed, setFailed] =
    useState(false);

  return (
    <div
      className="
        relative

        h-[min(64dvh,720px)]
        min-h-[160px]

        w-full
        overflow-hidden

        rounded-lg
        bg-[#171717]
      "
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}

          fill
          unoptimized
          draggable={false}

          onError={() =>
            setFailed(true)
          }

          sizes="
            (max-width: 767px) 100vw,
            1100px
          "

          className="object-contain"
        />
      ) : (
        <div
          className="
            absolute inset-0

            flex flex-col
            items-center justify-center

            gap-3 p-6

            text-center
            text-neutral-400
          "
        >
          <ImageOff
            size={36}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <p className="text-sm">
            Image unavailable
          </p>
        </div>
      )}
    </div>
  );
}


/* ========================================
   PROJECT PREVIEW
======================================== */

export default function ProjectPreview({
  project,
  onClose,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const titleId = useId();

  const [activeIndex, setActiveIndex] =
    useState(0);

  const images =
    getProjectImages(project);

  const total = images.length;

  const activeImage =
    images[activeIndex];

  const technologies =
    Array.isArray(project.tech)
      ? project.tech
      : [];


  /* ========================================
     OPEN DIALOG
  ======================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();

      closeButtonRef.current?.focus();
    }
  }, []);


  /* ========================================
     PREVIEW CONTROLS
  ======================================== */

  function closePreview() {
    dialogRef.current?.close();
  }

  function previousImage() {
    if (total <= 1) return;

    setActiveIndex(
      (current) =>
        (current - 1 + total) % total
    );
  }

  function nextImage() {
    if (total <= 1) return;

    setActiveIndex(
      (current) =>
        (current + 1) % total
    );
  }


  /* ========================================
     KEYBOARD NAVIGATION
  ======================================== */

  function handleKeyboard(event) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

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


  /* ========================================
     BACKDROP INTERACTION
  ======================================== */

  function handleBackdrop(event) {
    if (
      event.target !== event.currentTarget
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      closePreview();
    }
  }


  /* ========================================
     IMAGE DESCRIPTION
  ======================================== */

  const originalGalleryIndex =
    Array.isArray(project.gallery)
      ? project.gallery.indexOf(activeImage)
      : -1;

  const imageAlt =
    (
      Array.isArray(project.galleryAlt) &&
      originalGalleryIndex >= 0
        ? project.galleryAlt[originalGalleryIndex]
        : null
    ) ||
    (
      activeImage === project.image
        ? project.imageAlt
        : null
    ) ||
    `${project.title} — image ${activeIndex + 1}`;


  /* ========================================
     PREVIEW LAYOUT
  ======================================== */

  return (
    <dialog
      ref={dialogRef}

      onClose={onClose}
      onClick={handleBackdrop}
      onKeyDown={handleKeyboard}

      aria-labelledby={titleId}

      className="
        project-preview

        fixed inset-0
        m-auto

        w-[calc(100%_-_24px)]
        max-w-[1100px]

        max-h-[calc(100dvh_-_24px)]
        overflow-y-auto

        rounded-xl
        border-0

        bg-black
        text-white

        p-4
        sm:p-5
        lg:p-6

        backdrop:bg-black/75
      "
    >

      {/* ========================================
          PREVIEW HEADER
      ======================================== */}

      <header
        className="
          mb-4

          flex items-start
          justify-between gap-4
        "
      >
        <div className="min-w-0">

          {/* Project title */}

          <h2
            id={titleId}

            className="
              wrap-anywhere

              text-lg
              font-semibold
              leading-snug
              tracking-tight

              text-white

              sm:text-xl
            "
          >
            {project.title}
          </h2>


          {/* Category and year */}

          <div
            className="
              mt-1.5

              flex flex-wrap
              items-center

              gap-x-2 gap-y-1

              text-xs
              leading-relaxed
              text-neutral-400

              sm:text-sm
            "
          >
            {[
              project.category,
              project.year,
              ...technologies,
            ]
              .filter(Boolean)
              .map((item, index) => (
                <span
                  key={`${item}-${index}`}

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
                    {item}
                  </span>
                </span>
              ))}
          </div>

        </div>


        {/* Close button */}

        <button
          ref={closeButtonRef}

          type="button"
          onClick={closePreview}

          aria-label="Close project preview"

          className={controlClass}
        >
          <X
            size={22}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

      </header>


      {/* ========================================
          PROJECT IMAGE
      ======================================== */}

      <PreviewImage
        key={activeImage || "empty"}
        src={activeImage}
        alt={imageAlt}
      />


      {/* ========================================
          IMAGE NAVIGATION
      ======================================== */}

      {total > 1 && (
        <div
          className="
            mt-4

            flex flex-wrap
            items-center justify-center

            gap-4
          "
        >

          {/* Previous image */}

          <button
            type="button"
            onClick={previousImage}

            aria-label="Previous image"

            className={controlClass}
          >
            <ChevronLeft
              size={23}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>


          {/* Image counter */}

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"

            className="
              min-w-16
              text-center

              text-sm
              tabular-nums
              text-neutral-300
            "
          >
            {activeIndex + 1} / {total}
          </p>


          {/* Next image */}

          <button
            type="button"
            onClick={nextImage}

            aria-label="Next image"

            className={controlClass}
          >
            <ChevronRight
              size={23}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

        </div>
      )}


      {/* ========================================
          KEYBOARD INFORMATION
      ======================================== */}

      <p
        className="
          mt-4

          text-center
          text-xs
          leading-relaxed
          text-neutral-400
        "
      >
        {total > 1
          ? "Use arrow keys to navigate or Esc to close."
          : "Press Esc to close the preview."}
      </p>

    </dialog>
  );
}