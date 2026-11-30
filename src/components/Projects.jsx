
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { projectsData } from '../data/projects';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.03,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="space-panel relative z-10 border-t
        border-[#8B5CF6]/20 px-5 py-20
        sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">

        {/* Section Heading */}
        <div
          className="mb-12 flex flex-col items-center
            gap-4 border-b border-white/10
            pb-8 text-center"
        >
          <div>
            <p className="section-kicker mb-3">
              01 / Portfolio
            </p>

            <h2 className="section-title text-4xl md:text-5xl">
              My Projects
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-zinc-400 md:text-base">
            A selection of projects showcasing my experience
            in web development, software engineering, and
            applied artificial intelligence.
          </p>
        </div>

        {/* Projects Grid */}
        {projectsData.length > 0 && (
          <motion.div
            className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
            variants={gridVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{
              once: true,
              amount: 0.08,
            }}
          >
            {projectsData.map((project, index) => {
              const projectUrl =
                project.liveUrl || project.githubUrl;

              return (
                <motion.article
                  key={project.id}
                  variants={cardVariants}
                  className="group flex h-full min-w-0
                    transition-transform duration-300
                    hover:-translate-y-1.5
                    active:scale-[0.99]
                    motion-reduce:transform-none
                    motion-reduce:transition-none"
                >
                  <div
                    className="flex h-full w-full flex-col
                      overflow-hidden rounded-2xl
                      border border-[#8B5CF6]/25
                      bg-[#090719]/90
                      shadow-[0_12px_36px_rgba(0,0,0,0.24)]
                      transition-[border-color,box-shadow] duration-300
                      group-hover:border-[#8B5CF6]/60
                      group-hover:shadow-[0_16px_40px_rgba(91,33,182,0.18)]"
                  >

                    {/* Project Image */}
                    <div
                      className="relative aspect-[16/10]
                        overflow-hidden border-b
                        border-[#8B5CF6]/20 bg-[#0A071A]"
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.shortTitle} project preview`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover
                            transition-transform duration-700
                            motion-safe:group-hover:scale-105
                            motion-reduce:transform-none
                            motion-reduce:transition-none"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={`${project.shortTitle} preview unavailable`}
                          className="flex h-full w-full
                            items-center justify-center
                            bg-gradient-to-br from-[#1B1240]
                            via-[#0A071A] to-[#0B1830]
                            px-6 text-center"
                        >
                          <div>
                            <Code2
                              size={38}
                              className="mx-auto text-[#A78BFA]"
                            />

                            <p
                              className="mt-3 font-mono text-[10px]
                                font-semibold uppercase
                                tracking-[0.18em] text-[#A78BFA]"
                            >
                              Project Preview
                            </p>

                            <p className="mt-2 text-lg font-bold text-white">
                              {project.shortTitle}
                            </p>

                            <p className="mt-1 text-xs text-zinc-400">
                              Preview coming soon
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Image Overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute
                          inset-0 bg-gradient-to-t
                          from-[#080617]/65 via-transparent
                          to-transparent"
                      />

                      {/* Project Number */}
                      <span
                        className="absolute right-4 top-4
                          rounded-full border border-white/15
                          bg-[#080718]/75 px-3 py-1
                          font-mono text-[10px] font-semibold
                          tracking-wider text-[#DDD6FE]
                          backdrop-blur-md"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Project Content */}
                    <div className="flex flex-1 flex-col p-5 md:p-6">

                      {/* Title and Link */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p
                            className="font-mono text-[10px]
                              font-semibold uppercase
                              tracking-[0.16em] text-[#A78BFA]"
                          >
                            Featured Project
                          </p>

                          <h3
                            className="mt-2 text-xl font-bold
                              leading-snug tracking-[-0.025em]
                              text-white transition-colors
                              group-hover:text-[#C4B5FD]"
                          >
                            {project.shortTitle}
                          </h3>
                        </div>

                        {projectUrl && (
                          <a
                            href={projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.shortTitle}`}
                            className="grid h-9 w-9 shrink-0
                              place-items-center rounded-full
                              border border-[#8B5CF6]/30
                              bg-[#8B5CF6]/10 text-zinc-300
                              transition-colors duration-300
                              hover:border-[#38BDF8]/60
                              hover:bg-[#38BDF8]/10
                              hover:text-[#38BDF8]"
                          >
                            <ArrowUpRight size={19} />
                          </a>
                        )}
                      </div>

                      {/* Description */}
                      <p
                        className="mt-4 flex-1 text-[13px]
                          leading-6 text-zinc-300 md:text-sm"
                      >
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mt-6 border-t border-white/10 pt-4">
                        <p
                          className="mb-3 font-mono text-[10px]
                            font-semibold uppercase
                            tracking-[0.14em] text-zinc-500"
                        >
                          Technologies
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies
                            .slice(0, 6)
                            .map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border
                                  border-[#8B5CF6]/25
                                  bg-[#8B5CF6]/10 px-2.5 py-1
                                  font-mono text-[9px] font-medium
                                  tracking-wide text-[#DDD6FE]
                                  transition-colors
                                  hover:border-[#38BDF8]/40
                                  hover:bg-[#38BDF8]/10"
                              >
                                {technology}
                              </span>
                            ))}
                        </div>
                      </div>

                      {/* Project Action */}
                      {projectUrl && (
                        <a
                          href={projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center
                            gap-2 text-xs font-semibold
                            text-[#A78BFA] transition-colors
                            hover:text-[#38BDF8]"
                        >
                          {project.liveUrl
                            ? 'View Live Project'
                            : 'View Source Code'}

                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}

        {/* Empty State */}
        {projectsData.length === 0 && (
          <div className="py-16 text-center">
            <Code2
              size={38}
              className="mx-auto text-[#A78BFA]"
            />

            <p className="mt-4 text-lg font-semibold text-white">
              No projects available
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              Projects will be added soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
