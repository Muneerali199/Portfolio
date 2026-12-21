"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ExternalLink, Star } from "lucide-react";
import { featuredProjects } from "@/app/featured-projects";

const ease = [0.22, 1, 0.36, 1];

const languageColors = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Dart: "#0175C2",
};

const FeaturedProjects = () => {
  return (
    <section className="w-full space-y-8">
      <div className="text-center space-y-3">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease }}
          className="text-accent font-semibold text-3xl sm:text-5xl capitalize"
        >
          Projects by Muneer Ali
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05, ease }}
          className="font-light text-muted text-sm sm:text-base max-w-2xl mx-auto"
        >
          Selected work by Muneer Ali — AI platforms, security tools, games and
          full-stack products. More on{" "}
          <Link
            href="https://github.com/Muneerali199"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            GitHub
          </Link>
          .
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: (index % 2) * 0.04, ease }}
            viewport={{ once: true, amount: 0.1 }}
            className="group flex flex-col rounded-xl overflow-hidden bg-background/40 border border-accent/30 border-solid shadow-glass-inset hover:shadow-glass-sm transition-shadow"
          >
            <Link
              href={project.live || project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden aspect-[2/1] bg-background"
              aria-label={`Open ${project.name}`}
            >
              <img
                src={project.image}
                alt={`${project.name} — ${project.tagline}`}
                width={900}
                height={450}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-col flex-1 p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                    {project.name}
                  </h2>
                  <p className="text-sm text-accent">{project.tagline}</p>
                </div>
                {project.stars > 0 && (
                  <span className="flex items-center gap-1 text-xs sm:text-sm text-muted border border-accent/30 rounded-full px-2.5 py-1 shrink-0">
                    <Star className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                    {project.stars}
                  </span>
                )}
              </div>

              <p className="font-light text-xs sm:text-sm md:text-base text-foreground/80 leading-relaxed">
                {project.description}
              </p>

              {project.highlight && (
                <p className="text-xs text-muted">{project.highlight}</p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-md bg-accent/10 text-foreground/90 border border-accent/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-accent/15">
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{
                      backgroundColor:
                        languageColors[project.language] || "rgb(254,254,91)",
                    }}
                  />
                  {project.language}
                </span>

                <div className="flex items-center gap-2">
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-md bg-accent text-background font-medium hover:opacity-90 transition-opacity"
                      aria-label={`Live demo of ${project.name}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
                      Live demo
                    </Link>
                  )}
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-md border border-accent/30 text-foreground hover:text-accent hover:border-accent/60 transition-colors"
                    aria-label={`${project.name} source code on GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Code
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <Link
          href="https://github.com/Muneerali199?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-md border border-accent/40 text-foreground hover:text-accent hover:border-accent/70 transition-colors text-sm sm:text-base"
        >
          View all repositories on GitHub →
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProjects;
