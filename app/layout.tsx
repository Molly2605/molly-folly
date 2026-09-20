import type { Metadata } from "next";

import {
  Bodoni_Moda,
  Inter,
  Italianno,
  Manrope,
  Montserrat,
  Playfair_Display,
} from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";

import { LanguageProvider } from "@/components/LanguageProvider";
import { ArgentinaModeProvider } from "@/components/ArgentinaModeProvider";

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

const editorial = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

const script = Italianno({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://milagros-lasschar-portfolio.netlify.app"
  ),

  title: {
    default:
      "Milagros Belén Lasschar | Software Developer | UX/UI Designer",
    template: "%s | Milagros Belén Lasschar",
  },

  description:
    "Portfolio de Milagros Belén Lasschar, Software Developer y UX/UI Designer. Experiencia en React, Next.js, TypeScript, APIs, automatización, Inteligencia Artificial y Salesforce CRM.",

  icons: {
    icon: "/images/personal/favicon.png",
  },

  openGraph: {
    type: "website",
    locale: "es_AR",
    title:
      "Milagros Belén Lasschar | Software Developer | UX/UI Designer",
    description:
      "Software Developer y UX/UI Designer con experiencia en React, Next.js, TypeScript, APIs, automatización, Inteligencia Artificial y Salesforce CRM.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Milagros Belén Lasschar",
  jobTitle: "Software Developer",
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
      className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${manrope.variable} ${editorial.variable} ${script.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <CursorDot />

        <ArgentinaModeProvider>
          <LanguageProvider>
            <Navbar />

            <main className="min-h-screen">{children}</main>

            {/* 🤖 <LumyChat /> */}

            <Footer />
          </LanguageProvider>
        </ArgentinaModeProvider>
      </body>
    </html>
  );
}