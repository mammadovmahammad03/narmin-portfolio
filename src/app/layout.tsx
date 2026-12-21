import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor/CustomCursor";
import Loader from "@/components/ui/Loader/Loader";
import { site, SITE_URL } from "@/data/site";

import "./globals.scss";

/*
 * Three faces, three jobs: headlines, running text, metadata.
 *
 * Self-hosted rather than next/font/google: under Turbopack on the Linux CI
 * runner next/font/google fails to resolve the downloaded font files, which
 * breaks the Pages build. These are the same latin-subset variable files
 * Google Fonts serves (all three are SIL Open Font License 1.1).
 */
const display = localFont({
  src: "./fonts/SpaceGrotesk-latin.woff2",
  weight: "500 700",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono-latin.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

const description =
  "Flutter Developer based in Baku, Azerbaijan. Scalable mobile applications built with Flutter and Dart — Clean Architecture, BLoC, Riverpod and Provider state management, REST APIs and Firebase — alongside front-end work in React.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.fullName} — ${site.role}`,
    template: `%s — ${site.fullName}`,
  },
  description,
  applicationName: `${site.fullName} — Portfolio`,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  keywords: [
    "Flutter Developer",
    "Dart",
    "Mobile Developer",
    "Riverpod",
    "BLoC",
    "Firebase",
    "React",
    "Baku",
    "Azerbaijan",
    site.fullName,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: `${site.fullName} — ${site.role}`,
    title: `${site.fullName} — ${site.role}`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} — ${site.role}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f0" },
  ],
  colorScheme: "dark light",
};

/**
 * Applies the stored theme before first paint. Without this the page would
 * render dark and then snap to light for anyone who chose it.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("narmin:theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch(e){}})();`;

/** Structured data so search results show a person, not just a page. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  url: SITE_URL,
  sameAs: [site.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Baku",
    addressCountry: "AZ",
  },
  worksFor: { "@type": "Organization", name: "AzeriMed MMC" },
  knowsAbout: [
    "Flutter",
    "Dart",
    "Swift",
    "Kotlin",
    "Clean Architecture",
    "BLoC",
    "Riverpod",
    "Provider",
    "GetIt",
    "Firebase",
    "REST APIs",
    "React",
    "JavaScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          {/* Without JS, nothing should stay hidden behind an animation. */}
          <style>{`.loaderRoot{display:none!important}[data-reveal]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll>
          <Loader />
          <CustomCursor />
          <a className="skipLink" href="#main">
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
