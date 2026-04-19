import type { Metadata } from "next";

import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/outfit/index.css";

import "./globals.css";

import { LenisProvider } from "@/components/providers/LenisProvider";
import { profile, siteUrl } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Full Stack Developer`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.name} — Full Stack Developer with ${profile.yearsExperience} years of experience building scalable, real-time web applications with Next.js, Node.js, Django, and PostgreSQL.`,
  keywords: [
    "Puneet Verma",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Socket.IO",
    "PostgreSQL",
    "TypeScript",
    "Django",
    "FastAPI",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} | Full Stack Developer`,
    description: profile.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Full Stack Developer`,
    description: profile.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#030014",
  width: "device-width" as const,
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  sameAs: [profile.linkedin, profile.github],
  email: `mailto:${profile.email}`,
  knowsAbout: [
    "Next.js",
    "React",
    "Node.js",
    "Socket.IO",
    "PostgreSQL",
    "MongoDB",
    "Django",
    "FastAPI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
