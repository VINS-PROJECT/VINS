/** @type {import('next').NextConfig} */

/* ========================================
   VINS PORTFOLIO 2027
   SECURITY CONFIGURATION
======================================== */

const isProduction =
  process.env.NODE_ENV === "production";

const CSP_REPORT_ONLY = true;

/* ========================================
   CONTENT SECURITY POLICY
======================================== */

const contentSecurityPolicy = [
  "default-src 'self'",

  "script-src 'self' 'unsafe-inline'",

  "style-src 'self' 'unsafe-inline'",

  "img-src 'self' data: blob: https:",

  "font-src 'self' data:",

  `connect-src 'self'
    https://formspree.io
    https://api.iconify.design
    https://api.simplesvg.com
    https://api.unisvg.com`,

  "media-src 'self' blob: https:",

  "worker-src 'self' blob:",

  "object-src 'none'",

  "frame-src 'none'",

  "frame-ancestors 'none'",

  "base-uri 'self'",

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
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000",
  },

  ...(isProduction
    ? [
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
  poweredByHeader: false,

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