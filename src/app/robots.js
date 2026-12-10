/* ========================================
   VINS PORTFOLIO 2027
   ROBOTS CONFIGURATION
======================================== */

const BASE_URL = "https://kvins.web.id";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}