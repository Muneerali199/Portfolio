import Image from "next/image";
import bg from "../../../../public/background/about-background.webp";
import RenderModel from "@/components/RenderModel";
import AboutDetails from "@/components/about";
import HeroTitle from "@/components/about/HeroTitle";
import Faq from "@/components/about/Faq";
import dynamic from "next/dynamic";
import { siteConfig, githubProfile, instagramProfile, socialLinks } from "@/app/profile";
import { faqJsonLd } from "@/app/faq";

const HatModel = dynamic(() => import("@/components/models/HatModel"), {
  ssr: false,
});

const aboutDescription =
  "About Muneer Ali (Muneerali199) — AI and full-stack developer from Delhi, India, open source contributor, and content creator with 17.5K+ followers on Instagram (@muneer.exec).";

export const metadata = {
  title: "About",
  description: aboutDescription,
  keywords: [
    "Muneer Ali",
    "Muneer Ali about",
    "Muneerali199",
    "muneer.exec",
    "Muneer Ali developer",
    "Muneer Ali content creator",
    "Muneer Ali Delhi",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: "/about",
    siteName: "Muneer Ali",
    title: "About Muneer Ali | AI & Full-Stack Developer & Content Creator",
    description: aboutDescription,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Muneer Ali — AI & Full-Stack Developer, Content Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Muneer Ali | AI & Full-Stack Developer & Content Creator",
    description: aboutDescription,
    images: [siteConfig.ogImage],
  },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${siteConfig.siteUrl}/about`,
  name: "About Muneer Ali",
  description: aboutDescription,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", url: siteConfig.siteUrl, name: "Muneer Ali Portfolio" },
  about: {
    "@type": "Person",
    name: "Muneer Ali",
    alternateName: ["Muneerali199", "muneer.exec"],
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${siteConfig.avatar}`,
    jobTitle: siteConfig.jobTitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    sameAs: [
      socialLinks.github,
      socialLinks.instagram,
      socialLinks.linkedin,
      socialLinks.twitter,
    ],
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.siteUrl}/about` },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Image
        src={bg}
        alt=""
        aria-hidden="true"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
        priority
        sizes="100vw"
      />

      <div className="w-full h-3/5 xs:h-3/4 sm:h-screen absolute top-1/2 -translate-y-1/2 left-0 z-10 pointer-events-none">
        <RenderModel>
          <HatModel />
        </RenderModel>
      </div>

      <section className="relative w-full h-screen flex flex-col items-center justify-center">
        <HeroTitle />
      </section>

      <div className="w-full">
        <AboutDetails />
        <Faq />
        <div className="flex flex-col items-center gap-3 pb-8 text-center">
          <p className="text-sm sm:text-base text-muted font-light">
            Want to work with Muneer Ali?{" "}
            <a href="/contact" className="text-accent hover:underline">
              Get in touch
            </a>{" "}
            · {githubProfile.publicRepos} public repos on{" "}
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              GitHub
            </a>{" "}
            · {instagramProfile.followersFull} followers on{" "}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
