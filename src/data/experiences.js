/* ========================================
   VINS PORTFOLIO 2027
   EXPERIENCE DATA
======================================== */


/* ========================================
   ORGANIZATION LOGOS
======================================== */

const logos = {
  namura:
    "Logo/Experience/Namura-Property.png",

  telkom:
    "https://www.telkom.co.id/minio/show/data/image_upload/page/1594112895830_compress_PNG%20Icon%20Telkom.png",

  ymsc:
    "/Logo/Experience/Media-Selaras.png",

  dicoding:
    "https://dicoding-web-img.sgp1.cdn.digitaloceanspaces.com/original/commons/dicoding-logo-full.png",

  itera:
    "https://www.itera.ac.id/wp-content/uploads/2018/03/logo-itera.png",

  pmk:
    "https://km-itera.com/storage/ormawa_images/cdvKkuBcHulQSSmvbD2hMWTqOhz3ET7QhlS36JBQ.jpg",

  hmif:
    "https://km-itera.com/storage/ormawa_images/VRh2vTcAFZypQATnka1KgkZkBMTb0r8ujVP3tgqw.png",

  pplk: null,
};


/* ========================================
   PROFESSIONAL EXPERIENCE
======================================== */

export const professional = [
  {
    id: "namura-property",
    type: "professional",

    title: "Web Developer",
    company: "PT Namura Property",

    period: "Jul 2025 — Present",
    location: "Lampung, Indonesia",
    employmentType: null,

    logo: logos.namura,

    current: true,
    featured: true,

    skills: [
      "Next.js",
      "Golang",
      "RESTful API",
      "Database Management",
      "Software Testing",
    ],

    desc: [
      "Develop and maintain web applications with Next.js on the frontend and Golang on the backend.",
      "Integrate RESTful APIs and implement business logic and database-driven functionality.",
      "Translate business requirements into reliable software features while resolving technical issues with team members.",
      "Participate in structured development cycles covering planning, implementation, testing, and release.",
    ],
  },

  {
    id: "telkom-ui-designer",
    type: "professional",

    title: "UI Designer",
    company: "PT Telekomunikasi Indonesia",

    period: "Nov 2025 — Oct 2026",
    location: "Jakarta, Indonesia",
    employmentType: null,

    logo: logos.telkom,

    current: false,
    featured: true,

    skills: [
      "Figma",
      "UI/UX Design",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Dashboard Design",
    ],

    desc: [
      "Designed and refined more than 20 mobile and desktop screens for Telkom digital products.",
      "Used customer research findings to inform interface and product improvements.",
      "Produced wireframes and interactive Figma prototypes to communicate user flows and support development handoff.",
      "Worked with product and engineering teams on digital interfaces and customer analytics dashboards.",
    ],
  },

  {
    id: "ymsc-creative-designer",
    type: "professional",

    title: "Creative Designer",
    company: "PT Yayasan Media Selaras Cendekiawan",

    period: "Jan 2025 — Aug 2025",
    location: "Bogor, Indonesia",
    employmentType: null,

    logo: logos.ymsc,

    current: false,
    featured: true,

    skills: [
      "Graphic Design",
      "Visual Identity",
      "Branding",
      "Social Media Design",
      "Event Design",
    ],

    desc: [
      "Created branded social media graphics for feeds and stories.",
      "Developed six department logos with distinct visual identities.",
      "Worked with the Partnership team on tailored visual guides for partners.",
      "Produced ten event assets, including certificates, OBS layouts, and promotional posters.",
    ],
  },

  {
    id: "ymsc-web-developer",
    type: "professional",

    title: "Web Developer",
    company: "PT Yayasan Media Selaras Cendekiawan",

    period: "Jan 2025 — Aug 2025",
    location: "Bogor, Indonesia",
    employmentType: "Freelance",

    logo: logos.ymsc,

    current: false,
    featured: true,

    skills: [
      "Next.js",
      "Golang",
      "RESTful API",
      "CRUD",
      "Git",
      "Software Testing",
    ],

    desc: [
      "Built responsive web applications with Next.js and Golang.",
      "Implemented frontend interfaces and backend services based on system requirements.",
      "Structured databases and developed CRUD operations for application data.",
      "Used Git, functional testing, and debugging to maintain application quality.",
    ],
  },

  {
    id: "telkom-data-system-intern",
    type: "professional",

    title: "Data & System Intern (BGES MBB)",
    company: "Telkom Witel Regional Lampung",

    period: "Jul 2024 — Aug 2024",
    location: "Lampung, Indonesia",
    employmentType: "Internship",

    logo: logos.telkom,

    current: false,
    featured: true,

    skills: [
      "Project Management",
      "Team Leadership",
      "Resource Planning",
      "Progress Evaluation",
      "Stakeholder Reporting",
    ],

    desc: [
      "Led a multidisciplinary development team of 10 to 15 members across design, frontend, and backend roles.",
      "Coordinated project schedules and budget allocation.",
      "Reviewed development progress every two weeks to maintain delivery timelines.",
      "Reported project progress, resource utilization, and development activities to stakeholders.",
    ],
  },

  {
    id: "dicoding-web-development",
    type: "professional",

    title: "Web Developer",
    company: "Baparekraf Digital Talent (BDT) Dicoding",

    period: "Feb 2024 — Aug 2024",
    location: "Jakarta, Indonesia",
    employmentType: "Bootcamp",

    logo: logos.dicoding,

    current: false,
    featured: false,

    skills: [
      "PHP",
      "Bootstrap",
      "Full Stack Development",
      "Waterfall Methodology",
      "Software Development",
    ],

    desc: [
      "Developed Harvesty, a full stack web platform addressing agricultural challenges.",
      "Integrated frontend and backend features using PHP and Bootstrap.",
      "Applied the Waterfall methodology and completed all scheduled project deliverables.",
      "Coordinated development tasks with team members to meet project requirements.",
    ],
  },
];


/* ========================================
   LEADERSHIP & ORGANIZATIONAL EXPERIENCE
======================================== */

export const organizational = [
  {
    id: "pmk-public-relations",
    type: "organization",

    title: "Celebration Head of Public Relations",
    company: "PMK ITERA",

    period: "2023",
    location: null,
    employmentType: null,

    logo: logos.pmk,

    current: false,
    featured: false,

    skills: [],
    desc: [],
  },

  {
    id: "practicum-computers-software",
    type: "organization",

    title: "Practicum Assistant",
    company: "Introduction to Computers & Software",

    period: "2022 — 2023",
    location: null,
    employmentType: null,

    logo: logos.itera,

    current: false,
    featured: false,

    skills: [],
    desc: [],
  },

  {
    id: "practicum-programming-algorithms",
    type: "organization",

    title: "Practicum Assistant",
    company: "Programming Algorithms",

    period: "2022 — 2023",
    location: null,
    employmentType: null,

    logo: logos.itera,

    current: false,
    featured: false,

    skills: [],
    desc: [],
  },

  {
    id: "pplk-backend-developer",
    type: "organization",

    title: "Backend Developer",
    company: "PPLK ITERA",

    period: "2022",
    location: null,
    employmentType: null,

    logo: logos.pplk,

    current: false,
    featured: false,

    skills: [],
    desc: [],
  },

  {
    id: "hmif-vice-chair",
    type: "organization",

    title: "Vice Chair",
    company: "HMIF ITERA Christmas Event",

    period: "2022",
    location: null,
    employmentType: null,

    logo: logos.hmif,

    current: false,
    featured: false,

    skills: [],
    desc: [],
  },
];


/* ========================================
   ALL EXPERIENCES
======================================== */

export const allExperiences = [
  ...professional,
  ...organizational,
];


/* ========================================
   FEATURED EXPERIENCES
======================================== */

export const featuredExperiences =
  professional.filter(
    (experience) => experience.featured
  );


/* ========================================
   CURRENT EXPERIENCES
======================================== */

export const currentExperiences =
  professional.filter(
    (experience) => experience.current
  );


/* ========================================
   EXPERIENCE STATISTICS
======================================== */

export const experienceStats = {
  total: allExperiences.length,
  professional: professional.length,
  organizational: organizational.length,
  featured: featuredExperiences.length,
  current: currentExperiences.length,
};