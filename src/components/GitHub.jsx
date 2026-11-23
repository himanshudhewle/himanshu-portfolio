import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, GitBranch, GitCommit, Code, Terminal } from 'lucide-react';
import { personalInfo } from '../data/socialLinks';
import profileProfessional from '../assets/projects/profile-professional.JPG';
import { slideUp } from '../animations/variants';

export default function GitHub() {
  const username = "himanshudhewle";
  const profileUrl = personalInfo.socialLinks.github;

  return (
    <section id="github" className="relative py-28 bg-[#08090D] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-[#8B5CF6]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideUp}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono tracking-widest uppercase text-[#22D3EE] mb-4">
            <Github className="w-3.5 h-3.5" />
            OPEN SOURCE & VERSION CONTROL
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-4">
            Code. Build. Commit. Repeat.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Open-source repositories, architectural commits, and daily coding habits on GitHub.
          </p>
        </motion.div>

        {/* GitHub Card Showcase */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={slideUp}
          className="rounded-3xl bg-[#141620]/80 border border-white/10 p-8 sm:p-12 backdrop-blur-xl shadow-2xl max-w-4xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20 p-1 bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] flex-shrink-0">
                <img
                  src={profileProfessional}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <span>{personalInfo.name}</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 font-mono text-zinc-300">
                    @{username}
                  </span>
                </h3>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Full Stack Developer & AI/DS Engineer
                </p>
              </div>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-white/30 transition-all duration-200"
            >
              <Github className="w-4 h-4 text-[#22D3EE]" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Featured Repositories List */}
          <div className="mt-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-2">
              <GitBranch className="w-3.5 h-3.5 text-[#8B5CF6]" />
              FEATURED PUBLIC REPOSITORIES:
            </div>

            {[
              {
                name: "influ-meet",
                desc: "Creator meetup and smart event management platform with automated QR ticketing and slot capacity verification.",
                stack: "MERN Stack • QR Code • Tailwind CSS",
                url: "https://github.com/himanshudhewle/influ-meet"
              },
              {
                name: "mood-music-recommender",
                desc: "Computer vision pipeline detecting facial emotions in real-time to curate personalized Spotify playlists.",
                stack: "Python • OpenCV • MediaPipe • Spotipy",
                url: "https://github.com/himanshudhewle/mood-music-recommender"
              },
              {
                name: "semantic-plagiarism-checker",
                desc: "High-dimensional vector embedding similarity engine leveraging Sentence Transformers and FAISS search.",
                stack: "Python • FAISS • Sentence Transformers",
                url: "https://github.com/himanshudhewle/semantic-plagiarism-checker"
              },
              {
                name: "aeromediq-system",
                desc: "Environmental telemetry analysis correlating localized AQI metrics with preventative health alerts.",
                stack: "Python • ML • Pandas • Telemetry",
                url: "https://github.com/himanshudhewle/aeromediq-system"
              }
            ].map((repo, idx) => (
              <a
                key={idx}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="block p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="font-mono text-sm sm:text-base font-bold text-white group-hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                    <Code className="w-4 h-4 text-[#8B5CF6]" />
                    <span>{repo.name}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 mb-3 font-normal leading-relaxed">
                  {repo.desc}
                </p>
                <div className="text-[11px] font-mono text-zinc-500">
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
