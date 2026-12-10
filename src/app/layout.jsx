import "./globals.css";

import { Plus_Jakarta_Sans } from "next/font/google";

import {
  AccessibilityProvider,
} from "@/context/AccessibilityContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import PageTransition from "@/components/PageTransition";
import MaintenancePopup from "@/components/utilities/MaintenancePopup";
import FloatingUtilities from "@/components/utilities/FloatingUtilities";

/* ========================================
   TYPOGRAPHY
======================================== */

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/* ========================================
   WEBSITE CONFIGURATION
======================================== */

const SITE_NAME = "VINS Portfolio 2027";

const SITE_DESCRIPTION =
  "The personal portfolio of Kevin Simorangkir, showcasing projects and experiences in UI/UX design, web development, and data analysis.";

/* ========================================
   WEBSITE METADATA
======================================== */

export const metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  authors: [
    {
      name: "Kevin Simorangkir",
    },
  ],

  creator: "Kevin Simorangkir",

  publisher: "VINS",

  keywords: [
    "VINS",
    "VINS Portfolio",
    "VINS Portfolio 2027",
    "Kevin Simorangkir",
    "Personal Portfolio",
    "UI/UX Designer",
    "Product Designer",
    "Data Analyst",
    "Web Development",
    "Informatics",
  ],

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/icons/VINS-White-Single.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/VINS-White-Single.png",
  },

  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

/* ========================================
   VIEWPORT
======================================== */

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

/* ========================================
   ROOT LAYOUT
======================================== */

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={jakarta.variable}
    >
      <body
        className="
          min-h-screen
          bg-background
          font-sans
          text-foreground
          antialiased
        "
      >
        <AccessibilityProvider>

          {/* Keyboard skip navigation */}

          <a
            href="#main-content"
            className="skip-link"
          >
            Skip to main content
          </a>

          <ClientLayoutWrapper>

            <main
              id="main-content"
              tabIndex={-1}
              className="
                relative
                flex min-h-screen
                min-w-0 flex-col
              "
            >
              <PageTransition>
                {children}
              </PageTransition>
            </main>

          </ClientLayoutWrapper>

          <MaintenancePopup />

          <FloatingUtilities />

        </AccessibilityProvider>
      </body>
    </html>
  );
}