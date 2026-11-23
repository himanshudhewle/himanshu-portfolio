import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles, Layout, Server, Database, Terminal,
  BrainCircuit, Wrench, Code2, Palette, Braces,
  Atom, Boxes, Wind, Coffee, Cpu, Network, Share2,
  Leaf, Binary, TrendingUp, BarChart3, GitBranch,
  Github, Code, Send
} from 'lucide-react';
import { skillsData } from '../data/skills';
import { slideUp } from '../animations/variants';

const iconMap = {
  Layout, Server, Database, Terminal, BrainCircuit, Wrench,
  Code2, Palette, Braces, Atom, Boxes, Wind, Coffee, Cpu,
  Network, Share2, Leaf, Binary, TrendingUp, BarChart3,
  GitBranch, Github, Code, Send, Sparkles,
};

// Accent colors per skill name for visual richness
const skillAccents = {
  'HTML5': '#E44D26', 'CSS3': '#1572B6', 'JavaScript': '#F7DF1E',
  'React.js': '#61DAFB', 'Bootstrap': '#7952B3', 'Tailwind CSS': '#06B6D4',
  'Java': '#ED8B00', 'Node.js': '#339933', 'Express.js': '#888888',
  'REST APIs': '#00D4FF', 'MongoDB': '#47A248', 'MySQL': '#4479A1',
  'Python': '#3776AB', 'Git': '#F05032', 'GitHub': '#FFFFFF',
  'VS Code': '#007ACC', 'Postman': '#FF6C37',
  'Artificial Intelligence': '#D946EF', 'Machine Learning': '#8B5CF6',
  'Deep Learning': '#3B82F6', 'Data Analytics': '#22D3EE',
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all'
    ? skillsData
    : skillsData.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="space-panel relative overflow-hidden border-t border-[#8B5CF6]/20 px-5 py-20 sm:px-8 md:px-12 md:py-28">
      {/* Background */}
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.2)_0%,transparent_70%)]" />

        <div className="relative z-10 mx-auto max-w-[1240px]">

        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={slideUp}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
            <Sparkles className="w-3.5 h-3.5" />
            CORE CAPABILITIES
          </div>
          <h2 className="section-title mb-4 text-4xl sm:text-5xl md:text-6xl">
            Making apps with modern technologies.
          </h2>
          <p className="font-serif text-base italic text-zinc-300 sm:text-lg">
            A growing toolkit for building, learning, and solving problems.
          </p>
        </motion.div>

        <div className="mx-auto mb-14 flex max-w-[1040px] flex-wrap items-center justify-center gap-x-6 gap-y-7 sm:gap-x-8" aria-label="Technology highlights">
          {[...new Map(skillsData.flatMap((group) => group.skills.map((skill) => [skill.name, { ...skill, accent: group.accent }]))).values()].map(({ name, icon, accent }, index) => {
            const SkillIcon = iconMap[icon] || Code2;
            const iconColor = skillAccents[name] || accent;
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.025, 0.35) }}
                className="flex w-[70px] flex-col items-center gap-2 text-center"
                title={name}
              >
                <span style={{ animationDelay: `${(index % 6) * -0.5}s` }} className="skill-logo-float grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#0A091A]/90 shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:shadow-[0_0_24px_rgba(139,92,246,0.2)] sm:h-14 sm:w-14">
                  <SkillIcon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: iconColor }} aria-hidden="true" />
                </span>
                <span className="max-w-full truncate text-[10px] font-medium text-zinc-300 sm:text-[11px]">{name}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          role="group"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            aria-controls="skills-grid"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
            }`}
          >
            All
          </button>
          {skillsData.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              aria-controls="skills-grid"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
              }`}
              style={selectedCategory === cat.id ? {
                background: `linear-gradient(to right, ${cat.accent}cc, ${cat.accent}88)`,
              } : {}}
            >
              {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          id="skills-grid"
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((group, index) => {
              const GroupIcon = iconMap[group.iconName] || Code2;
              return (
                <motion.div
                  layout
                  key={group.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.3, delay: index * 0.035 }}
                  whileHover={{ y: -6, transition: { duration: 0.22 } }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/20 bg-[#090719]/85 p-6 shadow-[0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 hover:border-[#8B5CF6]/50 hover:shadow-[0_16px_40px_rgba(91,33,182,0.14)] md:p-7"
                >
                {/* Corner glow */}
                <div
                  className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-25 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: group.accent }}
                />
                {/* Bottom glow */}
                <div
                  className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full blur-xl opacity-10 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: group.accent }}
                />

                {/* Category header */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center border group-hover:scale-105 transition-transform duration-300 flex-shrink-0"
                    style={{
                      backgroundColor: `${group.accent}18`,
                      borderColor: `${group.accent}40`,
                      color: group.accent,
                    }}
                  >
                    <GroupIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{group.category}</h3>
                    <p className="text-[11px] text-zinc-500 font-mono">{group.skills.length} technologies</p>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-zinc-400">{group.description}</p>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2 flex-1">
                  {group.skills.map((skill, sIdx) => {
                    const SkillIcon = iconMap[skill.icon] || Code2;
                    const chipColor = skillAccents[skill.name] || group.accent;
                    return (
                      <div
                        key={sIdx}
                        className="group/chip flex cursor-default items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 transition-all duration-200 hover:border-[#8B5CF6]/35 hover:bg-[#8B5CF6]/10"
                      >
                        <SkillIcon
                          className="w-3 h-3 flex-shrink-0 transition-colors duration-200"
                          style={{ color: chipColor }}
                        />
                        <span className="text-[11px] font-semibold text-zinc-300 group-hover/chip:text-white transition-colors whitespace-nowrap">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Footer bar */}
                <div className="mt-5 pt-4 border-t border-white/[0.05] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: group.accent }} />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">In my toolkit</span>
                  </div>
                  <span className="text-[10px] font-mono" style={{ color: group.accent }}>
                    {group.skills.length} skills
                  </span>
                </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
