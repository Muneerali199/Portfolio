import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const StatCard = ({ label, value, subtext }) => (
  <div className="flex flex-col items-center justify-center p-4 bg-accent/5 rounded-lg">
    <div className="text-3xl md:text-4xl font-bold text-accent">{value}</div>
    <div className="text-sm md:text-base text-foreground mt-1">{label}</div>
    {subtext && <div className="text-xs text-muted mt-1">{subtext}</div>}
  </div>
);

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h2 className="  text-xl md:text-2xl text-left w-full capitalize">
          Weaver of Digital Dreams
          </h2>
          <p className="font-light  text-xs sm:text-sm md:text-base   ">
My journey at the intersection of web development, AI, and ML is powered by a fusion of innovative tools and technologies. With JavaScript and Python as my primary scripting languages, I wield frameworks like React.js, Next.js, TensorFlow, and PyTorch to craft intelligent web applications that seamlessly integrate human-centered design with machine learning-driven insights. The ancient arts of the Jamstack converge with the cutting-edge sciences of natural language processing and computer vision, enabling me to create fast, secure, and dynamic experiences that redefine the boundaries of human-machine collaboration. Join me as I continue to explore new frontiers in AI-driven web development and shape the future of the web.
          </p>
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            10+ <sub className="font-semibold text-base">clients</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            2+{" "}
            <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full sm:col-span-6 md:col-span-4"}
        >
          <StatCard label="Repositories" value="168" />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-8"}>
          <StatCard label="Followers" value="49" subtext="on GitHub" />
        </ItemLayout>

        <ItemLayout className={"col-span-full !p-0"}>
          <img
            className="w-full h-auto"
            src="https://skillicons.dev/icons?i=react,nextjs,typescript,javascript,python,tensorflow,pytorch,tailwind,firebase,mongodb,aws,docker,git,github,html,css,nodejs,vercel,figma,linux"
            alt="Tech Stack"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-4"}>
          <StatCard label="Following" value="39" />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-4"}>
          <StatCard label="Projects" value="40+" />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-4"}>
          <Link
            href="https://github.com/Muneerali199?tab=repositories"
            target="_blank"
            className="flex flex-col items-center justify-center p-4 bg-accent/5 rounded-lg hover:bg-accent/10 transition-colors"
          >
            <div className="text-3xl md:text-4xl font-bold text-accent">55+</div>
            <div className="text-sm md:text-base text-foreground mt-1">Public Repos</div>
          </Link>
        </ItemLayout>
      </div>
    </section>
  );
};

export default AboutDetails;