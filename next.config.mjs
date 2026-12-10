/** @type {import('next').NextConfig} */

/* ========================================
   VINS PORTFOLIO 2027
   VERSION 1.0.1
   SECURITY CONFIGURATION
======================================== */

const isProduction =
  process.env.NODE_ENV === "production";

const CSP_REPORT_ONLY =
  process.env.CSP_ENFORCE !== "true";


/* ========================================
   CONTENT SECURITY POLICY
======================================== */

const contentSecurityPolicy = [

  // Default sources
  "default-src 'self'",

  // Next.js & Cloudflare scripts
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",

  // Tailwind CSS & inline styles
  "style-src 'self' 'unsafe-inline'",

  // Local & external images
  "img-src 'self' data: blob: https:",

  // Local fonts
  "font-src 'self' data:",

  // External API connections
  `connect-src 'self'
    blob:
    https://formspree.io
    https://api.iconify.design
    https://api.simplesvg.com
    https://api.unisvg.com`,

  // Audio & video
  "media-src 'self' blob: https:",

  // PDF.js & web workers
  "worker-src 'self' blob:",

  // Disable legacy embedded objects
  "object-src 'none'",

  // Local iframe & PDF preview
  "frame-src 'self' blob: https://challenges.cloudflare.com",

  // Prevent clickjacking
  "frame-ancestors 'none'",

  // Restrict base URL
  "base-uri 'self'",

  // Restrict form submissions
  "form-action 'self' https://formspree.io",

]
  .join("; ")
  .replace(/\s+/g, " ")
  .trim();


/* ========================================
   HTTP SECURITY HEADERS
======================================== */

const securityHeaders = [

  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },

  {
    key: "X-Frame-Options",
    value: "DENY",
  },

  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },

  {
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
    ].join(", "),
  },

  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000",
        },

        {
          key: CSP_REPORT_ONLY
            ? "Content-Security-Policy-Report-Only"
            : "Content-Security-Policy",

          value: contentSecurityPolicy,
        },
      ]
    : []),

];


/* ========================================
   NEXT.JS CONFIGURATION
======================================== */

const nextConfig = {

  // Hide Next.js identification header
  poweredByHeader: false,

  // Apply security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

};


export default nextConfig;