"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Download,
  PenTool,
  CodeXml,
  ChartNoAxesCombined,
  Palette,
  GraduationCap,
  Medal,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { certificates } from "@/data/certificates";


/* ========================================
   CONFIGURATION
======================================== */

const RESUME_URL =
  "https://drive.google.com/uc?export=download&id=1twRdA1e9g_7DthwC3mh_rf2PjKWxxPDY";

const CERTIFICATES_PER_PAGE = 6;


/* ========================================
   AREAS OF EXPERTISE
======================================== */

const expertise = [
  {
    icon: PenTool,
    title: "UI/UX & Product Design",
    description:
      "User research, wireframing, prototyping, design systems, and human centered digital product interfaces.",
  },
  {
    icon: CodeXml,
    title: "Web Development",
    description:
      "Responsive web applications, frontend and backend development, API integration, and database management.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data & Analytics",
    description:
      "Data analysis, dashboard development, SQL queries, and visualization to support decision making.",
  },
  {
    icon: Palette,
    title: "Visual & Creative Design",
    description:
      "Brand identity, graphic design, social media content, and visual communication across digital platforms.",
  },
];


/* ========================================
   EDUCATION DATA
======================================== */

const education = {
  institution: "Institut Teknologi Sumatera",

  degree: "Bachelor of Informatics Engineering",

  period: "2021 — 2025",

  location: "Lampung, Indonesia",

  gpa: "3.48 / 4.00",

  thesis:
    "Social Media Data Analysis Dashboard Prototype Design for Disasters Using the Design Thinking Method.",

  logo: null,
};


/* ========================================
   SKILLS DATA
======================================== */

const skillGroups = [
  {
    title: "Design & Creative",
    skills: [
      "Figma",
      "Adobe Photoshop",
      "UI/UX Design",
      "Design Thinking",
      "Wireframing",
      "Prototyping",
      "Design System",
      "Graphic Design",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Golang",
      "PHP",
      "RESTful API",
      "MySQL",
      "CRUD",
      "Database Management",
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      "Python",
      "SQL",
      "Microsoft Excel",
      "Data Analysis",
      "Data Visualization",
      "Dashboard Design",
    ],
  },
  {
    title: "Development & Productivity",
    skills: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Postman",
      "Trello",
      "Microsoft Office",
    ],
  },
];


/* ========================================
   ACHIEVEMENTS DATA
======================================== */

const achievements = [
  {
    id: "itells-2025",

    title: "Gold Medal",

    event:
      "International Technology Enhanced Language Learning Symposium",

    year: "2025",
  },
  {
    id: "smart-mathematics-2023",

    title: "2nd Place",

    event: "Smart Mathematics Competition",

    year: "2023",
  },
  {
    id: "national-mathematics-2023",

    title: "3rd Place",

    event: "National Mathematics Competition",

    year: "2023",
  },
  {
    id: "supernova-2021",

    title: "1st Place",

    event:
      "Supernova Competition — Universitas Lampung",

    year: "2021",
  },
];


/* ========================================
   CERTIFICATE CATEGORIES
======================================== */

const certificateCategories = [
  "all",

  ...new Set(
    certificates
      .map((certificate) => certificate.category)
      .filter(
        (category) =>
          category &&
          category.toLowerCase() !== "all"
      )
  ),
];


/* ========================================
   SECTION HEADER
======================================== */

function SectionHeader({
  id,
  title,
  description,
}) {
  return (
    <div className="mb-5 md:mb-6">

      <h2
        id={id}
        className="heading-lg text-foreground"
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mt-2
            max-w-[75ch]

            text-sm
            leading-relaxed
            text-muted

            md:text-base
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}


/* ========================================
   ABOUT INTRODUCTION
======================================== */

function AboutIntroduction() {
  return (
    <header className="min-w-0">

      {/* Page title */}

      <h1
        id="about-title"
        className="display text-foreground"
      >
        About Me
      </h1>


      {/* Personal information */}

      <div className="mt-6 md:mt-8">

        <h2
          className="
            wrap-anywhere

            text-[1.5rem]
            font-semibold
            leading-tight
            tracking-tight

            text-foreground

            md:text-[1.75rem]
          "
        >
          Kevin Simorangkir
        </h2>

        <p
          className="
            mt-2

            text-sm
            font-medium
            leading-relaxed
            text-muted

            md:text-base
          "
        >
          Informatics Engineering Graduate
          {" · "}
          Design & Technology
        </p>

      </div>


      {/* Professional introduction */}

      <div
        className="
          about-description

          mt-5
          max-w-[90ch]

          space-y-3

          text-base
          leading-[1.85]
          text-muted
        "
      >
        <p>
          I am an Informatics Engineering graduate
          from Institut Teknologi Sumatera with
          experience in UI/UX design, full stack
          web development, and data analysis.
        </p>

        <p>
          My work combines human centered design,
          analytical thinking, and technical
          development to create functional,
          accessible, and meaningful digital
          experiences.
        </p>

        <p>
          I am interested in exploring the
          intersection of design and technology,
          continuously developing my skills through
          professional experience, personal projects,
          and learning.
        </p>
      </div>


      {/* Primary actions */}

      <div
        className="
          mt-6

          flex flex-wrap
          items-center gap-3

          md:mt-8
        "
      >
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="
            btn btn-primary
            max-w-full gap-2
          "
        >
          Resume

          <Download
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

          <span className="sr-only">
            (opens in a new tab)
          </span>
        </a>


        <Link
          href="/experience"
          className="
            btn btn-secondary
            max-w-full gap-2
          "
        >
          View experience

          <ArrowUpRight
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />
        </Link>


        <Link
          href="/projects"
          className="
            inline-flex min-h-[44px]
            items-center gap-2

            px-2

            text-sm
            font-medium
            text-foreground

            underline-offset-4
            hover:underline
          "
        >
          View projects

          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />
        </Link>

      </div>

    </header>
  );
}


/* ========================================
   AREAS OF EXPERTISE
======================================== */

function ExpertiseSection() {
  return (
    <section
      aria-labelledby="expertise-title"
      className="about-section"
    >

      <SectionHeader
        id="expertise-title"
        title="Areas of Expertise"
        description="The disciplines that shape my approach to digital products and technology."
      />

      <ul
        className="
          about-expertise-grid

          grid grid-cols-1
          gap-3

          sm:grid-cols-2
          xl:grid-cols-4

          md:gap-4
        "
      >
        {expertise.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.title}
              className="
                min-w-0

                rounded-lg
                bg-surface-alt

                p-5
                md:p-6
              "
            >

              <Icon
                size={26}
                strokeWidth={1.65}
                aria-hidden="true"
                className="text-foreground"
              />

              <h3
                className="
                  mt-4
                  wrap-anywhere

                  text-base
                  font-semibold
                  leading-snug
                  text-foreground
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-2
                  wrap-anywhere

                  text-sm
                  leading-relaxed
                  text-muted
                "
              >
                {item.description}
              </p>

            </li>
          );
        })}
      </ul>

    </section>
  );
}


/* ========================================
   EDUCATION LOGO
======================================== */

function EducationLogo() {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="
        grid size-[64px]
        shrink-0 place-items-center

        rounded-lg
        bg-surface-alt

        md:size-[72px]
      "
    >
      {education.logo && !failed ? (
        <Image
          src={education.logo}
          alt=""
          width={48}
          height={48}
          unoptimized
          draggable={false}
          onError={() => setFailed(true)}
          className="
            size-[44px]
            object-contain
          "
        />
      ) : (
        <GraduationCap
          size={30}
          strokeWidth={1.6}
          aria-hidden="true"
          className="text-foreground"
        />
      )}
    </div>
  );
}


/* ========================================
   EDUCATION SECTION
======================================== */

function EducationSection() {
  return (
    <section
      aria-labelledby="education-title"
      className="about-section"
    >

      <SectionHeader
        id="education-title"
        title="Education"
        description="My academic background and foundation in computer science and technology."
      />


      <div
        className="
          about-education

          grid min-w-0
          grid-cols-[64px_minmax(0,1fr)]

          items-start
          gap-4

          md:grid-cols-[72px_minmax(0,1fr)]
          md:gap-5
        "
      >

        <EducationLogo />


        <div className="min-w-0">

          {/* Institution */}

          <h3
            className="
              wrap-anywhere

              text-lg
              font-semibold
              leading-snug
              tracking-tight

              text-foreground

              md:text-xl
            "
          >
            {education.institution}
          </h3>


          {/* Degree */}

          <p
            className="
              mt-1

              text-sm
              font-medium
              leading-relaxed

              text-muted

              md:text-base
            "
          >
            {education.degree}
          </p>


          {/* Period and location */}

          <div
            className="
              mt-2

              flex flex-wrap
              items-center
              gap-x-3 gap-y-1

              text-xs
              leading-relaxed
              text-muted

              md:text-sm
            "
          >
            <span>{education.period}</span>

            <span aria-hidden="true">
              ·
            </span>

            <span>{education.location}</span>
          </div>


          {/* GPA */}

          <dl className="mt-4">

            <div
              className="
                flex flex-wrap
                items-baseline gap-2
              "
            >
              <dt
                className="
                  text-sm
                  text-muted
                "
              >
                Final GPA
              </dt>

              <dd
                className="
                  text-base
                  font-semibold
                  tabular-nums
                  text-foreground
                "
              >
                {education.gpa}
              </dd>
            </div>

          </dl>


          {/* Bachelor thesis */}

          <div className="mt-5">

            <h4
              className="
                text-sm
                font-semibold
                text-foreground
              "
            >
              Bachelor&apos;s Thesis
            </h4>

            <p
              className="
                mt-2
                max-w-[85ch]

                wrap-anywhere

                text-sm
                leading-[1.8]
                text-muted

                md:text-base
              "
            >
              {education.thesis}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}


/* ========================================
   SKILLS SECTION
======================================== */

function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="about-section"
    >

      <SectionHeader
        id="skills-title"
        title="Skills & Tools"
        description="Technologies, methodologies, and creative tools used across my work."
      />


      <div className="flex flex-col gap-5 md:gap-6">

        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="
              about-skill-row

              grid min-w-0
              gap-3

              md:grid-cols-[220px_minmax(0,1fr)]
              md:items-start
              md:gap-6
            "
          >

            {/* Skill category */}

            <h3
              className="
                wrap-anywhere

                text-sm
                font-semibold
                leading-relaxed
                text-foreground

                md:py-2
                md:text-base
              "
            >
              {group.title}
            </h3>


            {/* Skills list */}

            <ul
              aria-label={group.title}
              className="
                flex min-w-0
                flex-wrap items-center
                gap-2
              "
            >
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="
                    max-w-full
                    wrap-anywhere

                    rounded-sm
                    bg-surface-alt

                    px-3 py-2

                    text-sm
                    font-medium
                    leading-relaxed
                    text-muted
                  "
                >
                  {skill}
                </li>
              ))}
            </ul>

          </div>
        ))}

      </div>

    </section>
  );
}


/* ========================================
   ACHIEVEMENT ITEM
======================================== */

function AchievementItem({ achievement }) {
  return (
    <li
      className="
        about-achievement

        grid min-w-0
        grid-cols-[48px_minmax(0,1fr)]

        items-start
        gap-3

        md:grid-cols-[56px_minmax(0,1fr)_auto]
        md:items-center
        md:gap-5
      "
    >

      {/* Achievement icon */}

      <div
        className="
          grid size-[48px]
          shrink-0 place-items-center

          rounded-lg
          bg-surface-alt

          md:size-[56px]
        "
      >
        <Medal
          size={25}
          strokeWidth={1.65}
          aria-hidden="true"
          className="text-foreground"
        />
      </div>


      {/* Achievement information */}

      <div className="min-w-0">

        <h3
          className="
            text-base
            font-semibold
            leading-snug
            text-foreground
          "
        >
          {achievement.title}
        </h3>

        <p
          className="
            mt-1
            wrap-anywhere

            text-sm
            leading-relaxed
            text-muted
          "
        >
          {achievement.event}
        </p>

        <p
          className="
            mt-1

            text-xs
            tabular-nums
            text-muted

            md:hidden
          "
        >
          {achievement.year}
        </p>

      </div>


      {/* Desktop year */}

      <span
        className="
          about-achievement-year

          hidden

          text-sm
          tabular-nums
          text-muted

          md:block
        "
      >
        {achievement.year}
      </span>

    </li>
  );
}


/* ========================================
   ACHIEVEMENTS SECTION
======================================== */

function AchievementsSection() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="about-section"
    >

      <SectionHeader
        id="achievements-title"
        title="Awards & Achievements"
        description="Recognitions and milestones throughout my academic journey."
      />

      <ul
        className="
          flex flex-col
          gap-5

          md:gap-6
        "
      >
        {achievements.map((achievement) => (
          <AchievementItem
            key={achievement.id}
            achievement={achievement}
          />
        ))}
      </ul>

    </section>
  );
}


/* ========================================
   CERTIFICATE LOGO
======================================== */

function CertificateLogo({ certificate }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="
        grid size-[52px]
        shrink-0 place-items-center

        overflow-hidden
        rounded-md

        border border-border
        bg-background
      "
    >
      {certificate.logo && !failed ? (
        <Image
          src={certificate.logo}
          alt=""
          width={40}
          height={40}
          unoptimized
          draggable={false}
          onError={() => setFailed(true)}
          className="
            size-[36px]
            object-contain
          "
        />
      ) : (
        <Award
          size={26}
          strokeWidth={1.6}
          aria-hidden="true"
          className="text-foreground"
        />
      )}
    </div>
  );
}


/* ========================================
   CERTIFICATE CARD
======================================== */

function CertificateCard({ certificate }) {
  const cert = certificate;

  const cardClass = `
    group
    flex h-full min-w-0
    flex-col

    rounded-lg
    border border-border

    bg-background

    p-4
    md:p-5
  `;

  const content = (
    <>

      {/* Logo and action */}

      <div
        className="
          flex items-start
          justify-between gap-3
        "
      >

        <CertificateLogo
          key={cert.logo}
          certificate={cert}
        />

        {cert.pdf && (
          <span
            aria-hidden="true"
            className="
              grid size-[36px]
              shrink-0 place-items-center

              rounded-sm

              bg-surface-alt
              text-foreground

              motion-safe:transition-colors
              motion-safe:duration-200

              group-hover:bg-foreground
              group-hover:text-background
            "
          >
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
            />
          </span>
        )}

      </div>


      {/* Category */}

      {cert.category && (
        <p
          className="
            mt-4

            text-xs
            leading-relaxed
            text-muted
          "
        >
          {cert.category}
        </p>
      )}


      {/* Certificate title */}

      <h3
        className="
          mt-2
          wrap-anywhere

          text-base
          font-semibold
          leading-snug

          text-foreground

          underline-offset-4

          group-hover:underline
        "
      >
        {cert.title}
      </h3>


      {/* Issuer and date */}

      <div className="mt-3">

        {cert.issuer && (
          <p
            className="
              wrap-anywhere

              text-sm
              leading-relaxed
              text-muted
            "
          >
            {cert.issuer}
          </p>
        )}

        {cert.date && (
          <p
            className="
              mt-1

              text-xs
              tabular-nums
              text-muted
            "
          >
            {cert.date}
          </p>
        )}

      </div>


      {/* Credential link label */}

      {cert.pdf && (
        <p
          className="
            mt-auto pt-4

            text-xs
            font-medium
            leading-relaxed
            text-foreground
          "
        >
          View credential
        </p>
      )}

    </>
  );


  /* Certificate without document link */

  if (!cert.pdf) {
    return (
      <article className={cardClass}>
        {content}
      </article>
    );
  }


  /* Clickable certificate */

  return (
    <article className="min-w-0">

      <a
        href={cert.pdf}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View certificate: ${cert.title} (opens in a new tab)`}
        className={`
          ${cardClass}

          motion-safe:transition-colors

          hover:border-foreground

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-foreground
        `}
      >
        {content}
      </a>

    </article>
  );
}


/* ========================================
   CERTIFICATE FILTER
======================================== */

function CertificateFilter({
  category,
  onChange,
  total,
}) {
  return (
    <div
      className="
        mb-5

        flex flex-wrap
        items-center justify-between

        gap-x-4 gap-y-3

        md:mb-6
      "
    >

      <div
        role="group"
        aria-label="Filter certificates"
        className="
          flex min-w-0
          flex-wrap items-center
          gap-2
        "
      >
        {certificateCategories.map((item) => {
          const active = category === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              aria-pressed={active}
              aria-controls="certificate-results"
              className={`
                min-h-[44px]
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
              {item === "all" ? "All" : item}
            </button>
          );
        })}
      </div>


      {/* Results count */}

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
        {total === 1
          ? "Certificate"
          : "Certificates"}
      </p>

    </div>
  );
}


/* ========================================
   CERTIFICATES EMPTY STATE
======================================== */

function CertificatesEmptyState({ onReset }) {
  return (
    <div
      className="
        flex min-h-[240px]
        flex-col items-center
        justify-center gap-3

        rounded-lg
        bg-surface-alt

        px-5 py-10
        text-center
      "
    >

      <Award
        size={32}
        strokeWidth={1.5}
        aria-hidden="true"
        className="text-muted"
      />

      <h3
        className="
          text-lg
          font-semibold
          text-foreground
        "
      >
        No certificates found
      </h3>

      <p
        className="
          text-sm
          leading-relaxed
          text-muted
        "
      >
        There are no certificates in this category.
      </p>

      {certificates.length > 0 && (
        <button
          type="button"
          onClick={onReset}
          className="btn btn-secondary mt-2"
        >
          View all certificates
        </button>
      )}

    </div>
  );
}


/* ========================================
   CERTIFICATIONS SECTION
======================================== */

function CertificationsSection() {
  const [category, setCategory] =
    useState("all");

  const [showAll, setShowAll] =
    useState(false);


  /* Filter certificates */

  const filteredCertificates =
    category === "all"
      ? certificates
      : certificates.filter(
          (certificate) =>
            certificate.category === category
        );


  /* Limit visible certificates */

  const displayedCertificates = showAll
    ? filteredCertificates
    : filteredCertificates.slice(
        0,
        CERTIFICATES_PER_PAGE
      );


  const hasMore =
    filteredCertificates.length >
    CERTIFICATES_PER_PAGE;


  /* Change category */

  function handleCategoryChange(value) {
    setCategory(value);
    setShowAll(false);
  }


  return (
    <section
      aria-labelledby="certifications-title"
      className="about-section"
    >

      <SectionHeader
        id="certifications-title"
        title="Licenses & Certifications"
        description="Professional certifications and learning achievements across design, development, and technology."
      />


      {/* Category filters */}

      <CertificateFilter
        category={category}
        onChange={handleCategoryChange}
        total={filteredCertificates.length}
      />


      {/* Certificate results */}

      <div id="certificate-results">

        {displayedCertificates.length > 0 ? (
          <div
            className="
              about-certificates-grid

              grid grid-cols-1

              gap-4

              md:grid-cols-2
              xl:grid-cols-3
            "
          >
            {displayedCertificates.map(
              (certificate, index) => (
                <CertificateCard
                  key={
                    certificate.id ??
                    `${certificate.title}-${index}`
                  }
                  certificate={certificate}
                />
              )
            )}
          </div>
        ) : (
          <CertificatesEmptyState
            onReset={() =>
              handleCategoryChange("all")
            }
          />
        )}

      </div>


      {/* Show more / show less */}

      {hasMore && (
        <div
          className="
            mt-6

            flex flex-col
            items-center
            gap-3

            md:mt-8
          "
        >

          <p
            role="status"
            className="
              text-xs
              tabular-nums
              text-muted
            "
          >
            Showing {displayedCertificates.length}
            {" of "}
            {filteredCertificates.length} certificates
          </p>

          <button
            type="button"
            onClick={() =>
              setShowAll((previous) => !previous)
            }
            aria-expanded={showAll}
            aria-controls="certificate-results"
            className="
              btn btn-secondary
              max-w-full gap-2
            "
          >
            {showAll
              ? "Show fewer certificates"
              : "Show more certificates"}

            {showAll ? (
              <ChevronUp
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0"
              />
            ) : (
              <ChevronDown
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0"
              />
            )}
          </button>

        </div>
      )}

    </section>
  );
}


/* ========================================
   ABOUT PAGE
======================================== */

export default function AboutPage() {
  return (
    <section
      aria-labelledby="about-title"
      className="
        about-page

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

        {/* Personal introduction */}

        <AboutIntroduction />


        {/* Professional expertise */}

        <ExpertiseSection />


        {/* Academic background */}

        <EducationSection />


        {/* Technical and creative skills */}

        <SkillsSection />


        {/* Awards and achievements */}

        <AchievementsSection />


        {/* Professional certifications */}

        <CertificationsSection />

      </div>
    </section>
  );
}