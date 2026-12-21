import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";
import {
  githubProfile,
  instagramProfile,
  socialLinks,
} from "@/app/profile";

const StatCard = ({ label, value, subtext }) => (
  <div className="flex flex-col items-center justify-center w-full">
    <div className="text-3xl md:text-4xl font-bold text-accent">{value}</div>
    <div className="text-sm md:text-base text-foreground mt-1 text-center">{label}</div>
    {subtext && <div className="text-xs text-muted mt-1 text-center">{subtext}</div>}
  </div>
);

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6 md:gap-8 w-full">
        {/* Bio */}
        <ItemLayout
          className={"col-span-full lg:col-span-8 row-span-2 flex-col items-start !space-y-4"}
        >
          <h2 className="text-xl md:text-2xl text-left w-full capitalize">
            Weaver of Digital Dreams
          </h2>
          <p className="font-light text-xs sm:text-sm md:text-base">
            I am <strong className="font-medium text-foreground">Muneer Ali</strong>, an AI and
            full-stack developer from Delhi, India. I work with TypeScript, React,
            Next.js, Python, TensorFlow and PyTorch to build fast, AI-first web
            apps that join human-centered design with machine learning. I also
            contribute to open source at Google DeepMind, NVIDIA and AOSSIE.
          </p>
          <p className="font-light text-xs sm:text-sm md:text-base">
            Outside the code editor, I am a content creator. I share my journey
            in AI, development and tech with{" "}
            <strong className="font-medium text-foreground">
              {instagramProfile.followersFull} followers
            </strong>{" "}
            on Instagram (
            <Link
              href={instagramProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              @{instagramProfile.handle}
            </Link>
            ).
          </p>
        </ItemLayout>

        {/* Instagram */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 !p-0"}
          delay={0.05}
        >
          <Link
            href={instagramProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Muneer Ali on Instagram (@muneer.exec)"
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center rounded-xl hover:bg-accent/5 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest text-muted">
              {instagramProfile.role}
            </span>
            <span className="text-3xl md:text-4xl font-bold text-accent mt-2">
              {instagramProfile.followers}
            </span>
            <span className="text-sm md:text-base text-foreground mt-1">
              real followers on Instagram
            </span>
            <span className="text-xs text-muted mt-2">
              @{instagramProfile.handle}
            </span>
          </Link>
        </ItemLayout>

        {/* GitHub followers */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 md:col-span-4 !p-0"}
          delay={0.1}
        >
          <Link
            href={`${githubProfile.url}?tab=followers`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center justify-center p-6 rounded-xl hover:bg-accent/5 transition-colors"
          >
            <StatCard
              label="Followers on GitHub"
              value={githubProfile.followers}
              subtext={`@${githubProfile.username}`}
            />
          </Link>
        </ItemLayout>

        {/* GitHub repositories */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 md:col-span-4 !p-0"}
          delay={0.15}
        >
          <Link
            href={`${githubProfile.url}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center justify-center p-6 rounded-xl hover:bg-accent/5 transition-colors"
          >
            <StatCard
              label="Public Repositories"
              value={githubProfile.publicRepos}
              subtext={`${githubProfile.originalRepos} original · ${githubProfile.forkedRepos} forks`}
            />
          </Link>
        </ItemLayout>

        {/* GitHub following */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 md:col-span-4 !p-0"}
          delay={0.2}
        >
          <Link
            href={`${githubProfile.url}?tab=following`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center justify-center p-6 rounded-xl hover:bg-accent/5 transition-colors"
          >
            <StatCard
              label="Following on GitHub"
              value={githubProfile.following}
              subtext={`Contributing since ${githubProfile.joinedYear}`}
            />
          </Link>
        </ItemLayout>

        {/* GitHub stars */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 md:col-span-4 !p-0"}
          delay={0.05}
        >
          <Link
            href={`${githubProfile.url}?tab=stars`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center justify-center p-6 rounded-xl hover:bg-accent/5 transition-colors"
          >
            <StatCard
              label="Stars Earned"
              value={githubProfile.stars}
              subtext="across public repositories"
            />
          </Link>
        </ItemLayout>

        {/* Experience card */}
        <ItemLayout
          className={"col-span-full xs:col-span-6 md:col-span-4 !p-0"}
          delay={0.1}
        >
          <div className="w-full h-full flex items-center justify-center p-6">
            <StatCard
              label="Years of Building"
              value="2+"
              subtext="AI products, web apps and open source"
            />
          </div>
        </ItemLayout>

        {/* GitHub CTA */}
        <ItemLayout className={"col-span-full lg:col-span-8"} delay={0.15}>
          <Link
            href={githubProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex flex-col xs:flex-row items-center xs:items-start sm:items-center text-center xs:text-left gap-4 hover:opacity-90 transition-opacity"
          >
            {/* GitHub avatar */}
            <img
              src="/muneer-ali.jpg"
              alt="Muneer Ali GitHub avatar"
              width={72}
              height={72}
              loading="lazy"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-accent/40 object-cover"
            />
            <span className="flex flex-col">
              <span className="text-lg sm:text-xl font-semibold text-foreground">
                Muneer Ali{" "}
                <span className="text-muted text-sm font-normal">
                  @{githubProfile.username}
                </span>
              </span>
              <span className="text-xs sm:text-sm text-muted mt-1">
                {githubProfile.bio}
              </span>
              <span className="text-xs sm:text-sm text-accent mt-2">
                View GitHub profile →
              </span>
            </span>
          </Link>
        </ItemLayout>

        {/* Tech stack */}
        <ItemLayout className={"col-span-full !p-0"} delay={0.05}>
          <img
            className="w-full h-auto"
            src="https://skillicons.dev/icons?i=react,nextjs,typescript,javascript,python,tensorflow,pytorch,tailwind,nodejs,firebase,mongodb,docker,git,github,linux,rust,go,dart,cs"
            alt="Muneer Ali tech stack: React, Next.js, TypeScript, JavaScript, Python, TensorFlow, PyTorch, Tailwind CSS, Node.js, Firebase, MongoDB, Docker, Git, GitHub, Linux, Rust, Go, Dart, C#"
            width="960"
            height="80"
            loading="lazy"
          />
        </ItemLayout>

        <p className="col-span-full text-center text-xs text-muted">
          GitHub stats are live from{" "}
          <Link
            href={githubProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            github.com/{githubProfile.username}
          </Link>{" "}
          ({githubProfile.statsUpdated}) · Instagram{" "}
          <Link
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            @{instagramProfile.handle}
          </Link>{" "}
          ({instagramProfile.followersFull} followers)
        </p>
      </div>
    </section>
  );
};

export default AboutDetails;
