import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Download,
  CheckCircle2,
  Sparkles,
  Code2,
  Brain,
  Globe,
} from "lucide-react";
import profileProfessional from "../assets/projects/profile-professional.JPG";
import { slideUp } from "../animations/variants";

const highlights = [
  { icon: Code2, label: "Java Full Stack", color: "#8B5CF6" },
  { icon: Brain, label: "AI & Machine Learning", color: "#22D3EE" },
  { icon: Globe, label: "Modern Web Technologies", color: "#D946EF" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-[#08090D] overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8B5CF6]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#22D3EE]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideUp}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono tracking-widest uppercase text-[#8B5CF6] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            ABOUT ME
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-4">
            Beyond The Code.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Passionate about technology. Focused on building meaningful
            solutions.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Portrait card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideUp}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[400px] group">
              {/* Ambient back-glow */}
              <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.35)_0%,rgba(34,211,238,0.2)_50%,transparent_75%)] blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-500 -z-10 rounded-full" />

              <div className="relative rounded-3xl p-[2px] bg-gradient-to-b from-purple-500/40 via-white/10 to-cyan-500/20 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(139,92,246,0.2)]">
                <div className="relative rounded-[22px] overflow-hidden aspect-[4/5] bg-gradient-to-b from-[#1c142e] via-[#110e1c] to-[#0b0914]">
                  <img
                    src={profileProfessional}
                    alt="Himanshu Dhewle – Professional Portrait"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    style={{ filter: "brightness(1.08) contrast(1.07)" }}
                    loading="lazy"
                  />

                  {/* Edge rim highlights */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/8 via-transparent to-cyan-500/12 pointer-events-none mix-blend-screen" />

                  {/* ID badge */}
                  <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl bg-[#08090D]/88 border border-white/12 backdrop-blur-xl shadow-xl">
                    <div className="text-sm font-bold text-white flex items-center gap-2 mb-0.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                      Himanshu Dhewle
                    </div>
                    <div className="text-xs text-zinc-400 font-mono">
                      B.Tech AI & DS · Priyadarshini COE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Bio content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideUp}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Bio */}
            <div className="space-y-5 text-base sm:text-lg text-zinc-300 leading-relaxed mb-8">
              <p>
                I am{" "}
                <span className="text-white font-semibold">
                  Himanshu Dhewle
                </span>
                , a B.Tech graduate (2026) in{" "}
                <span className="text-[#22D3EE] font-semibold">
                  Artificial Intelligence and Data Science
                </span>{" "}
                from{" "}
                <span className="text-white font-semibold">
                  Priyadarshini College of Engineering, Nagpur
                </span>
                .
              </p>
              <p>
                My core focus is{" "}
                <span className="text-[#8B5CF6] font-semibold">
                  Java Full Stack Development
                </span>{" "}
                and software engineering — building practical, scalable
                applications from backend architecture to modern frontend
                interfaces.
              </p>
              <p>
                I enjoy turning ideas into working digital products, exploring
                new technologies, and continuously improving my problem-solving
                skills through hands-on development.
              </p>
              <p className="text-zinc-400">
                I believe in learning by building — every project is an
                opportunity to grow technically and creatively.
              </p>
            </div>

            {/* Focus area pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {highlights.map(({ icon: Icon, label, color }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color }} />
                  <span className="text-xs sm:text-sm text-zinc-300 font-semibold">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="p-6 rounded-2xl bg-[#141620]/90 border border-white/[0.08] backdrop-blur-xl mb-8 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-tr from-[#8B5CF6]/20 to-[#22D3EE]/20 border border-[#8B5CF6]/30 text-[#22D3EE] flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    Bachelor of Technology (B.Tech)
                  </h4>
                  <div className="text-sm text-[#8B5CF6] font-semibold mt-0.5">
                    Artificial Intelligence &amp; Data Science
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Priyadarshini College of Engineering, Nagpur &bull; Class of
                    2026
                  </p>
                </div>
              </div>
            </div>

            {/* Core competencies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-9">
              {[
                "Clean Object-Oriented Architecture",
                "Full Stack Web Application Design",
                "Machine Learning & Predictive Modeling",
                "Relational & NoSQL Database Systems",
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Resume CTA */}
            <div className="flex items-center gap-4">
              <a
                href="/Himanshu_Dhewle_Resume.pdf"
                download="Himanshu_Dhewle_Resume.pdf"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] shadow-[0_10px_30px_rgba(139,92,246,0.35)] hover:shadow-[0_15px_40px_rgba(34,211,238,0.5)] transition-all duration-300 hover:scale-[1.03]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
