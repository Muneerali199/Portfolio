import Image from "next/image";
import bg from "../../public/background/home-background.webp";
import RenderModel from "@/components/RenderModel";
import Navigation from "@/components/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Instagram as InstagramIcon, Github as GithubIcon, Youtube } from "lucide-react";
import { siteConfig, socialLinks, githubProfile, instagramProfile } from "./profile";

const Wizard = dynamic(() => import("@/components/models/Wizard"), {
  ssr: false,
});

export const metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
    },
  },
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative">
      <Image
        priority
        sizes="100vw"
        src={bg}
        alt=""
        aria-hidden="true"
        fill
        className="-z-50 w-full h-full object-cover object-center opacity-50"
      />

      <div className="w-full h-screen relative">
        <Navigation />
        <RenderModel>
          <Wizard />
        </RenderModel>

        <div className="absolute bottom-4 left-0 right-0 z-20 flex flex-col items-center text-center px-4 pointer-events-none">
          <h1 className="text-base sm:text-lg font-semibold text-foreground">
            Muneer Ali
          </h1>
          <p className="text-xs sm:text-sm text-muted font-light">
            AI &amp; Full-Stack Developer · Content Creator · Delhi, India
          </p>
          <div className="flex items-center gap-3 mt-2 pointer-events-auto">
            <Link
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-accent/90 hover:text-accent transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram ({instagramProfile.followers})
            </Link>
            <Link
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-accent/90 hover:text-accent transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub ({githubProfile.publicRepos} repos)
            </Link>
            <Link
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-accent/90 hover:text-accent transition-colors"
            >
              <Youtube className="w-4 h-4" />
              YouTube
            </Link>
            <Link href="/projects" className="text-xs text-accent/90 hover:text-accent transition-colors">
              Projects →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
