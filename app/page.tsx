"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  MapPin,
  MessageSquare,
  ArrowUpRight,
  GraduationCap,
  Award,
  Calendar,
  Check,
  X,
  Code2
} from "lucide-react";
import { SITE_CONFIG } from "./config";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const { personal, education, hardSkills, softSkills, projects } = SITE_CONFIG;

  const handleProjectClick = (proj: any) => {
    if (proj.link) {
      window.open(proj.link, "_blank");
    } else if (proj.image) {
      setSelectedImg(proj.image);
    }
  };

  const menuItems = [
    { name: "Education", id: "education" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" }
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-[#0A0A0A] text-slate-900 dark:text-zinc-100 transition-colors duration-500">

      {/* 1. NAVBAR - ครบทั้ง Desktop Menu & Theme Toggle */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-md px-8 py-6 border-b border-slate-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-black tracking-tighter uppercase"
          >
            {personal.aka}<span className="text-blue-600">.</span>
          </button>

          <div className="hidden md:flex items-center gap-10">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-blue-600 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-8 pt-48 space-y-48">

        {/* 2. HERO SECTION - ชื่ออังกฤษ + ชื่อไทย + Status */}
        <section className="space-y-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-900/10 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.2em]">
                {personal.status}
              </span>
            </div>

            <h1 className="text-6xl md:text-[100px] font-black tracking-tighter leading-[0.8] mb-4 uppercase italic">
              {personal.name}
            </h1>
            <div className="mb-10">
              <span className="text-2xl md:text-4xl font-black text-slate-300 dark:text-zinc-800 uppercase tracking-tighter italic">
                เอกดนัย คำมี
              </span>
            </div>

            <p className="text-2xl md:text-3xl font-medium text-slate-500 dark:text-zinc-400 max-w-3xl leading-snug mb-10">
              {personal.bio}
            </p>

            <div className="flex flex-wrap gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
              <span className="flex items-center gap-2"><MapPin size={14} /> {personal.location}</span>
              <a href={`https://line.me/ti/p/~${personal.line}`} target="_blank" className="flex items-center gap-2 hover:text-green-500 transition-colors">
                <MessageSquare size={14} /> LINE: {personal.line}
              </a>
              <a href={`tel:${personal.phone}`} className="hover:text-blue-600 transition-colors underline underline-offset-4">PH. {personal.phone}</a>
              <a href={`mailto:${personal.email}`} className="hover:text-blue-600 transition-colors underline underline-offset-4">EMAIL ME</a>
            </div>
          </motion.div>
        </section>

        {/* 3. EDUCATION SECTION */}
        <section id="education" className="space-y-12">
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600">/ Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {education.map((edu, i) => (
              <div key={i} className="group relative p-8 border border-slate-200 dark:border-zinc-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-900 dark:bg-white text-white dark:text-black rounded-xl">
                    <GraduationCap size={24} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 flex items-center gap-2">
                    <Calendar size={12} /> {edu.year || "PRESENT"}
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-1">{edu.degree}</h3>
                <p className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-4">{edu.school}</p>
                <div className="flex flex-wrap gap-3">
                  {edu.gpax && <span className="text-[10px] font-black px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-md">GPAX {edu.gpax}</span>}
                  {edu.honors && <span className="text-[10px] font-black px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-md flex items-center gap-1 uppercase tracking-widest"><Award size={12} /> {edu.honors}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. SKILLS SECTION - Block 5 ช่อง + Level Map */}
        <section id="skills" className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-24">
          <div className="space-y-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600">/ Technical Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              {hardSkills.map((skill, i) => {
                const levelMap: Record<number, string> = { 1: "Beginner", 2: "Basic", 3: "Intermediate", 4: "Advanced", 5: "Expert" };

                return (
                  <div key={i} className="group space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-slate-50 dark:bg-zinc-900 rounded-lg p-1.5 overflow-hidden">
                          <img
                            src={skill.iconPath}
                            alt=""
                            className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'; // ซ่อนตัว img
                              e.currentTarget.parentElement!.innerHTML = `<div class="text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg></div>`;
                            }}
                          />
                        </div>
                        <span className="font-black text-sm uppercase tracking-widest">{skill.name}</span>
                      </div>
                      <span className="text-[9px] font-black text-blue-600 uppercase">{levelMap[skill.level as number]}</span>
                    </div>

                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div
                          key={step}
                          className={`h-2 flex-1 rounded-sm transition-all duration-500 ${step <= (skill.level as number)
                            ? "bg-slate-900 dark:bg-white group-hover:bg-blue-600"
                            : "bg-slate-100 dark:bg-zinc-900"
                            }`}
                          style={{ transitionDelay: `${step * 50}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="space-y-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600">/ Soft Skills</h2>
            <div className="space-y-4">
              {softSkills.map((skill, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                  <Check size={14} className="text-blue-600" /> {skill}
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ส่วนที่เพิ่มต่อจาก Soft Skills */}
        <div className="space-y-12 mt-12">
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600">/ Languages</h2>
          <div className="space-y-6">
            {SITE_CONFIG.languages.map((lang, i) => (
              <div key={i} className="group">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-black text-sm uppercase tracking-widest">{lang.name}</span>
                  <span className="text-[9px] font-black text-blue-600 uppercase">{lang.level}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{lang.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. PROJECTS SECTION */}
        <section id="projects" className="space-y-12 pb-20">
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600">/ Selected Works</h2>
          <div className="divide-y divide-slate-100 dark:divide-zinc-900">
            {projects.map((proj: any, i: number) => (
              <div key={i} onClick={() => handleProjectClick(proj)} className="group py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:px-4 transition-all duration-500 cursor-pointer border-b border-transparent hover:border-blue-600/20">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h4 className="text-4xl md:text-5xl font-black uppercase tracking-tighter group-hover:text-blue-600 transition-colors">{proj.title}</h4>
                    {proj.link ? <span className="text-[9px] font-black px-2 py-0.5 border border-blue-600 text-blue-600 rounded uppercase">Live</span> : <span className="text-[9px] font-black px-2 py-0.5 border border-slate-400 text-slate-400 rounded uppercase">View</span>}
                  </div>
                  <p className="text-slate-500 font-medium max-w-lg">{proj.desc}</p>
                </div>
                <div className="p-4 border border-slate-200 dark:border-zinc-800 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all group-hover:rotate-45">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 6. MODAL & FOOTER */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4" onClick={() => setSelectedImg(null)}>
            <button className="absolute top-10 right-10 text-white"><X size={40} /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={selectedImg} className="max-w-full max-h-[80vh] object-contain rounded-lg" />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="max-w-6xl mx-auto px-8 py-20 border-t border-slate-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-left">
          <h3 className="text-xl font-black uppercase tracking-tighter">{personal.aka}.</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">© 2026 DESIGNED BY ME</p>
        </div>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="p-4 bg-slate-50 dark:bg-zinc-900 rounded-full hover:bg-blue-600 hover:text-white transition-all">
          <ArrowUpRight size={20} className="-rotate-45" />
        </button>
      </footer>
    </main>
  );
}