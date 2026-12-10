/* ========================================
   VINS PORTFOLIO 2027
   EXPERIENCE DATA
======================================== */


/* ========================================
   ORGANIZATION LOGOS
======================================== */

const logos = {
  namura:
    "/Logo/Experience/Namura-Property.png",

  telkom:
    "https://www.telkom.co.id/minio/show/data/image_upload/page/1594112895830_compress_PNG%20Icon%20Telkom.png",

  ymsc:
    "/Logo/Experience/Media-Selaras.png",

  dicoding:
    "https://dicoding-web-img.sgp1.cdn.digitaloceanspaces.com/original/commons/dicoding-logo-full.png",

  digistar:
    "/Logo/Experience/Digistar-Class.png",

  dppi:
    "/Logo/Experience/DPPI.png",

  llf:
    "/Logo/Experience/Lampung-Leadership-Forum.png",

  pmk:
    "https://km-itera.com/storage/ormawa_images/cdvKkuBcHulQSSmvbD2hMWTqOhz3ET7QhlS36JBQ.jpg",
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
    id: "digistar-class-manager",
    type: "organization",

    title: "Class Manager",
    company: "Digistar Class Telkom Indonesia",

    period: "Aug 2024 — Oct 2024",
    location: null,
    employmentType: null,

    logo: logos.digistar,

    current: false,
    featured: false,

    skills: [
      "Leadership",
      "Class Management",
      "Communication",
      "Team Coordination",
      "Program Management",
    ],

    desc: [
      "Managed Digistar Class activities focused on developing participants' soft skills and hard skills.",
      "Coordinated class activities and supported communication among program participants.",
      "Supported the implementation of learning and professional development activities.",
    ],
  },

  {
    id: "dppi-member",
    type: "organization",

    title: "Member",
    company: "Duta Potensi Pemuda Indonesia",

    period: "Apr 2024 — Dec 2024",
    location: null,
    employmentType: null,

    logo: logos.dppi,

    current: false,
    featured: false,

    skills: [
      "Program Development",
      "Human Resources",
      "Teamwork",
      "Communication",
      "Organizational Management",
    ],

    desc: [
      "Designed and developed programs aligned with the organization's goals, vision, and mission.",
      "Supported the implementation of organizational programs and activities.",
      "Collaborated with team members to achieve organizational objectives.",
    ],
  },

  {
    id: "lampung-leadership-forum",
    type: "organization",

    title: "Member",
    company: "Lampung Leadership Forum",

    period: "2024",
    location: "Lampung, Indonesia",
    employmentType: null,

    logo: logos.llf,

    current: false,
    featured: false,

    skills: [
      "Event Management",
      "Event Planning",
      "Communication",
      "Team Coordination",
      "Time Management",
    ],

    desc: [
      "Developed the event rundown for Lampung Leadership Forum 2024.",
      "Coordinated audiences, speakers, and performers throughout event sessions.",
      "Supported event preparation and execution according to the established schedule.",
    ],
  },

  {
    id: "pmk-public-relations",
    type: "organization",

    title: "Head of Public Relations",
    company: "PMK ITERA Easter Celebration",

    period: "2023",
    location: "Lampung, Indonesia",
    employmentType: null,

    logo: logos.pmk,

    current: false,
    featured: false,

    skills: [
      "Public Relations",
      "Leadership",
      "Communication",
      "Event Management",
      "Team Coordination",
    ],

    desc: [
      "Established effective communication flows throughout event preparation and execution.",
      "Coordinated public relations activities with the organizing committee.",
      "Supported communication and information distribution during the Easter Celebration.",
    ],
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