import { projectsData } from "@/data/projects";
import { articles } from "@/data/articles";

/* ========================================
   VINS PORTFOLIO 2027
   DYNAMIC SITEMAP
======================================== */

const BASE_URL = "https://kvins.web.id";

/* ========================================
   STATIC ROUTES
======================================== */

const staticRoutes = [
  "/",
  "/projects",
  "/experience",
  "/about",
  "/article",
  "/contact",
  "/changelog",
  "/roadmap",
  "/privacy-policy",
  "/terms",
  "/accessibility",
];

/* ========================================
   HELPERS
======================================== */

function isPublished(item) {
  return (
    typeof item.slug === "string" &&
    item.slug.trim().length > 0 &&
    item.published !== false &&
    item.status !== "draft"
  );
}

function isDetailProject(project) {
  if (project.displayMode === "detail") {
    return true;
  }

  return (
    project.displayMode !== "preview" &&
    project.category !== "Graphic Design"
  );
}

function createEntry(path) {
  return {
    url: new URL(path, BASE_URL).href,
  };
}

/* ========================================
   GENERATE SITEMAP
======================================== */

export default function sitemap() {

  // Static pages
  const staticPages = staticRoutes.map(createEntry);

  // Project detail pages
  const projectPages = projectsData
    .filter(isPublished)
    .filter(isDetailProject)
    .map((project) =>
      createEntry(
        `/projects/${encodeURIComponent(project.slug.trim())}`
      )
    );

  // Article detail pages
  const articlePages = articles
    .filter(isPublished)
    .map((article) =>
      createEntry(
        `/article/${encodeURIComponent(article.slug.trim())}`
      )
    );

  // Combine all pages
  const allPages = [
    ...staticPages,
    ...projectPages,
    ...articlePages,
  ];

  // Remove duplicate URLs
  return Array.from(
    new Map(
      allPages.map((page) => [page.url, page])
    ).values()
  );
}