import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/socialLinks';

const navItems = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Approach', href: '#approach', id: 'approach' },
  { name: 'Education', href: '#education', id: 'education' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
      const position = window.scrollY + window.innerHeight * 0.3;
      const currentItems = navItems
        .map(({ id }) => {
          const element = document.getElementById(id);
          return element ? { id, top: element.getBoundingClientRect().top + window.scrollY } : null;
        })
        .filter((item) => item && item.top <= position)
        .sort((a, b) => a.top - b.top);
      const current = currentItems.length ? currentItems[currentItems.length - 1].id : 'home';
      setActive((previous) => previous === current ? previous : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-4 top-4 z-50 rounded-[24px] border backdrop-blur-2xl transition-all duration-300 xl:inset-x-5 xl:top-5 xl:rounded-[30px] ${isScrolled ? 'border-[#8B5CF6]/45 bg-[#080718]/95 shadow-[0_12px_42px_rgba(0,0,0,0.4),0_0_32px_rgba(139,92,246,0.12)]' : 'border-[#8B5CF6]/35 bg-[#080718]/80 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'}`}>
        <div className="mx-auto flex h-[68px] max-w-[1900px] items-center justify-between gap-3 px-3 sm:px-5 xl:h-[76px] xl:px-6 2xl:h-[82px] 2xl:px-8">
          <div className="flex min-w-0 shrink-0 items-center">
            <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <Code2 size={40} strokeWidth={2.2} className="shrink-0 text-[#A78BFA] drop-shadow-[0_0_12px_rgba(139,92,246,0.35)]" />
              <span className="min-w-0">
                <span className="block whitespace-nowrap font-sans text-[15px] font-bold tracking-[-0.025em] text-white sm:text-[17px] xl:text-[19px] 2xl:text-[20px]">
                  Himanshu <span className="text-gradient-purple-cyan">Dhewle</span>
                </span>
                <span className="mt-0.5 block whitespace-nowrap font-sans text-[11px] text-zinc-400 sm:text-[13px] xl:text-[15px]">Software Engineer</span>
              </span>
            </a>
            <span aria-hidden="true" className="mx-3 hidden h-10 w-px bg-white/15 xl:block 2xl:mx-5" />
          </div>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={active === item.id ? 'location' : undefined}
                className={`relative whitespace-nowrap rounded-full border px-2.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] transition-all duration-200 2xl:px-3.5 2xl:text-[15px] ${active === item.id
                  ? 'border-[#8B5CF6]/65 bg-[#8B5CF6]/15 text-white shadow-[0_0_22px_rgba(139,92,246,0.2)]'
                  : 'border-transparent text-zinc-200 hover:border-white/10 hover:bg-white/[0.05] hover:text-white'}`}
              >
                {item.name}
                {active === item.id && <span aria-hidden="true" className="absolute -bottom-[11px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C4B5FD] shadow-[0_0_10px_2px_rgba(167,139,250,0.8)]" />}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 transition-all hover:border-[#A78BFA]/70 hover:bg-[#8B5CF6]/10 hover:text-white">
              <Github size={19} />
            </a>
            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 transition-all hover:border-[#A78BFA]/70 hover:bg-[#8B5CF6]/10 hover:text-white">
              <Linkedin size={18} />
            </a>
            <a href="/Himanshu_Dhewle_Resume.pdf" download="Himanshu_Dhewle_Resume.pdf" className="ml-1 inline-flex h-11 items-center gap-2 rounded-full border border-[#8B5CF6]/50 bg-gradient-to-r from-[#6D28D9] via-[#4F46E5] to-[#0891B2] px-4 text-sm font-semibold text-white shadow-[0_5px_20px_rgba(91,33,182,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(56,189,248,0.25)] 2xl:px-5 2xl:text-base">
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>

          <button type="button" onClick={() => setOpen((isOpen) => !isOpen)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#8B5CF6]/40 bg-[#0A091A]/80 text-white transition-colors hover:border-[#38BDF8]/60 xl:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle navigation">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 right-0 top-[calc(100%+0.75rem)] max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-[#8B5CF6]/35 bg-[#080718]/[0.98] p-3 shadow-[0_18px_48px_rgba(0,0,0,0.45)] backdrop-blur-2xl xl:hidden"
              aria-label="Mobile navigation"
            >
              <div className="grid gap-1 sm:grid-cols-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${active === item.id ? 'bg-[#8B5CF6]/20 text-white' : 'text-zinc-200 hover:bg-white/[0.05] hover:text-white'}`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <a href="/Himanshu_Dhewle_Resume.pdf" onClick={() => setOpen(false)} download="Himanshu_Dhewle_Resume.pdf" className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] text-sm font-semibold text-white">
                <Download size={16} />
                Download Resume
              </a>
              <div className="mt-3 flex justify-center gap-2 border-t border-white/10 pt-3">
                <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-zinc-200 hover:border-[#A78BFA]/60 hover:text-white"><Github size={18} /></a>
                <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-zinc-200 hover:border-[#A78BFA]/60 hover:text-white"><Linkedin size={18} /></a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
