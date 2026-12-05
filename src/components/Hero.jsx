
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const partners = [
  {
    name: "Telkom Indonesia",
    image: "/Logos/Partners/telkom.png",
  },
  {
    name: "Institut Teknologi Sumatera",
    image: "/Logos/Partners/itera.png",
  },
  {
    name: "Digistar Class",
    image: "/Logos/Partners/digistar.png",
  },
  {
    name: "Duta Potensi Pemuda Indonesia",
    image: "/Logos/Partners/dppi.png",
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="
        relative w-full overflow-hidden
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div
        className="
          container-main
          grid min-h-[calc(100svh_-_var(--navbar-height))]
          items-center gap-12
          pb-12 pt-28
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-20 lg:pb-16 lg:pt-32
        "
      >
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 16 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="min-w-0"
        >
          <h1
            id="hero-title"
            className="
              text-[clamp(3rem,5.5vw,5.5rem)]
              font-semibold
              leading-[1.08]
              tracking-[-0.065em]
            "
          >
            Design with
            <br className="hidden sm:block" />
            {" "}purpose.

            <span
              className="
                mt-1 block
                text-[var(--color-brand-ink)]
              "
            >
              Create with intention.
            </span>
          </h1>

          <p className="body-large mt-7 max-w-[52ch]">
            I&apos;m{" "}
            <span
              className="
                font-semibold
                text-[var(--color-foreground)]
              "
            >
              Kevin Simorangkir
            </span>
            , an informatics graduate exploring the
            intersection of design, technology, and data
            to create meaningful digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="btn btn-primary group"
            >
              View Projects

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  motion-safe:transition-transform
                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                "
              />
            </Link>

            <Link
              href="/about"
              className="btn btn-secondary"
            >
              About Me
            </Link>
          </div>
        </motion.div>

        <motion.figure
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
            mx-auto w-full max-w-[440px]
            lg:mx-0 lg:justify-self-end
          "
        >
          <div
            className="
              relative aspect-[4/5]
              overflow-hidden
              rounded-[var(--radius-lg)]
              bg-[var(--color-surface-alt)]
            "
          >
            <Image
              src="/hero.png"
              alt="Kevin Simorangkir"
              fill
              priority
              sizes="(max-width: 480px) 100vw, 440px"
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
          </div>
        </motion.figure>
      </div>

      {partners.length > 0 && (
        <div
          role="region"
          aria-label="Organizations and experiences"
          className="relative w-full py-8 lg:py-12"
        >
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="
              sr-only
              focus:not-sr-only
              focus:absolute
              focus:left-4
              focus:top-0
              focus:z-10
              focus:rounded-md
              focus:bg-white
              focus:px-3
              focus:py-2
              motion-reduce:hidden
            "
          >
            {paused ? "Resume carousel" : "Pause carousel"}
          </button>

          <div className="partner-carousel">
            <div
              className="partner-track"
              style={{
                animationPlayState: paused
                  ? "paused"
                  : undefined,
              }}
            >
              {[0, 1].map((group) => (
                <div
                  key={group}
                  aria-hidden={group === 1 ? true : undefined}
                  className={
                    group === 1
                      ? "partner-group partner-duplicate"
                      : "partner-group"
                  }
                >
                  {partners.map((partner) => (
                    <div
                      key={partner.name}
                      className="
                        flex h-20 w-36 shrink-0
                        items-center justify-center
                        sm:w-44 lg:w-48
                      "
                    >
                      <Image
                        src={partner.image}
                        alt={group === 1 ? "" : partner.name}
                        width={192}
                        height={80}
                        className="
                          h-14 w-full
                          object-contain
                          opacity-60 grayscale
                          motion-safe:transition-all
                          motion-safe:duration-300
                          hover:opacity-100
                          hover:grayscale-0
                        "
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
