import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Coffee, Code2, Server, Share2, 
  BrainCircuit, TrendingUp, Network, BarChart3 
} from 'lucide-react';
import { personalInfo } from '../data/socialLinks';
import { slideUp, staggerContainer } from '../animations/variants';

const interestIcons = [
  Coffee, Code2, Server, Share2, 
  BrainCircuit, TrendingUp, Network, BarChart3
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-28 bg-[#08090D] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[160px] pointer-events-none" />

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
            CONTINUOUS GROWTH
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-4">
            Learning Never Stops.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Disciplines and domains I actively study, build with, and explore daily.
          </p>
        </motion.div>

        {/* Interactive Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {personalInfo.learningInterests.map((interest, index) => {
            const Icon = interestIcons[index % interestIcons.length];
            return (
              <motion.div
                key={index}
                variants={slideUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-2xl bg-[#141620]/80 border border-white/10 p-6 backdrop-blur-xl hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#8B5CF6]/20 via-[#3B82F6]/15 to-[#22D3EE]/20 border border-white/10 flex items-center justify-center text-[#22D3EE] group-hover:scale-110 group-hover:text-white transition-all duration-300 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#22D3EE] transition-colors">
                    {interest.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {interest.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/[0.06] text-[10px] font-mono tracking-wider text-zinc-500 uppercase flex items-center justify-between">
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
