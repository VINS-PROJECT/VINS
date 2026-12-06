"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";


/* ========================================
   ORGANIZATIONS DATA
======================================== */

const organizations = [
  {
    id: "namura",
    name: "Namura Property",
    image: "/Logo/Partner/Namura-Property.png",
  },
  {
    id: "telkom-indonesia",
    name: "Telkom Indonesia",
    image: "/Logo/Partner/Telkom-Indonesia.png",
  },
  {
    id: "media-selaras",
    name: "Yayasan Media Selaras Cendekiawan",
    image: "/Logo/Partner/Media-Selaras.png",
  },
  {
    id: "digistar-club",
    name: "Digistar Club",
    image: "/Logo/Partner/Digistar-Club.png",
  },
  {
    id: "digistar-class",
    name: "Digistar Class",
    image: "/Logo/Partner/Digistar-Class.png",
  },
  {
    id: "dppi",
    name: "Duta Potensi Pemuda Indonesia",
    image: "/Logo/Partner/Duta-Potensi-Pemuda-Indonesia.png",
  },
  {
    id: "llf",
    name: "Lampung Leadership Forum",
    image: "/Logo/Partner/Lampung-Leadership-Forum.png",
  },
];


/* ========================================
   PROFILE IMAGE
======================================== */

function ProfileImage() {
  const clipId = useId();
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className="
        relative mx-auto w-full
        max-w-65

        md:mx-0
        md:max-w-70
        md:justify-self-end

        lg:max-w-[320px]
      "
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute"
      >
        <defs>
          <clipPath
            id={clipId}
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="
                M 0.035 0
                H 0.965
                Q 1 0 1 0.035

                V 0.84
                Q 1 0.88 0.955 0.88

                H 0.76
                Q 0.70 0.88 0.70 0.94

                V 0.96
                Q 0.70 1 0.65 1

                H 0.045
                Q 0 1 0 0.96

                V 0.035
                Q 0 0 0.035 0

                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      <div
        className="
          relative
          aspect-4/5
          overflow-hidden
          bg-surface-alt
        "
        style={{
          clipPath: `url("#${clipId}")`,
        }}
      >
        {failed ? (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              p-4 text-center
              text-sm text-muted
            "
          >
            Profile photo unavailable
          </div>
        ) : (
          <Image
            src="/hero.png"
            alt="Portrait of Kevin Simorangkir"
            fill
            priority
            unoptimized
            onError={() => setFailed(true)}
            sizes="
              (max-width: 767px) 260px,
              (max-width: 1023px) 280px,
              320px
            "
            className="
              object-contain
              object-bottom
            "
          />
        )}
      </div>
    </figure>
  );
}


/* ========================================
   ORGANIZATION LOGO
======================================== */

function OrganizationLogo({
  organization,
  duplicate = false,
}) {
  return (
    <div
      className="
        flex shrink-0
        items-center justify-center

        h-15 w-30

        sm:h-18 sm:w-36

        lg:h-20 lg:w-40
      "
    >
      <Image
        src={organization.image}
        alt={duplicate ? "" : organization.name}
        width={600}
        height={300}
        unoptimized
        draggable={false}
        onError={() => {
          console.error(
            "Failed to load logo:",
            organization.image
          );
        }}
        className="
          h-full w-full
          object-contain
        "
      />
    </div>
  );
}


/* ========================================
   ORGANIZATION CAROUSEL
======================================== */

function OrganizationCarousel() {
  return (
    <div
      role="region"
      aria-label="Organizations and experiences"
      className="mt-6 md:mt-8"
    >
      <div
        className="partner-carousel"
        tabIndex={0}
        aria-label="Organization logos"
      >
        <div className="partner-track">

          {[0, 1].map((group) => (
            <div
              key={group}

              aria-hidden={
                group === 1
                  ? true
                  : undefined
              }

              className={`
                partner-group
                ${
                  group === 1
                    ? "partner-duplicate"
                    : ""
                }
              `}
            >
              {organizations.map((organization) => (
                <OrganizationLogo
                  key={`${group}-${organization.id}`}
                  organization={organization}
                  duplicate={group === 1}
                />
              ))}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}


/* ========================================
   HERO SECTION
======================================== */

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="
        w-full
        bg-background
        text-foreground
      "
    >
      <div
        className="
          container-main

          pt-8 pb-4

          md:pt-10 md:pb-5
          lg:pt-14 lg:pb-6
        "
      >
        <div
          className="
            hero-layout

            grid min-w-0
            items-center
            gap-6

            md:grid-cols-[minmax(0,1fr)_280px]
            md:gap-8

            lg:grid-cols-[minmax(0,1fr)_320px]
            lg:gap-12
          "
        >

          {/* Introduction */}

          <div className="min-w-0">

            <h1
              id="hero-title"
              className="
                wrap-anywhere

                font-semibold
                leading-tight
                tracking-[-0.035em]

                text-[1.75rem]
                sm:text-[2rem]
                lg:text-[2.5rem]
              "
            >
              Hi, I&apos;m Kevin Simorangkir.
            </h1>


            {/* Professional focus */}

            <p
              className="
                mt-3

                text-sm
                font-medium
                leading-relaxed
                text-foreground

                md:text-base
              "
            >
              UI/UX Design, Data &amp; Development
            </p>


            {/* Description */}

            <p
              className="
                mt-3
                max-w-[58ch]

                text-[0.9375rem]
                leading-[1.75]
                text-muted

                lg:text-base
              "
            >
              An informatics graduate with an interest
              in designing intuitive interfaces,
              analyzing data, and building functional
              digital products.
            </p>


            {/* Action buttons */}

            <div
              className="
                mt-5

                flex flex-wrap
                items-center gap-2.5

                sm:gap-3
              "
            >
              <Link
                href="/projects"
                className="
                  btn btn-primary
                  max-w-full
                  px-3 sm:px-5
                "
              >
                View Projects

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>

              <Link
                href="/about"
                className="
                  btn btn-secondary
                  max-w-full
                  px-3 sm:px-5
                "
              >
                About Me
              </Link>
            </div>

          </div>


          {/* Profile image */}

          <ProfileImage />

        </div>


        {/* Organization carousel */}

        <OrganizationCarousel />

      </div>
    </section>
  );
}