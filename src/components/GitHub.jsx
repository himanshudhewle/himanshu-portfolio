
import { motion, useReducedMotion } from "framer-motion";
import {
  Github,
  ExternalLink,
  GitBranch,
  Code,
} from "lucide-react";

import { personalInfo } from "../data/socialLinks";
import profileProfessional from "../assets/projects/profile-professional.JPG";
import { slideUp } from "../animations/variants";

const username = "himanshudhewle";

const repositories = [
  {
    name: "influ-meet",
    desc: "Creator meetup and smart event management platform with automated QR ticketing and slot capacity verification.",
    stack: "MERN Stack • QR Code • Tailwind CSS",
    url: "https://github.com/himanshudhewle/influ-meet",
  },
  {
    name: "mood-music-recommender",
    desc: "Computer vision pipeline detecting facial emotions in real-time to curate personalized Spotify playlists.",
    stack: "Python • OpenCV • MediaPipe • Spotipy",
    url: "https://github.com/himanshudhewle/mood-music-recommender",
  },
  {
    name: "semantic-plagiarism-checker",
    desc: "High-dimensional vector embedding similarity engine leveraging Sentence Transformers and FAISS search.",
    stack: "Python • FAISS • Sentence Transformers",
    url: "https://github.com/himanshudhewle/semantic-plagiarism-checker",
  },
  {
    name: "aeromediq-system",
    desc: "Environmental telemetry analysis correlating localized AQI metrics with preventative health alerts.",
    stack: "Python • ML • Pandas • Telemetry",
    url: "https://github.com/himanshudhewle/aeromediq-system",
  },
];

const viewportSettings = {
  once: true,
  margin: "-80px",
};

export default function GitHub() {
  const shouldReduceMotion = useReducedMotion();

  const animationProps = shouldReduceMotion
    ? { initial: false }
    : {
      initial: "hidden",
      whileInView: "visible",
      viewport: viewportSettings,
      variants: slideUp,
    };

  const profileUrl = personalInfo.socialLinks.github;

  return (
    <section
      id="github"
      className="relative overflow-hidden bg-[#08090D] py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-[450px] w-[450px] rounded-full bg-[#8B5CF6]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          {...animationProps}
          viewport={viewportSettings}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
            <Github className="h-3.5 w-3.5" />
            OPEN SOURCE & VERSION CONTROL
          </div>

          <h2 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            Code. Build. Commit. Repeat.
          </h2>

          <p className="text-base text-zinc-400 sm:text-lg">
            Open-source repositories, architectural commits, and daily coding
            habits on GitHub.
          </p>
        </motion.div>

        {/* GitHub Card Showcase */}
        <motion.div
          {...animationProps}
          viewport={viewportSettings}
          className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-[#141620]/80 p-8 shadow-2xl backdrop-blur-xl sm:p-12"
        >
          {/* Profile header */}
          <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/20 bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] p-1">
                <img
                  src={profileProfessional}
                  alt={personalInfo.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>

              <div>
                <h3 className="flex flex-wrap items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                  <span>{personalInfo.name}</span>

                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-xs text-zinc-300">
                    @{username}
                  </span>
                </h3>

                <p className="mt-0.5 text-sm text-zinc-400">
                  Full Stack Developer & AI/DS Engineer
                </p>
              </div>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Himanshu's GitHub profile (opens in new tab)"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <Github className="h-4 w-4 text-[#22D3EE]" />

              <span>Visit GitHub Profile</span>

              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Featured Repositories */}
          <div className="mt-8 space-y-4">
            <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <GitBranch className="h-3.5 w-3.5 text-[#8B5CF6]" />
              FEATURED PUBLIC REPOSITORIES:
            </div>

            {repositories.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${repo.name} repository on GitHub (opens in new tab)`}
                className="group block rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-sm font-bold text-white transition-colors group-hover:text-[#22D3EE] sm:text-base">
                    <Code className="h-4 w-4 text-[#8B5CF6]" />
                    <span>{repo.name}</span>
                  </div>

                  <ExternalLink className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-white" />
                </div>

                <p className="mb-3 text-xs font-normal leading-relaxed text-zinc-400 sm:text-sm">
                  {repo.desc}
                </p>

                <div className="font-mono text-[11px] text-zinc-500">
                  {repo.stack}
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
