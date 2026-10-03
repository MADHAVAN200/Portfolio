import React from "react";
import { responsibilities } from "../data";
import { Users, Figma, Compass, Eye, Server, Award, ChevronRight, CheckCircle2 } from "lucide-react";

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-10 sm:py-14 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#f1f5f9] dark:from-[#06070c] dark:via-[#080912] dark:to-[#06070c] w-full max-w-full"
    >
      {/* ── Organizational Neural Constellation & Synergy Web ───── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Constellation Synergy Node Mesh */}
        <svg
          className="absolute inset-0 w-full h-full opacity-52 dark:opacity-32 transform-gpu"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 160px, black calc(100% - 140px), transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 80px, black 160px, black calc(100% - 140px), transparent 100%)"
          }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 550"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Node Connections */}
          <line x1="180" y1="120" x2="360" y2="240" stroke="#4f46e5" strokeWidth="1.1" strokeDasharray="4,4" />
          <line x1="360" y1="240" x2="620" y2="160" stroke="#4338ca" strokeWidth="1.3" />
          <line x1="620" y1="160" x2="880" y2="280" stroke="#7e22ce" strokeWidth="1.1" strokeDasharray="4,4" />
          <line x1="880" y1="280" x2="1080" y2="140" stroke="#4f46e5" strokeWidth="1.3" />
          <line x1="360" y1="240" x2="520" y2="440" stroke="#0284c7" strokeWidth="1.1" strokeDasharray="5,5" />
          <line x1="620" y1="160" x2="740" y2="420" stroke="#4338ca" strokeWidth="1.2" />
          <line x1="520" y1="440" x2="740" y2="420" stroke="#0284c7" strokeWidth="1.3" strokeDasharray="4,4" />
          <line x1="740" y1="420" x2="980" y2="460" stroke="#7e22ce" strokeWidth="1.1" />

          {/* Glowing Constellation Nodes */}
          <circle cx="180" cy="120" r="3.5" fill="#4f46e5" />
          <circle cx="360" cy="240" r="4.5" fill="#4338ca" className="animate-pulse" />
          <circle cx="620" cy="160" r="5" fill="#4f46e5" />
          <circle cx="880" cy="280" r="4" fill="#7e22ce" className="animate-pulse" />
          <circle cx="1080" cy="140" r="3.5" fill="#4f46e5" />
          <circle cx="520" cy="440" r="4" fill="#0284c7" />
          <circle cx="740" cy="420" r="4.5" fill="#4338ca" />
          <circle cx="980" cy="460" r="3.5" fill="#7e22ce" />

          {/* Node halos */}
          <circle cx="620" cy="160" r="14" fill="none" stroke="#4f46e5" strokeWidth="0.9" opacity="0.4" />
          <circle cx="740" cy="420" r="14" fill="none" stroke="#4338ca" strokeWidth="0.9" opacity="0.4" />
        </svg>

        {/* Ambient indigo/violet leadership back-glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[380px] bg-gradient-to-r from-indigo-500/10 via-purple-500/12 to-blue-500/10 rounded-full blur-[120px] transform-gpu pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
            Leadership
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-gray-600 dark:text-gray-400 font-normal">
            Fostering technical growth, designing beautiful products, and managing high-performance creative departments.
          </p>
        </div>

        {/* Leadership Cards Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {responsibilities.map((role, idx) => {
            // Setup direct icon classes representing roles
            const icons = [
              <Server className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-blue-500" />,
              <Figma className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-purple-500" />,
              <Compass className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-orange-500" />
            ];

            return (
              <div
                key={idx}
                className="group flex flex-col justify-between h-full bg-white/60 dark:bg-zinc-900/40 hover:bg-neutral-50 dark:hover:bg-zinc-800/50 border border-gray-200/50 dark:border-zinc-800 rounded-xl p-4 sm:p-6 shadow-md hover:shadow-xl hover:border-gray-300 dark:hover:border-zinc-700 transition-all duration-300 glass-panel relative overflow-hidden"
              >
                {/* Visual anchor line bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 flex items-center justify-center">
                      {icons[idx] || <Users className="w-5 h-5" />}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-950 dark:text-white font-display leading-tight">
                    {role.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-zinc-400 mt-2 sm:mt-3.5 leading-relaxed font-normal">
                    {role.detail}
                  </p>

                  {/* Highlights Bullet-points */}
                  <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 pt-3 sm:pt-4 border-t border-gray-150 dark:border-zinc-800">
                    <h4 className="text-[9.5px] sm:text-[10px] font-medium font-sans tracking-wide text-gray-500 dark:text-zinc-400">
                      Key Outcomes
                    </h4>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs text-gray-700 dark:text-zinc-300">
                      {role.highlights.map((hl, hIdx) => (
                        <li key={hIdx} className="flex gap-2 font-normal">
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech list tag */}
                <div className="flex flex-wrap gap-1.5 mt-5 sm:mt-8 border-t border-gray-100/50 dark:border-zinc-800 pt-3 sm:pt-4">
                  {role.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9.5px] sm:text-[10px] font-mono font-normal bg-gray-100 dark:bg-zinc-800/80 text-gray-700 dark:text-zinc-200 px-2 py-0.5 rounded border border-transparent dark:border-zinc-700/45"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
