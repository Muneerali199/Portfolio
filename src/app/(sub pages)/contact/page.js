import Image from "next/image";
import bg from "../../../../public/background/contact-background.webp";
import Form from "@/components/contact/Form";
import { siteConfig, socialLinks } from "@/app/profile";

const contactDescription =
  "Contact Muneer Ali (Muneerali199) for collaborations in AI, full-stack development, open source and content creation. Also on Instagram @muneer.exec.";

export const metadata = {
  title: "Contact",
  description: contactDescription,
  keywords: [
    "contact Muneer Ali",
    "hire Muneer Ali",
    "Muneer Ali collaboration",
    "Muneerali199",
    "muneer.exec",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
    siteName: "Muneer Ali",
    title: "Contact | Muneer Ali",
    description: contactDescription,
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
    title: "Contact | Muneer Ali",
    description: contactDescription,
    images: [siteConfig.ogImage],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${siteConfig.siteUrl}/contact`,
  name: "Contact Muneer Ali",
  description: contactDescription,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", url: siteConfig.siteUrl, name: "Muneer Ali Portfolio" },
  mainEntity: {
    "@type": "Person",
    name: "Muneer Ali",
    alternateName: ["Muneerali199", "muneer.exec"],
    url: siteConfig.siteUrl,
    jobTitle: siteConfig.jobTitle,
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
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.siteUrl}/contact` },
    ],
  },
};

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <Image
        src={bg}
        alt=""
        aria-hidden="true"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
        priority
        sizes="100vw"
      />

      <article className="relative w-full flex flex-col items-center justify-center py-8 sm:py-0 space-y-8">
        <div className="flex flex-col items-center justify-center space-y-6 w-full sm:w-3/4">
          <h1 className="text-accent font-semibold text-center text-3xl sm:text-4xl capitalize">
            Contact Muneer Ali
          </h1>
          <p className="text-center font-light text-sm xs:text-base">
            Summon the wizard — step into the circle of enchantment and weave
            your words into the fabric of the cosmos. Whether you seek to
            conjure collaborations with Muneer Ali, unlock mysteries, or simply
            share tales of adventure, your messages are treasured scrolls
            within this realm. Use the form below to send your missives through
            the ethereal network, and await the whisper of magic in response.
          </p>
        </div>
        <Form />
      </article>
    </>
  );
}
