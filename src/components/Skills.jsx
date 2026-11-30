
import React, { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';

import {
  Sparkles,
  Layout,
  Server,
  Database,
  Terminal,
  BrainCircuit,
  Wrench,
  Code2,
  Palette,
  Braces,
  Atom,
  Boxes,
  Wind,
  Coffee,
  Cpu,
  Network,
  Share2,
  Leaf,
  Binary,
  TrendingUp,
  BarChart3,
  GitBranch,
  Github,
  Code,
  Send,
} from 'lucide-react';

import { skillsData } from '../data/skills';
import { slideUp } from '../animations/variants';

const iconMap = {
  Layout,
  Server,
  Database,
  Terminal,
  BrainCircuit,
  Wrench,
  Code2,
  Palette,
  Braces,
  Atom,
  Boxes,
  Wind,
  Coffee,
  Cpu,
  Network,
  Share2,
  Leaf,
  Binary,
  TrendingUp,
  BarChart3,
  GitBranch,
  Github,
  Code,
  Send,
  Sparkles,
};

const skillAccents = {
  HTML5: '#E44D26',
  CSS3: '#1572B6',
  JavaScript: '#F7DF1E',
  'React.js': '#61DAFB',
  Bootstrap: '#7952B3',
  'Tailwind CSS': '#06B6D4',
  Java: '#ED8B00',
  'Node.js': '#339933',
  'Express.js': '#888888',
  'REST APIs': '#00D4FF',
  MongoDB: '#47A248',
  MySQL: '#4479A1',
  Python: '#3776AB',
  Git: '#F05032',
  GitHub: '#FFFFFF',
  'VS Code': '#007ACC',
  Postman: '#FF6C37',
  'Artificial Intelligence': '#D946EF',
  'Machine Learning': '#8B5CF6',
  'Deep Learning': '#3B82F6',
  'Data Analytics': '#22D3EE',
};

const getSkillIcon = (icon) => iconMap[icon] || Code2;

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  // Calculate technology highlights only when skill data changes
  const highlightedSkills = useMemo(() => {
    const uniqueSkills = new Map();

    skillsData.forEach((group) => {
      group.skills.forEach((skill) => {
        if (!uniqueSkills.has(skill.name)) {
          uniqueSkills.set(skill.name, {
            ...skill,
            accent: group.accent,
          });
        }
      });
    });

    return Array.from(uniqueSkills.values());
  }, []);

  // Filter categories
  const filteredCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? skillsData
        : skillsData.filter(
          (category) => category.id === selectedCategory
        ),
    [selectedCategory]
  );

  return (
    <section
      id="skills"
      className="space-panel relative overflow-hidden
        border-t border-[#8B5CF6]/20 px-5 py-20
        sm:px-8 md:px-12 md:py-28"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0
          bg-grid-pattern opacity-20"
      />

      <div
        className="pointer-events-none absolute left-1/2
          top-0 h-[500px] w-[800px] -translate-x-1/2
          bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.2)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1240px]">

        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={slideUp}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div
            className="mb-4 inline-flex items-center gap-2
              rounded-full border border-[#8B5CF6]/30
              bg-[#8B5CF6]/10 px-3.5 py-1.5
              font-mono text-xs uppercase
              tracking-widest text-[#C4B5FD]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            CORE CAPABILITIES
          </div>

          <h2 className="section-title mb-4 text-4xl sm:text-5xl md:text-6xl">
            Making apps with modern technologies.
          </h2>

          <p className="font-serif text-base italic text-zinc-300 sm:text-lg">
            A growing toolkit for building, learning, and solving problems.
          </p>
        </motion.div>

        {/* Technology Highlights */}
        <div
          className="mx-auto mb-14 flex max-w-[1040px]
            flex-wrap items-center justify-center
            gap-x-6 gap-y-7 sm:gap-x-8"
          aria-label="Technology highlights"
        >
          {highlightedSkills.map(({ name, icon, accent }) => {
            const SkillIcon = getSkillIcon(icon);
            const iconColor = skillAccents[name] || accent;

            return (
              <div
                key={name}
                className="flex w-[70px] flex-col
                  items-center gap-2 text-center"
                title={name}
              >
                <span
                  className="grid h-12 w-12 place-items-center
                    rounded-2xl border border-white/10
                    bg-[#0A091A]/90
                    shadow-[0_8px_24px_rgba(0,0,0,0.25)]
                    transition-[transform,border-color,box-shadow]
                    duration-300 hover:-translate-y-1
                    hover:border-[#8B5CF6]/50
                    hover:shadow-[0_0_24px_rgba(139,92,246,0.2)]
                    sm:h-14 sm:w-14"
                >
                  <SkillIcon
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    style={{ color: iconColor }}
                    aria-hidden="true"
                  />
                </span>

                <span className="max-w-full truncate text-[10px] font-medium text-zinc-300 sm:text-[11px]">
                  {name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap
            items-center justify-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            aria-controls="skills-grid"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2
              text-xs font-bold uppercase
              tracking-wider transition-colors duration-200
              ${selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]'
                : 'border border-white/[0.08] bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-white'
              }`}
          >
            All
          </button>

          {skillsData.map((category) => {
            const isSelected =
              selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                aria-controls="skills-grid"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-4 py-2
                  text-xs font-bold uppercase
                  tracking-wider transition-colors duration-200
                  ${isSelected
                    ? 'text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                    : 'border border-white/[0.08] bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-white'
                  }`}
                style={
                  isSelected
                    ? {
                      background: `linear-gradient(to right, ${category.accent}cc, ${category.accent}88)`,
                    }
                    : undefined
                }
              >
                {category.category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          id="skills-grid"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredCategories.map((group, index) => {
              const GroupIcon = getSkillIcon(group.iconName);

              return (
                <motion.div
                  key={group.id}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 14,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 8,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0.12 : 0.25,
                    delay: shouldReduceMotion ? 0 : index * 0.025,
                  }}
                  className="group relative flex flex-col
                    overflow-hidden rounded-2xl
                    border border-[#8B5CF6]/20
                    bg-[#090719]/85 p-6
                    shadow-[0_12px_36px_rgba(0,0,0,0.22)]
                    transition-[border-color,box-shadow]
                    duration-300 hover:border-[#8B5CF6]/50
                    hover:shadow-[0_16px_40px_rgba(91,33,182,0.14)]
                    md:p-7"
                >
                  {/* Corner Glow */}
                  <div
                    className="pointer-events-none absolute
                      -right-10 -top-10 h-28 w-28
                      rounded-full blur-2xl opacity-25
                      transition-opacity duration-500
                      group-hover:opacity-50"
                    style={{ backgroundColor: group.accent }}
                  />

                  {/* Bottom Glow */}
                  <div
                    className="pointer-events-none absolute
                      -bottom-6 -left-6 h-20 w-20
                      rounded-full blur-xl opacity-10
                      transition-opacity duration-500
                      group-hover:opacity-25"
                    style={{ backgroundColor: group.accent }}
                  />

                  {/* Category Header */}
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0
                        items-center justify-center
                        rounded-2xl border
                        transition-transform duration-300
                        group-hover:scale-105"
                      style={{
                        backgroundColor: `${group.accent}18`,
                        borderColor: `${group.accent}40`,
                        color: group.accent,
                      }}
                    >
                      <GroupIcon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white">
                        {group.category}
                      </h3>

                      <p className="font-mono text-[11px] text-zinc-500">
                        {group.skills.length} technologies
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-5 text-xs leading-relaxed text-zinc-400">
                    {group.description}
                  </p>

                  {/* Skill Chips */}
                  <div className="flex flex-1 flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const SkillIcon = getSkillIcon(skill.icon);
                      const chipColor =
                        skillAccents[skill.name] || group.accent;

                      return (
                        <div
                          key={skill.name}
                          className="group/chip flex cursor-default
                            items-center gap-1.5 rounded-lg
                            border border-white/[0.08]
                            bg-white/[0.04] px-3 py-1.5
                            transition-colors duration-200
                            hover:border-[#8B5CF6]/35
                            hover:bg-[#8B5CF6]/10"
                        >
                          <SkillIcon
                            className="h-3 w-3 shrink-0"
                            style={{ color: chipColor }}
                            aria-hidden="true"
                          />

                          <span
                            className="whitespace-nowrap
                              text-[11px] font-semibold
                              text-zinc-300
                              transition-colors
                              group-hover/chip:text-white"
                          >
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer */}
                  <div
                    className="mt-5 flex items-center
                      justify-between border-t
                      border-white/[0.05] pt-4"
                  >
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: group.accent }}
                      />

                      <span
                        className="font-mono text-[10px]
                          uppercase tracking-wider text-zinc-500"
                      >
                        In my toolkit
                      </span>
                    </div>

                    <span
                      className="font-mono text-[10px]"
                      style={{ color: group.accent }}
                    >
                      {group.skills.length} skills
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
