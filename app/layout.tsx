import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#090a0f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Web Design — Webs modernas para negocios",
  description:
    "Diseñamos páginas web modernas, rápidas y adaptadas a negocios y emprendimientos. Desde la idea hasta la publicación.",
  keywords: [
    "diseño web",
    "páginas web para negocios",
    "desarrollo web",
    "landing pages",
    "sitios web profesionales",
    "portfolio web",
  ],
  authors: [{ name: "WEB DESIGN" }],
  creator: "WEB DESIGN",
  publisher: "WEB DESIGN",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://webdesign-negocios.vercel.app",
    siteName: "WEB DESIGN",
    title: "Web Design — Webs modernas para negocios",
    description:
      "Diseñamos páginas web modernas, rápidas y adaptadas a negocios y emprendimientos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design — Webs modernas para negocios",
    description:
      "Diseñamos páginas web modernas, rápidas y adaptadas a negocios y emprendimientos.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#090a0f] text-neutral-100 font-sans">
        {children}
      </body>
    </html>
  );
}
