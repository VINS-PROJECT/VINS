
import "./globals.css";

import { Plus_Jakarta_Sans } from "next/font/google";

import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import PageTransition from "@/components/PageTransition";

/* Typography */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/* Website Metadata */
export const metadata = {
  title: {
    default: "AUREN — Personal Portfolio",
    template: "%s | AUREN",
  },

  description:
    "AUREN is a personal portfolio exploring design, technology, and data. Where creativity meets technology.",

  applicationName: "AUREN",

  keywords: [
    "AUREN",
    "Personal Portfolio",
    "UI/UX Design",
    "Product Design",
    "Data Analyst",
    "Web Development",
  ],

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/icon/favicon.ico",
    shortcut: "/icon/favicon.ico",
    apple: "/icon/apple-touch-icon.png",
  },

  openGraph: {
    title: "AUREN — Personal Portfolio",
    description: "Where Creativity Meets Technology.",
    siteName: "AUREN",
    locale: "id_ID",
    type: "website",
  },
};

/* Viewport */
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

/* Root Layout */
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen antialiased">
        <ClientLayoutWrapper>
          <main className="relative flex min-h-screen flex-col">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
