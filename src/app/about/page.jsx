
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Briefcase,
  Award,
  FileText,
} from "lucide-react";
import { certificates } from "@/data/certificates";

const skills = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "Figma",
  "Node.js",
  "MySQL",
  "Git",
  "Photoshop",
];

const categories = [
  "all",
  ...new Set(
    certificates
      .map((cert) => cert.category)
      .filter(Boolean)
  ),
];

export default function AboutPage() {
  const [filter, setFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "all"
      ? certificates
      : certificates.filter(
          (cert) => cert.category === filter
        );

  return (
    <section
      className="
        section-space
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div className="container-main">
        <div
          className="
            grid items-center gap-12
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-20
          "
        >
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
          >
            <h1 className="display">
              Kevin

              <span
                className="
                  block
                  text-[var(--color-brand-ink)]
                "
              >
                Simorangkir.
              </span>
            </h1>

            <p className="body-large mt-7 max-w-xl">
              I&apos;m an Informatics Engineering graduate
              passionate about creating meaningful digital
              experiences through UI/UX design, frontend
              engineering, and creative technology.
            </p>

            <p className="body-large mt-4 max-w-xl">
              Combining creativity, product thinking,
              and technology to transform ideas into
              scalable digital solutions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="btn btn-primary"
              >
                Contact Me

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>

              <a
                href="https://drive.google.com/uc?export=download&id=1twRdA1e9g_7DthwC3mh_rf2PjKWxxPDY"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Resume

                <Download
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://drive.google.com/file/d/1sfyJTJatmMH8Rfb2fa5wTuUh2Zz2SxPK/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Portfolio

                <Briefcase
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
            className="
              relative mx-auto
              aspect-[4/5]
              w-full max-w-[460px]
              overflow-hidden
              rounded-[var(--radius-lg)]
              bg-[var(--color-surface-alt)]
              lg:mx-0 lg:justify-self-end
            "
          >
            <Image
              src="/profile.jpg"
              alt="Kevin Simorangkir"
              fill
              priority
              sizes="(max-width: 500px) 100vw, 460px"
              className="object-cover"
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
        </div>

        <section aria-labelledby="skills-title">
          <SectionTitle
            id="skills-title"
            title="Skills & Tools."
            description="Technologies and creative tools I use."
          />

          <ul className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="
                  rounded-[var(--radius-sm)]
                  border border-[var(--color-border)]
                  bg-white
                  px-5 py-3
                  text-sm font-medium
                  text-[var(--color-muted)]
                  transition-colors
                  hover:border-[var(--color-brand)]
                  hover:bg-[var(--color-brand-soft)]
                  hover:text-[var(--color-brand-ink)]
                "
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="certificates-title">
          <SectionTitle
            id="certificates-title"
            title="Certificates."
            description="Continuous learning and professional growth."
          />

          <div
            role="group"
            aria-label="Filter certificates"
            className="
              mb-8 flex flex-wrap
              items-center gap-2
            "
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={`
                  rounded-[var(--radius-sm)]
                  border px-4 py-2.5
                  text-sm font-medium
                  transition-colors

                  ${
                    filter === category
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
                {category === "all" ? "All" : category}
              </button>
            ))}
          </div>

          <div
            className="
              mb-5 text-sm
              text-[var(--color-muted)]
            "
            aria-live="polite"
          >
            {filtered.length} Certificates
          </div>

          <div
            className="
              grid auto-rows-fr gap-5
              md:grid-cols-2
              xl:grid-cols-3
              lg:gap-6
            "
          >
            {filtered.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              className="
                flex flex-col items-center
                justify-center gap-4
                rounded-[var(--radius-lg)]
                border border-dashed
                border-[var(--color-border)]
                py-16 text-center
              "
            >
              <Award
                size={36}
                strokeWidth={1.5}
                className="text-[var(--color-brand-ink)]"
              />

              <p className="text-muted">
                No certificates found.
              </p>

              <button
                type="button"
                onClick={() => setFilter("all")}
                className="btn btn-secondary"
              >
                View All Certificates
              </button>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

function CertificateCard({
  certificate,
  index,
  reduceMotion,
}) {
  const [logoError, setLogoError] = useState(false);

  const cert = certificate;

  return (
    <motion.a
      href={cert.pdf}
      target="_blank"
      rel="noopener noreferrer"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        delay: reduceMotion
          ? 0
          : Math.min(index * 0.04, 0.24),
        ease: "easeOut",
      }}
      aria-label={`View certificate: ${cert.title}`}
      className="
        group flex h-full
        min-h-[280px] min-w-0
        flex-col

        rounded-[var(--radius-lg)]
        border border-[var(--color-border)]
        bg-white

        p-6 lg:p-7

        transition-[border-color,box-shadow]
        duration-300

        hover:border-[var(--color-brand)]
        hover:shadow-[var(--shadow-soft)]
      "
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className="
            relative grid size-16
            shrink-0 place-items-center
            overflow-hidden

            rounded-[var(--radius-md)]
            border border-[var(--color-border)]
            bg-white
          "
        >
          {cert.logo && !logoError ? (
            <Image
              src={cert.logo}
              alt={`${cert.issuer} logo`}
              width={48}
              height={48}
              onError={() => setLogoError(true)}
              className="
                size-12
                object-contain
              "
            />
          ) : (
            <Award
              size={28}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[var(--color-brand-ink)]"
            />
          )}
        </div>

        <span
          aria-hidden="true"
          className="
            grid size-9 place-items-center

            rounded-[var(--radius-sm)]
            bg-[var(--color-surface-alt)]
            text-[var(--color-muted)]

            transition-colors

            group-hover:bg-[var(--color-brand-soft)]
            group-hover:text-[var(--color-brand-ink)]
          "
        >
          <ArrowUpRight
            size={18}
            strokeWidth={1.7}
          />
        </span>
      </div>

      <div className="mt-6 flex-1">
        <span
          className="
            text-[10px] font-semibold
            uppercase tracking-[0.12em]
            text-[var(--color-brand-ink)]
          "
        >
          {cert.category}
        </span>

        <h3
          className="
            mt-3 text-lg font-semibold
            leading-snug tracking-tight
            text-[var(--color-foreground)]
            lg:text-xl
          "
        >
          {cert.title}
        </h3>

        <p className="mt-3 text-sm text-muted">
          {cert.issuer}
        </p>

        {cert.date && (
          <p className="mt-1 text-xs text-muted">
            {cert.date}
          </p>
        )}
      </div>

      <div
        className="
          mt-6 flex items-center
          justify-between gap-3

          border-t border-[var(--color-border)]
          pt-4
        "
      >
        <span
          className="
            text-xs font-semibold
            text-[var(--color-brand-ink)]
          "
        >
          View Certificate
        </span>

        <FileText
          size={16}
          strokeWidth={1.7}
          aria-hidden="true"
          className="text-[var(--color-brand-ink)]"
        />
      </div>
    </motion.a>
  );
}

function SectionTitle({
  id,
  title,
  description,
}) {
  return (
    <div className="mb-9 mt-20 lg:mt-28">
      <h2
        id={id}
        className="heading-lg"
      >
        {title}
      </h2>

      <p className="body-large mt-3">
        {description}
      </p>
    </div>
  );
}
