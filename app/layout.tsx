import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
/*import "@n8n/chat/style.css";*/
/* import LumyChat from "@/components/LumyChat"; */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Milagros Lasschar | Portfolio Studio",
  description:
    "A high-end dev and design studio specializing in editorial and artistic brand identity",
    icons: {
    icon: "/images/personal/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />

        <main className="min-h-screen">{children}</main>

        {/* 🤖 <LumyChat />*/}
        <Footer />
      </body>
    </html>
  );
}