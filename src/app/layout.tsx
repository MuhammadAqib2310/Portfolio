import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://portfolio-two-henna-88muozl67z.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Muhammad Aqib — AI Automation Engineer & Full Stack Developer | Pakistan",
    template: "%s | Muhammad Aqib",
  },
  description:
    "Muhammad Aqib is an AI Automation Engineer & Full Stack Developer from Pakistan. Expert in React, Next.js, Python, FastAPI, LangChain, OpenAI, and AI Agent development. Building intelligent SaaS platforms, AI automation systems, and modern web applications for global clients.",

  keywords: [
    "Muhammad Aqib",
    "AI Automation Engineer Pakistan",
    "Full Stack Developer Pakistan",
    "AI Agent Developer",
    "Next.js Developer Pakistan",
    "React Developer Pakistan",
    "Python Developer Pakistan",
    "LangChain Developer",
    "OpenAI Integration",
    "SaaS Developer",
    "FastAPI Developer",
    "Freelance Full Stack Developer Pakistan",
    "AI Engineer Pakistan",
    "LLM Developer",
    "Workflow Automation Developer",
    "MNS University Multan",
    "Multan Developer",
    "Pakistan Software Engineer",
    "Hire AI Developer",
    "ChatGPT Integration Developer",
  ],

  authors:   [{ name: "Muhammad Aqib", url: BASE_URL }],
  creator:   "Muhammad Aqib",
  publisher: "Muhammad Aqib",

  alternates: { canonical: BASE_URL },

  openGraph: {
    type:     "website",
    url:      BASE_URL,
    siteName: "Muhammad Aqib — Digital Universe",
    title:    "Muhammad Aqib — AI Automation Engineer & Full Stack Developer",
    description:
      "AI Automation Engineer & Full Stack Developer from Pakistan. Building AI Agents, SaaS Platforms, LLM integrations, and intelligent automation systems for global clients. Available for freelance projects worldwide.",
    images: [
      {
        url:    "/avatar.jpg",
        width:  1200,
        height: 630,
        alt:    "Muhammad Aqib — AI Engineer & Full Stack Developer",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card:        "summary_large_image",
    site:        "@MuhammadAqibDev",
    creator:     "@MuhammadAqibDev",
    title:       "Muhammad Aqib — AI Automation Engineer & Full Stack Developer",
    description: "AI Engineer from Pakistan building AI Agents, SaaS Platforms & intelligent automation systems. Available for global projects.",
    images:      ["/avatar.jpg"],
  },

  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:              true,
      follow:             true,
      "max-video-preview":  -1,
      "max-image-preview": "large",
      "max-snippet":        -1,
    },
  },

  verification: {
    google: "QBWH88hrLhSx9o6yFqBZfU6Nv9En_pfg3FrJol8QssE",
  },

  category: "technology",
};

/* ── JSON-LD Structured Data ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type":    "Person",
  name:        "Muhammad Aqib",
  alternateName: ["M Aqib", "Muhammad Aqib Developer"],
  url:         BASE_URL,
  image:       `${BASE_URL}/avatar.jpg`,
  email:       "aqibm8123@gmail.com",
  telephone:   "+923375013984",
  jobTitle:    "AI Automation Engineer & Full Stack Developer",
  description: "AI Automation Engineer & Full Stack Developer from Pakistan specializing in AI Agents, SaaS Platforms, LLM Integration, and Workflow Automation.",
  address: {
    "@type":          "PostalAddress",
    addressLocality:  "Multan",
    addressRegion:    "Punjab",
    addressCountry:   "PK",
  },
  sameAs: [
    "https://github.com/MuhammadAqib2310",
    "https://linkedin.com/in/muhammad-aqib-715397408",
    "https://wa.me/923375013984",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "LangChain",
    "OpenAI",
    "Claude AI",
    "Gemini AI",
    "Next.js",
    "React",
    "Python",
    "FastAPI",
    "SaaS Development",
    "Workflow Automation",
    "AI Agents",
    "Full Stack Development",
    "TypeScript",
    "PostgreSQL",
  ],
  hasOccupation: {
    "@type":          "Occupation",
    name:             "AI Automation Engineer",
    occupationLocation: {
      "@type": "Country",
      name:    "Pakistan",
    },
  },
  offers: {
    "@type":       "Offer",
    description:   "Freelance AI Engineering, Full Stack Development, AI Agent Building, SaaS Platform Development",
    availability:  "https://schema.org/InStock",
    areaServed:    "Worldwide",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NCZLSB3V" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
          }}
        />
        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Canonical */}
        <link rel="canonical" href={BASE_URL} />
        {/* Theme color */}
        <meta name="theme-color" content="#02020A" />
        <meta name="color-scheme" content="dark" />
        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        {/* Preconnect fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NCZLSB3V"
            height="0" width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
