
import { motion, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  Coffee,
  Code2,
  Server,
  Share2,
  BrainCircuit,
  TrendingUp,
  Network,
  BarChart3,
} from "lucide-react";

import { personalInfo } from "../data/socialLinks";
import { slideUp, staggerContainer } from "../animations/variants";

const interestIcons = [
  Coffee,
  Code2,
  Server,
  Share2,
  BrainCircuit,
  TrendingUp,
  Network,
  BarChart3,
];

const viewportSettings = {
  once: true,
  margin: "-80px",
};

export default function Journey() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#08090D] py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[500px] w-[500px] rounded-full bg-[#22D3EE]/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={viewportSettings}
          variants={shouldReduceMotion ? undefined : slideUp}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-[#8B5CF6]">
            <Sparkles className="h-3.5 w-3.5" />
            CONTINUOUS GROWTH
          </div>

          <h2 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            Learning Never Stops.
          </h2>

          <p className="text-base text-zinc-400 sm:text-lg">
            Disciplines and domains I actively study, build with, and explore
            daily.
          </p>
        </motion.div>

        {/* Interactive Grid */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={viewportSettings}
          variants={shouldReduceMotion ? undefined : staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {personalInfo.learningInterests.map((interest, index) => {
            const Icon = interestIcons[index % interestIcons.length];

            return (
              <motion.div
                key={interest.title}
                variants={shouldReduceMotion ? undefined : slideUp}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141620]/80 p-6 shadow-lg backdrop-blur-xl transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#8B5CF6]/50"
              >
                <div>
                  {/* Interest Icon */}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-tr from-[#8B5CF6]/20 via-[#3B82F6]/15 to-[#22D3EE]/20 text-[#22D3EE] transition-[transform,color] duration-300 group-hover:scale-110 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Interest Title */}
                  <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-[#22D3EE]">
                    {interest.title}
                  </h3>

                  {/* Interest Description */}
                  <p className="text-xs font-normal leading-relaxed text-zinc-400">
                    {interest.desc}
                  </p>
                </div>

                {/* Focus Status */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  <span>FOCUS DOMAIN</span>
                  <span className="text-[#8B5CF6]">ACTIVE</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
