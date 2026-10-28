import type { Metadata } from "next";

import {
  Inter,
  Manrope,
  Montserrat,
  Playfair_Display,
} from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";
import PageLoader from "@/components/PageLoader";

import { LanguageProvider } from "@/components/LanguageProvider";
import { ArgentinaModeProvider } from "@/components/ArgentinaModeProvider";
import AccessibilityTools from "@/components/AccessibilityTools";

/* import "@n8n/chat/style.css"; */

/* import LumyChat from "@/components/LumyChat"; */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(
    "https://milagros-lasschar-portfolio.netlify.app"
  ),
  applicationName: "Milagros Belén Lasschar",

  title: {
    default:
      "Milagros Belén Lasschar | Software Developer y Diseñadora UX/UI",
    template: "%s | Milagros Belén Lasschar",
  },

  description:
    "Portfolio de Milagros Belén Lasschar: Software Developer y diseñadora UX/UI, con experiencia como Salesforce CRM Administrator y Salesforce Developer. React, Next.js y soluciones digitales.",

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },

  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Milagros Belén Lasschar",
    title:
      "Milagros Belén Lasschar | Software Developer y Diseñadora UX/UI",
    description:
      "Software Developer y diseñadora UX/UI, con experiencia como Salesforce CRM Administrator y Salesforce Developer. Especializada en React, Next.js y productos digitales.",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Milagros Belén Lasschar",
  alternateName: "Molly Folly",
  url: "https://milagros-lasschar-portfolio.netlify.app/",
  inLanguage: "es-AR",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Milagros Belén Lasschar",
  jobTitle: "Software Developer, UX/UI Designer, Salesforce CRM Administrator and Salesforce Developer",
  url: "https://milagros-lasschar-portfolio.netlify.app/",
  sameAs: [
    "https://github.com/Molly2605",
    "https://www.linkedin.com/in/milagros-lasschar-software-developer/",
  ],
  worksFor: {
    "@type": "Organization",
    name: "VV Consulting",
  },
  knowsAbout: [
    "Software Development",
    "React",
    "Next.js",
    "TypeScript",
    "REST APIs",
    "Salesforce CRM",
    "Salesforce CRM Administration",
    "Salesforce Development",
    "UX/UI Design",
    "Artificial Intelligence",
    "Automation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.dataset.theme =
                    window.localStorage.getItem('portfolio-argentina-mode') === 'true'
                      ? 'argentina'
                      : '';
                } catch (error) {}
              })();
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <CursorDot />
        <PageLoader />

        <ArgentinaModeProvider>
          <LanguageProvider>
            <AccessibilityTools />
            <Navbar />

            <main id="main-content" className="min-h-screen" tabIndex={-1}>
              {children}
            </main>

            {/* 🤖 <LumyChat /> */}

            <Footer />
          </LanguageProvider>
        </ArgentinaModeProvider>
      </body>
    </html>
  );
}
