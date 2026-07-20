import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/data/content";

const siteUrl = "https://powshikreddy.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.fullName} — Software Engineer & AI Builder`,
    template: `%s — ${profile.fullName}`,
  },
  description:
    "Kotamreddy Powshik Reddy — B.Tech CSE student, Python developer, and AI builder crafting intelligent software with curiosity, creativity, and code.",
  keywords: [
    "Kotamreddy Powshik Reddy",
    "Powshik Reddy",
    "Software Engineer",
    "Python Developer",
    "AI Developer",
    "Portfolio",
    "React Developer",
    "Prompt Engineering",
    "RAG",
  ],
  authors: [{ name: profile.fullName, url: profile.linkedin }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.fullName} — Software Engineer & AI Builder`,
    description:
      "A cinematic 3D portfolio — building intelligent software with curiosity, creativity, and code.",
    siteName: profile.fullName,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: profile.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — Software Engineer & AI Builder`,
    description:
      "A cinematic 3D portfolio — building intelligent software with curiosity, creativity, and code.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kotamreddy Powshik Reddy",
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  jobTitle: "Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nellore",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
