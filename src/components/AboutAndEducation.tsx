import React from "react";
import { education, achievements, summary } from "../data";
import { GraduationCap, Trophy, Target, Award, Compass, Heart, Shield, CheckCircle2, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function AboutAndEducation() {
  return (
    <div className="relative w-full max-w-full">
      {/* 2. ABOUT ME SECTION */}
      <motion.section
        id="about1"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="-mt-10 sm:-mt-16 md:-mt-24 pt-16 sm:pt-24 md:pt-32 pb-10 sm:pb-14 md:pb-20 lg:pb-24 relative overflow-hidden bg-gradient-to-b from-transparent via-[#f8fafc] to-[#ffffff] dark:from-transparent dark:via-[#080912] dark:to-[#050508] w-full max-w-full"
      >
        {/* ── 1. Architectural CAD Blueprint & Precision Coordinate Grid ───── */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {/* Engineering Blueprint Grid with organic top & bottom gradient mask */}
          <svg
            className="absolute inset-0 w-full h-full opacity-50 dark:opacity-30 transform-gpu"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100px, black 220px, black calc(100% - 140px), transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100px, black 220px, black calc(100% - 140px), transparent 100%)"
            }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="cad-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.75" className="text-blue-500/42 dark:text-blue-400/32" />
                <path d="M 30 0 L 30 60 M 0 30 L 60 30" fill="none" stroke="currentColor" strokeWidth="0.45" strokeDasharray="3,3" className="text-blue-400/30 dark:text-blue-300/22" />
                {/* Crosshair precision marks at corners */}
                <path d="M 0 6 L 0 0 6 0 M 54 0 L 60 0 60 6 M 60 54 L 60 60 54 60 M 6 60 L 0 60 0 54" fill="none" stroke="currentColor" strokeWidth="1" className="text-blue-600/55 dark:text-blue-400/45" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cad-grid)" />
          </svg>

          {/* Focal blueprint backlight */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-b from-blue-500/12 via-indigo-500/5 to-transparent rounded-full blur-[110px] transform-gpu pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-full">
          {/* Section title */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
              Systems Engineer & AI Specialist
            </h2>
          </div>
 
          {/* About Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch w-full max-w-full">
            {/* Left Column: Core Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-7 flex flex-col w-full max-w-full"
            >
              <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-4 sm:p-6 lg:p-8 shadow-xl glass-panel flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4 font-display">
                    Madhavan Nadar
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans font-normal">
                    {summary.text}
                  </p>
                </div>
 
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100 dark:border-zinc-800">
                  <div className="flex gap-2.5 sm:gap-3">
                    <div className="p-2 h-8 sm:h-9 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 self-start shrink-0">
                      <Flame className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 dark:text-white tracking-wide font-sans">
                        My Mission
                      </h4>
                      <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                        To build production-grade Generative AI pipelines, engineer scalable enterprise automation workflows, and design high-performance data systems that unlock real-world value.
                      </p>
                    </div>
                  </div>
 
                  <div className="flex gap-2.5 sm:gap-3">
                    <div className="p-2 h-8 sm:h-9 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 self-start shrink-0">
                      <Target className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 dark:text-white tracking-wide font-sans">
                        Visions & Values
                      </h4>
                      <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                        Prioritize analytical integrity, optimize human-centric UX surfaces, and commit to engineering robust architectures that scale effortlessly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
 
            {/* Right Column: Executive Mindset Panels */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4 w-full max-w-full"
            >
              <div className="p-4 sm:p-6 rounded-xl bg-gradient-to-tr from-blue-500/5 to-indigo-500/5 border border-blue-200/40 dark:border-zinc-800 shadow-sm relative overflow-hidden flex-1 flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-3 text-blue-500/10 select-none">
                  <Shield className="w-32 h-32 sm:w-40 sm:h-40" />
                </div>
                <h4 className="text-xs font-sans font-semibold tracking-wide text-blue-600 dark:text-blue-400 mb-1.5 sm:mb-2">
                  Leadership Philosophy
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-sans font-light">
                  "True craftsmanship in technical leadership is born from bridging rigorous computer-science foundations with a strategic understanding of organizational objectives." My intent is guiding engineering divisions that embrace failure as research data.
                </p>
              </div>
 
              <div className="p-4 sm:p-6 rounded-xl bg-gray-50 dark:bg-zinc-900/60 border border-gray-150 dark:border-zinc-800 shadow-sm flex-1 flex flex-col justify-center">
                <h4 className="text-xs font-sans font-semibold tracking-wide text-indigo-600 dark:text-indigo-400 mb-2 sm:mb-3">
                  Strategic Goals
                </h4>
                <div className="space-y-2 sm:space-y-2.5 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0 shadow-sm" />
                    <span>Deploy robust Generative AI & RAG systems into production</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                    <span>Optimize model inference times and machine learning pipelines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                    <span>Engineer scalable enterprise ERP and workflow automation tools</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                    <span>Build secure, high-contrast user interfaces with cloud integration</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 3. EDUCATION TIMELINE */}
      <motion.section
        id="education"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        className="py-10 sm:py-14 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f1f5f9] to-[#ffffff] dark:from-[#050508] dark:via-[#080912] dark:to-[#050508] w-full max-w-full"
      >
        {/* ── 2. Topographic Contour Elevation Waves Background ───── */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full opacity-50 dark:opacity-30 transform-gpu"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 180px, black calc(100% - 140px), transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 180px, black calc(100% - 140px), transparent 100%)"
            }}
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1200 800"
          >
            <defs>
              <linearGradient id="contourGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#0284c7" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path d="M-100,100 C200,60 400,220 700,140 C1000,60 1100,240 1300,180" fill="none" stroke="url(#contourGrad)" strokeWidth="1.2" strokeDasharray="6,6" />
            <path d="M-100,220 C180,160 380,360 680,270 C980,180 1080,360 1300,300" fill="none" stroke="url(#contourGrad)" strokeWidth="1.5" />
            <path d="M-100,340 C160,260 360,500 660,400 C960,300 1060,480 1300,420" fill="none" stroke="url(#contourGrad)" strokeWidth="1.2" strokeDasharray="4,4" />
            <path d="M-100,460 C140,360 340,640 640,530 C940,420 1040,600 1300,540" fill="none" stroke="url(#contourGrad)" strokeWidth="1.5" />
            <path d="M-100,580 C120,460 320,780 620,660 C920,540 1020,720 1300,660" fill="none" stroke="url(#contourGrad)" strokeWidth="1.2" strokeDasharray="8,6" />
            <path d="M-100,700 C100,560 300,920 600,790 C900,660 1000,840 1300,780" fill="none" stroke="url(#contourGrad)" strokeWidth="1.6" />
          </svg>

          {/* Ambient emerald backlight behind timeline */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-gradient-to-b from-emerald-500/12 via-teal-500/5 to-transparent rounded-full blur-[115px] transform-gpu pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
              Education
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto font-normal">
              Rigorous theoretical training in machine learning systems, deep neural nets, and cloud engineering topologies.
            </p>
          </div>

          {/* Interactive Timeline Layout */}
          <div className="relative max-w-4xl mx-auto">
            {/* Center line */}
            <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gray-200 dark:bg-white/10" />

            <div className="space-y-6 sm:space-y-10 md:space-y-12">
              {/* Timeline item 1 */}
              <div className="relative flex flex-col sm:flex-row items-start sm:justify-between group w-full max-w-full">
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-blue-500 border-4 border-white dark:border-[#050505] shadow-md z-10 group-hover:scale-125 transition-transform" />

                {/* Left card: University block */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="w-full sm:w-[45%] pl-9 sm:pl-0 sm:text-right text-left"
                >
                  <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-3.5 sm:p-5 shadow-sm hover:shadow transition-all hover:border-gray-300 dark:hover:border-zinc-700 text-left">
                    <span className="text-[9px] sm:text-[10px] font-poppins uppercase bg-blue-100/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md font-medium">
                      {education[0].year}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mt-2 sm:mt-2.5 font-display">
                      {education[0].degree}
                    </h3>
                    <p className="text-xs font-normal text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">
                      {education[0].institute}
                    </p>
                    <p className="text-xs font-poppins text-blue-600 dark:text-blue-400 font-medium mt-1.5 sm:mt-2.5">
                      {education[0].detail}
                    </p>

                    {/* Expandable Module Badges */}
                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100 dark:border-zinc-800">
                      <h4 className="text-[9px] sm:text-[10px] font-semibold font-sans text-gray-400 tracking-wide mb-1.5 sm:mb-2">Subject Specialisms</h4>
                      <div className="flex flex-wrap gap-1">
                        {education[0].modules.map((m) => (
                          <span key={m} className="text-[8.5px] sm:text-[9px] font-poppins bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-600 dark:text-zinc-300 px-1.5 py-0.5 rounded">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Card: Empty spacer for grid symmetry (hidden on mobile) */}
                <div className="hidden sm:block sm:w-[45%] pl-9 sm:pl-8 mt-2 sm:mt-0" />
              </div>

              {/* Timeline item 2 (Colleges) */}
              <div className="relative flex flex-col sm:flex-row items-start sm:justify-between group w-full max-w-full">
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-[#050505] shadow-md z-10" />

                <div className="hidden sm:block sm:w-[45%] pl-9 sm:pl-0 sm:text-right" />

                {/* Right block: HSC */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="w-full sm:w-[45%] pl-9 sm:pl-8"
                >
                  <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-3.5 sm:p-5 shadow-sm hover:shadow transition-all hover:border-gray-300 dark:hover:border-zinc-700">
                    <span className="text-[9px] sm:text-[10px] font-poppins uppercase bg-indigo-100/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-md">
                      {education[1].year}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mt-1.5 sm:mt-2 font-display">
                      {education[1].degree}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-normal">
                      {education[1].institute}
                    </p>
                    <p className="text-xs font-poppins text-blue-600 dark:text-blue-400 font-normal mt-1.5 sm:mt-2">
                      {education[1].detail}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Timeline item 3 (Schooling) */}
              <div className="relative flex flex-col sm:flex-row items-start sm:justify-between group w-full max-w-full">
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gray-400 border-4 border-white dark:border-[#050505] shadow-md z-10" />

                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="w-full sm:w-[45%] pl-9 sm:pl-0 sm:text-right"
                >
                  <div className="bg-white/60 dark:bg-zinc-900/60 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-3.5 sm:p-5 shadow-sm hover:shadow transition-all hover:border-gray-300 dark:hover:border-zinc-700 text-left">
                    <span className="text-[9px] sm:text-[10px] font-poppins uppercase bg-gray-100 dark:bg-white/15 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-md font-medium">
                      {education[2].year}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white mt-1.5 sm:mt-2 font-display">
                      {education[2].degree}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {education[2].institute}
                    </p>
                    <p className="text-xs font-poppins text-blue-600 dark:text-blue-400 font-medium mt-1.5 sm:mt-2">
                      {education[2].detail}
                    </p>
                  </div>
                </motion.div>

                <div className="hidden sm:block sm:w-[45%] pl-9 sm:pl-8" />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 7. ACHIEVEMENTS TROPHIES SECTION */}
      <motion.section
        id="achievements"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="py-10 sm:py-14 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#ffffff] dark:from-[#050508] dark:via-[#090913] dark:to-[#050508] w-full max-w-full"
      >
        {/* ── 3. Subtle Warm Ambient Radiance (Low Saturation & Opacity) ───── */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {/* Ultra-soft warm champagne ambient wash */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-amber-400/[0.04] via-amber-200/[0.02] to-transparent rounded-full blur-[140px] transform-gpu pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-amber-500/[0.03] via-yellow-400/[0.03] to-transparent rounded-full blur-[120px] transform-gpu pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-full">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
              Achievements
            </h2>
          </div>

          {/* Bento grids display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
            {achievements.map((ach, idx) => {
              const highlights = [
                { title: "Smart India Hackathon", subtitle: "Top 5 Finalist", desc: "Out of 500+ National teams in deep database systems." },
                { title: "Ideation Hackathon", subtitle: "3rd Place Honor", desc: "Awarded from 40+ competitor teams." },
                { title: "Cognition Showcase", subtitle: "1st Place Rank", desc: " secured within AI and construction Presentation competition." }
              ];
              const highlight = highlights[idx % highlights.length];

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 220,
                    damping: 20,
                    delay: idx * 0.1 
                  }}
                  className="h-full p-4 sm:p-6 rounded-xl bg-white/60 dark:bg-zinc-900/65 hover:bg-neutral-50 dark:hover:bg-zinc-800/80 border border-gray-200/50 dark:border-zinc-800 shadow-md hover:shadow-xl hover:border-gray-300 dark:hover:border-zinc-700 transition-all text-left glass-panel relative overflow-hidden group flex flex-col justify-between"
                >
                  {/* Glowing light effect behind trophies */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-[30px] pointer-events-none group-hover:scale-125 transition-transform" />

                  <div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 flex items-center justify-center mb-3 sm:mb-4 text-center">
                      <Trophy className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                    </div>
                    <span className="text-[9.5px] sm:text-[10px] font-sans font-medium uppercase tracking-wider text-blue-650 dark:text-blue-400 block mb-1">
                      {highlight.subtitle}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white font-display">
                      {highlight.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 sm:mt-2.5 leading-relaxed font-normal">
                      {ach}
                    </p>
                  </div>

                  <div className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-3 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-sans text-gray-400 font-medium">
                    <span>{highlight.desc}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
