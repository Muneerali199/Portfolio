import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import FireFliesBackground from "@/components/FireFliesBackground";
import Sound from "@/components/Sound";
import { siteConfig, socialLinks, githubProfile, instagramProfile } from "./profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    template: "Muneer Ali | %s",
    default: "Muneer Ali | AI & Full-Stack Developer & Content Creator",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: "Muneer Ali", url: socialLinks.github }],
  creator: "Muneer Ali",
  publisher: "Muneer Ali",
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      "en": "/",
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Muneer Ali",
    title: "Muneer Ali | AI & Full-Stack Developer & Content Creator",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Muneer Ali — AI & Full-Stack Developer, Content Creator",
      },
    ],
    firstName: "Muneer",
    lastName: "Ali",
    username: "Muneerali199",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muneer Ali | AI & Full-Stack Developer & Content Creator",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@Muneerali100",
  },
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
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.siteUrl}/#person`,
  name: siteConfig.name,
  alternateName: ["Muneerali199", "muneer.exec", "Muneer Ali (Muneerali199)"],
  url: siteConfig.siteUrl,
  mainEntityOfPage: siteConfig.siteUrl,
  image: {
    "@type": "ImageObject",
    url: `${siteConfig.siteUrl}${siteConfig.avatar}`,
    width: 512,
    height: 512,
  },
  jobTitle: siteConfig.jobTitle,
  description: siteConfig.description,
  nationality: { "@type": "Country", name: "India" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  homeLocation: {
    "@type": "Place",
    name: "Delhi, India",
  },
  sameAs: [
    socialLinks.github,
    socialLinks.instagram,
    socialLinks.linkedin,
    socialLinks.twitter,
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Development",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "TensorFlow",
    "PyTorch",
    "Open Source",
    "Cyber Security",
    "Content Creation",
  ],
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "AI & Full-Stack Developer",
      occupationLocation: { "@type": "City", name: "Delhi" },
    },
    {
      "@type": "Occupation",
      name: "Content Creator",
    },
  ],
  affiliation: [
    { "@type": "Organization", name: "Google DeepMind" },
    { "@type": "Organization", name: "NVIDIA" },
    { "@type": "Organization", name: "AOSSIE" },
  ],
  interactionStatistic: [
    {
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/FollowAction",
      userInteractionCount: githubProfile.followers,
      name: "GitHub followers",
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.siteUrl}/#website`,
  name: "Muneer Ali Portfolio",
  alternateName: ["muneerali.com", "Muneer Ali"],
  url: siteConfig.siteUrl,
  inLanguage: "en",
  publisher: { "@id": `${siteConfig.siteUrl}/#person` },
  author: { "@id": `${siteConfig.siteUrl}/#person` },
  description: siteConfig.description,
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteConfig.siteUrl}/`,
  name: "Muneer Ali — AI & Full-Stack Developer & Content Creator",
  mainEntity: { "@id": `${siteConfig.siteUrl}/#person` },
  about: { "@id": `${siteConfig.siteUrl}/#person` },
  mentions: {
    "@type": "Person",
    name: siteConfig.name,
    alternateName: instagramProfile.handle,
    jobTitle: instagramProfile.role,
    sameAs: [socialLinks.instagram],
    description: `Content creator with ${instagramProfile.followersFull} real followers on Instagram (@${instagramProfile.handle}).`,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
        />
      </head>
      <body
        className={clsx(
          inter.variable,
          "bg-background text-foreground font-inter"
        )}
      >
        {children}
        <FireFliesBackground />
        <Sound />
        <div id="my-modal" />
      </body>
    </html>
  );
}
