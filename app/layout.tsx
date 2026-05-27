import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

// ─── Font ─────────────────────────────────────────────────────────────────────
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

// ─── Constants ────────────────────────────────────────────────────────────────
const SITE_URL = "https://khriztianmoreno.dev";
const FULL_NAME = "Cristian Moreno";
const HANDLE = "khriztianmoreno";

// ─── Viewport (theme-color lives here in Next.js 14+) ─────────────────────────
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0f16" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  colorScheme: "dark light",
};

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${HANDLE} · AI Fullstack Engineer`,
    template: `%s · ${HANDLE}.dev`,
  },

  description:
    "Interactive terminal-style portfolio of Cristian Moreno — Google Developer Expert, AWS Community Builder and Medellin.js co-organizer. Expert in JavaScript, React, React Native, Node.js, and AI-driven full-stack development.",

  keywords: [
    HANDLE,
    FULL_NAME,
    "AI Fullstack Engineer",
    "Google Developer Expert",
    "GDE Web Technologies",
    "AWS Community Builder",
    "Cloudinary Media Developer Expert",
    "Medellin.js",
    "MedellinJS organizer",
    "JavaScript developer",
    "TypeScript developer",
    "React developer",
    "React Native developer",
    "Next.js developer",
    "Vue.js developer",
    "Nuxt developer",
    "Node.js developer",
    "GraphQL developer",
    "Full Stack Engineer",
    "Software Engineer Colombia",
    "Medellín developer",
    "Colombia tech",
    "developer portfolio",
    "terminal portfolio",
    "web development",
    "mobile development",
    "cloud architecture",
    "AWS",
    "Azure",
    "agile engineering",
  ],

  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,
  category: "technology",

  // ── Canonical + alternates ─────────────────────────────────────────────────
  alternates: {
    canonical: SITE_URL,
  },

  // ── Indexing directives ────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${HANDLE}.dev`,
    title: `${HANDLE} · AI Fullstack Engineer`,
    description:
      "Interactive terminal portfolio · Google Developer Expert · AWS Community Builder · Medellin.js co-organizer.",
    // opengraph-image.tsx in /app is auto-discovered by Next.js
    firstName: "Cristian",
    lastName: "Moreno",
    username: HANDLE,
    gender: "male",
  },

  // ── Twitter / X card ─────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    site: `@${HANDLE}`,
    creator: `@${HANDLE}`,
    title: `${HANDLE} · AI Fullstack Engineer`,
    description:
      "Interactive terminal portfolio · Google Developer Expert · AWS Community Builder · Medellin.js co-organizer.",
    // twitter-image is inferred from opengraph-image.tsx
  },

  // ── Verification placeholders (add real tokens when you set up Search Console) ──
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
  //   yandex: "YOUR_YANDEX_VERIFICATION_TOKEN",
  // },
};

// ─── JSON-LD structured data ──────────────────────────────────────────────────
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: FULL_NAME,
  alternateName: HANDLE,
  url: SITE_URL,
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/face.png`,
    contentUrl: `${SITE_URL}/face.png`,
  },
  jobTitle: "AI Fullstack Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Matter Supply",
  },
  description:
    "Google Developer Expert (Web Technologies), AWS Community Builder, Cloudinary MDE, and Medellin.js co-organizer with 10+ years of experience in JavaScript, React, Node.js, and AI-driven full-stack development.",
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "React Native",
    "Next.js",
    "Vue.js",
    "Nuxt.js",
    "Node.js",
    "GraphQL",
    "AWS",
    "Azure",
    "Agile methodologies",
    "Artificial Intelligence",
    "Full Stack Development",
  ],
  award: [
    "Microsoft Most Valuable Professional — Developer Technologies",
    "Google Developer Expert — Web Technologies",
    "AWS Community Builder",
    "Cloudinary Media Developer Expert",
  ],
  sameAs: [
    "https://www.linkedin.com/in/khriztianmoreno/",
    "https://github.com/khriztianmoreno",
    "https://twitter.com/khriztianmoreno",
    "https://www.youtube.com/khriztianmoreno",
    "https://www.instagram.com/khriztianmoreno",
    "https://www.facebook.com/khriztianmoreno",
  ],
  email: "khriztianmoreno@gmail.com",
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Politécnico Colombiano Jaime Isaza Cadavid",
    },
  ],
  nationality: {
    "@type": "Country",
    name: "Colombia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Medellín",
    addressCountry: "CO",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: `${HANDLE}.dev`,
  url: SITE_URL,
  description:
    "Interactive terminal-style portfolio of Cristian Moreno (khriztianmoreno)",
  author: { "@id": `${SITE_URL}/#person` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: SITE_URL,
  name: `${FULL_NAME} — AI Fullstack Engineer Portfolio`,
  description:
    "Interactive terminal-style developer portfolio showcasing skills, experience, and projects of Cristian Moreno.",
  mainEntity: { "@id": `${SITE_URL}/#person` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  dateCreated: "2024-01-01",
  dateModified: new Date().toISOString().split("T")[0],
  inLanguage: "en-US",
};

// ─── Layout ────────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} h-full antialiased`}>
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personSchema,
              websiteSchema,
              profilePageSchema,
            ]),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
