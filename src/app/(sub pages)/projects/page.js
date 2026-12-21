import Image from "next/image";
import bg from "../../../../public/background/projects-background.webp";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import RenderModel from "@/components/RenderModel";
import dynamic from "next/dynamic";
import { siteConfig, socialLinks } from "@/app/profile";
import { featuredProjects } from "@/app/featured-projects";

const Staff = dynamic(() => import("@/components/models/Staff"), {
  ssr: false,
});

const projectsDescription =
  "Selected projects by Muneer Ali (Muneerali199) — Draftdeckai AI document platform, PATIENT-ZERO AI game, RakshakAI security AI, Aetherius decentralized AI cloud, Devchainhub, Thunder website builder and more.";

export const metadata = {
  title: "Projects",
  description: projectsDescription,
  keywords: [
    "Muneer Ali projects",
    "Muneerali199",
    "Draftdeckai",
    "RakshakAI",
    "Aetherius",
    "Devchainhub",
    "Thunder website builder",
    "AI projects",
    "open source projects",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    url: "/projects",
    siteName: "Muneer Ali",
    title: "Projects | Muneer Ali",
    description: projectsDescription,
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
    title: "Projects | Muneer Ali",
    description: projectsDescription,
    images: [siteConfig.ogImage],
  },
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: `${siteConfig.siteUrl}/projects`,
  name: "Projects by Muneer Ali",
  description: projectsDescription,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", url: siteConfig.siteUrl, name: "Muneer Ali Portfolio" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.siteUrl}/projects` },
    ],
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Featured projects by Muneer Ali",
    itemListElement: featuredProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: `${project.tagline} — ${project.description}`,
        codeRepository: project.repo,
        url: project.live || project.repo,
        programmingLanguage: project.language,
        keywords: project.tags.join(", "),
        author: {
          "@type": "Person",
          name: "Muneer Ali",
          url: socialLinks.github,
        },
      },
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />

      <Image
        src={bg}
        alt=""
        aria-hidden="true"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
        priority
        sizes="100vw"
      />

      <div className="relative w-full max-w-6xl mx-auto py-4">
        <FeaturedProjects />
      </div>

      <div className="flex items-center justify-center fixed top-16 lg:top-20 -translate-x-1/2 lg:translate-x-0 -z-10 left-1/2 lg:-left-24 h-screen pointer-events-none">
        <RenderModel>
          <Staff />
        </RenderModel>
      </div>
    </>
  );
}
