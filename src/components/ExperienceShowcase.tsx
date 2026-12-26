import Dropdown from "./Dropdown";
import React, { useState } from "react";
import { internships } from "../data";
import {
  Calendar,
  Briefcase,
  ChevronRight,
  Zap,
  Blocks,
  ExternalLink,
  Globe,
  Smartphone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ExperienceShowcase() {
  const [activeInternship, setActiveInternship] = useState(0);

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="py-10 sm:py-14 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#f1f5f9] dark:from-[#050508] dark:via-[#080912] dark:to-[#06070c] w-full max-w-full"
    >
      {/* ── Cyber Data Pipeline & Vertical Circuit Rails Background ───── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Vertical Pipeline Data Bus Tracks */}
        <svg
          className="absolute inset-0 w-full h-full opacity-52 dark:opacity-32 transform-gpu"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 160px, black calc(100% - 140px), transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 160px, black calc(100% - 140px), transparent 100%)"
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="busGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
              <stop offset="30%" stopColor="#2563eb" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#0284c7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          {/* Main vertical bus line 1 */}
          <line x1="12%" y1="0" x2="12%" y2="100%" stroke="url(#busGrad)" strokeWidth="1.2" strokeDasharray="8,6" />
          <circle cx="12%" cy="18%" r="3.5" fill="#2563eb" />
          <circle cx="12%" cy="55%" r="3.5" fill="#0284c7" />
          <circle cx="12%" cy="85%" r="3.5" fill="#4f46e5" />

          {/* Bus 2 */}
          <line x1="30%" y1="0" x2="30%" y2="100%" stroke="url(#busGrad)" strokeWidth="0.9" strokeDasharray="4,8" />
          
          {/* Bus 3 */}
          <line x1="70%" y1="0" x2="70%" y2="100%" stroke="url(#busGrad)" strokeWidth="0.9" strokeDasharray="4,8" />

          {/* Main vertical bus line 4 */}
          <line x1="88%" y1="0" x2="88%" y2="100%" stroke="url(#busGrad)" strokeWidth="1.2" strokeDasharray="8,6" />
          <circle cx="88%" cy="25%" r="3.5" fill="#4f46e5" />
          <circle cx="88%" cy="62%" r="3.5" fill="#2563eb" />
          <circle cx="88%" cy="88%" r="3.5" fill="#0284c7" />

          {/* Connecting 45-degree bus bridge wires */}
          <path d="M 120 180 L 170 230 L 260 230" fill="none" stroke="#2563eb" strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M 980 420 L 930 470 L 840 470" fill="none" stroke="#4f46e5" strokeWidth="1.4" strokeOpacity="0.6" />
        </svg>

        {/* Subtle center-lateral track glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-500/10 via-indigo-500/12 to-cyan-500/10 rounded-full blur-[120px] transform-gpu pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-full">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
            Experience
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto font-normal">
            I’ve worked on language models for universities and tools for managing cloud costs.
          </p>
        </div>

        {/* Master Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start w-full max-w-full">
          
          <Dropdown
            label="Experience"
            className="lg:hidden w-full border-blue-500/40 shadow-sm font-semibold"
            options={internships.map((job, index) => ({
              label: job.company, detail: job.duration, value: String(index),
            }))}
            value={String(activeInternship)}
            onChange={value => setActiveInternship(Number(value))}
          />
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:col-span-4 lg:flex flex-col gap-2.5 min-w-0"
          >
            {internships.map((internship, idx) => {
              const isActive = activeInternship === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveInternship(idx)}
                  className={`flex-none min-w-0 w-full text-left p-2.5 sm:p-3.5 lg:p-4 rounded-xl border transition-all duration-200 cursor-pointer outline-hidden relative ${
                    isActive
                      ? "bg-white dark:bg-zinc-950 border-blue-500/40 dark:border-blue-500/30 shadow-md"
                      : "bg-transparent border-transparent hover:bg-white/40 dark:hover:bg-zinc-900/40 text-gray-500"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 relative z-10">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl border flex items-center justify-center transition-all shrink-0 ${
                        isActive
                          ? "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400"
                          : "bg-gray-100 dark:bg-zinc-900 border-gray-200/50 dark:border-zinc-800 text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      <Blocks className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[9px] sm:text-[10px] font-sans font-medium tracking-wider text-gray-400 dark:text-gray-500 uppercase">
                        {internship.duration}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mt-0.5 min-w-0 [overflow-wrap:anywhere]">
                        {internship.company}
                      </p>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform hidden lg:block opacity-40 ${isActive ? "translate-x-1 opacity-100 text-blue-500" : ""}`} />
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Right Core Detail Panel (Bento Layout) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-8 min-h-[400px] sm:min-h-[500px] w-full max-w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInternship}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="bg-white/40 dark:bg-zinc-900/40 border border-gray-200/50 dark:border-zinc-800/80 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl glass-panel relative overflow-visible"
              >
                {/* Visual Accent Glow */}
                <div className="absolute -top-1/4 -right-1/4 w-72 h-72 bg-blue-500/[0.03] dark:bg-blue-500/[0.015] rounded-full blur-[80px] pointer-events-none transform-gpu" />

                {/* Sub-Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-gray-200/40 dark:border-zinc-800/60">
                  <div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white font-display tracking-tight">
                      {internships[activeInternship].role}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 sm:mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-sans font-normal">
                      <span className="flex items-center gap-1.5 text-gray-800 dark:text-gray-300 font-medium">
                        <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" /> {internships[activeInternship].company}
                      </span>
                      <span className="text-gray-300 dark:text-zinc-600 hidden sm:inline">|</span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" /> {internships[activeInternship].duration}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Main Content Breakdown - Clean 2 Column Bento Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 mt-4 sm:mt-6">
                  
                  {/* LEFT COLUMN: Summary / Mandate, Stack, Deliverables */}
                  <div className="xl:col-span-5 space-y-4 sm:space-y-6">
                    
                    {/* Executive Summary */}
                    <div className="relative p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-blue-500/[0.03] to-indigo-500/[0.01] dark:from-blue-500/[0.015] dark:to-transparent border border-blue-500/10">
                      <h4 className="text-[9px] sm:text-[10px] font-semibold font-sans text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1 sm:mb-1.5">
                        My role
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed font-sans italic">
                        "{internships[activeInternship].summary}"
                      </p>
                    </div>

                    {/* Technologies Capsule Matrix */}
                    <div>
                      <h4 className="text-[9px] sm:text-[10px] font-semibold font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2 sm:mb-2.5">
                        Tools
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {internships[activeInternship].technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-neutral-100 dark:bg-zinc-800/40 text-neutral-800 dark:text-neutral-300 border border-neutral-200/40 dark:border-zinc-800/50 font-poppins font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Live Production Links if available */}
                    {internships[activeInternship].links && (
                      <div className="pt-3 sm:pt-4 border-t border-gray-200/45 dark:border-zinc-800/45">
                        <h4 className="text-[9px] sm:text-[10px] font-semibold font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2 sm:mb-3 flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-blue-500" /> Active Deliverables
                        </h4>
                        <div className="flex flex-col gap-1.5 sm:gap-2">
                          {internships[activeInternship].links.map((link, idx) => {
                            const isMobileStore = link.type === "appstore" || link.type === "playstore";
                            const Icon = isMobileStore ? Smartphone : Globe;
                            return (
                              <a
                                key={idx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-2 sm:p-2.5 rounded-lg bg-blue-500/[0.02] dark:bg-blue-500/[0.01] hover:bg-blue-500/10 dark:hover:bg-blue-500/10 border border-blue-500/10 hover:border-blue-500/25 transition-all text-xs text-blue-600 dark:text-blue-400 font-medium group"
                              >
                                <span className="flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]">
                                  <Icon className="w-3.5 h-3.5 text-blue-500 shrink-0 group-hover:scale-110 transition-transform" />
                                  <span className="min-w-0 [overflow-wrap:anywhere]">{link.label}</span>
                                </span>
                                <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* RIGHT COLUMN: Key Metrics Grid & Accomplishments List Cards */}
                  <div className="xl:col-span-7 space-y-4 sm:space-y-6">
                    
                    {/* Key Business & KPI Metrics */}
                    <div>
                      <h4 className="text-[9px] sm:text-[10px] font-semibold font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2.5 sm:mb-3.5">
                        Results
                      </h4>
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {Object.entries(internships[activeInternship].metrics).map(([key, val]) => (
                          <div
                            key={key}
                            className="min-w-0 p-1.5 sm:p-3 rounded-lg sm:rounded-xl bg-gray-50/70 dark:bg-zinc-950/60 border border-gray-150 dark:border-zinc-800 text-center hover:border-blue-500/15 transition-all animate-fade-in"
                          >
                            <span className="block text-sm sm:text-lg lg:text-xl font-bold text-blue-600 dark:text-blue-400 font-display tracking-tight [overflow-wrap:anywhere]">
                              {val}
                            </span>
                            <span className="block text-[8px] sm:text-[9px] font-medium uppercase tracking-wide text-gray-500 dark:text-zinc-500 mt-0.5 sm:mt-1 font-mono [overflow-wrap:anywhere] leading-tight">
                              {key.replace(/_/g, " ")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Accomplishments list details */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-semibold font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                        What I built
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {internships[activeInternship].details.map((detail, dIdx) => (
                          <div
                            key={dIdx}
                            className="p-3.5 rounded-xl bg-white dark:bg-zinc-950/20 border border-gray-200/40 dark:border-zinc-800/60 hover:border-blue-500/15 dark:hover:border-zinc-700/50 hover:shadow-xs transition-all relative group flex gap-3 text-left"
                          >
                            <div className="w-6 h-6 rounded-md bg-blue-500/5 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono text-[10px] font-bold shrink-0 group-hover:scale-105 transition-all">
                              0{dIdx + 1}
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-300 leading-relaxed font-sans pt-0.5">
                              {detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}

