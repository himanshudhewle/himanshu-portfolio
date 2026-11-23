import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="space-panel relative z-10 border-t border-[#8B5CF6]/20 px-5 py-20 sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-col items-center gap-3 border-b border-white/10 pb-8 text-center">
          <div>
            <p className="section-kicker mb-3">01 / Portfolio</p>
            <h2 className="section-title text-4xl md:text-5xl">My Projects</h2>
          </div>
          <p className="text-sm text-zinc-400">
            Selected work across web development and applied AI
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="group h-full"
            >
              <a
                href={project.liveUrl || project.githubUrl || undefined}
                target={
                  project.liveUrl || project.githubUrl ? "_blank" : undefined
                }
                rel={
                  project.liveUrl || project.githubUrl
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={
                  project.liveUrl
                    ? `Visit ${project.shortTitle} live site`
                    : project.githubUrl
                      ? `View ${project.shortTitle} on GitHub`
                      : `Project details for ${project.shortTitle}`
                }
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#8B5CF6]/25 bg-[#090719]/90 shadow-[0_12px_36px_rgba(0,0,0,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60 hover:shadow-[0_16px_40px_rgba(91,33,182,0.18)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#8B5CF6]/20 bg-[#0A071A]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${project.shortTitle} screenshot unavailable`}
                      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1B1240] via-[#0A071A] to-[#0B1830] px-6 text-center"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78BFA]">
                          Project preview
                        </p>
                        <p className="mt-2 text-lg font-bold text-white">
                          {project.shortTitle}
                        </p>
                        <p className="mt-1 text-xs text-zinc-400">
                          Screenshot coming soon
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080617]/65 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
                        Project {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.025em] text-white transition-colors group-hover:text-[#C4B5FD]">
                        {project.shortTitle}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="mt-1 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#38BDF8]"
                      size={19}
                    />
                  </div>
                  <p className="mt-4 flex-1 text-[13px] leading-5 text-zinc-300 md:text-sm md:leading-6">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {project.technologies.slice(0, 6).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[9px] font-medium tracking-wide text-[#DDD6FE]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
