import React, { Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./Navbar";
import CosmicPlanetaryHero from "./CosmicPlanetaryHero";
import AboutAndEducation from "./AboutAndEducation";
import ProjectShowcase from "./ProjectShowcase";
import {
  ArrowDown,
  Code2,
  Github,
  Linkedin,
  Mail
} from "lucide-react";

// Lazy-load heavy below-fold sections to reduce initial JS parse cost on mobile
const ExperienceShowcase = React.lazy(() => import("./ExperienceShowcase"));
const SkillsGrid = React.lazy(() => import("./SkillsGrid"));
const GithubOverview = React.lazy(() => import("./GithubOverview"));
const LeadershipSection = React.lazy(() => import("./LeadershipSection"));
const ContactSection = React.lazy(() => import("./ContactSection"));

// Minimal inline fallback to avoid layout shift during lazy load
const SectionFallback = () => (
  <div data-section-loading className="py-16 flex items-center justify-center">
    <div className="w-6 h-6 rounded-full border-2 border-blue-500/30 border-t-blue-500 animate-spin" />
  </div>
);


interface DesktopViewProps {
  theme: "light" | "dark";
  toggleTheme: (e?: React.MouseEvent) => void;
  scrollToElement: (id: string) => void;
}

export default function DesktopView({
  theme,
  toggleTheme,
  scrollToElement,
}: DesktopViewProps) {
  const [renderSections, setRenderSections] = useState(false);
  useEffect(() => {
    // Let the hero paint before React starts laying out the longer sections.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        React.startTransition(() => setRenderSections(true));
      });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="relative w-full max-w-full min-h-screen text-gray-800 dark:text-gray-200 dark:bg-[#050505] bg-[#fafafa] selection:bg-blue-500 selection:text-white">
      {/* 500px abstract background glass orb blur wrapped in clipped container */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 -translate-y-24 w-[600px] h-[600px] bg-blue-600/[0.04] dark:bg-blue-500/[0.05] rounded-full blur-[140px] pointer-events-none animate-pulse-slow transform-gpu" />
        <div className="absolute top-[800px] right-0 w-[500px] h-[500px] bg-indigo-600/[0.03] dark:bg-indigo-500/[0.04] rounded-full blur-[120px] pointer-events-none transform-gpu" />
      </div>

      {/* Corporate Glass Header */}
      <Navbar scrollToElement={scrollToElement} theme={theme} toggleTheme={toggleTheme} />

      {/* 1. COSMIC PLANETARY HERO SECTION (Inspired by diagram.com) */}
      <CosmicPlanetaryHero scrollToElement={scrollToElement} />

      {renderSections && <PortfolioSections />}
      <ScrollToTop scrollToElement={scrollToElement} />
    </div>
  );
}

function PortfolioSections() {
  return (
    <>
      <main className="relative w-full max-w-full">
        {/* 2. ABOUT ME, 3. EDUCATION, and 7. ACHIEVEMENTS */}
        <AboutAndEducation />

        {/* 4. EXPERIENCE SECTION */}
        <Suspense fallback={<SectionFallback />}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ExperienceShowcase />
          </motion.div>
        </Suspense>

        {/* 5. PROJECTS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <ProjectShowcase />
        </motion.div>

        {/* 6. TECH STACK / SKILLS GRID SECTION */}
        <Suspense fallback={<SectionFallback />}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SkillsGrid />
          </motion.div>
        </Suspense>

        {/* GITHUB & OPEN SOURCE ANALYTICS (Merged immediately after SkillsGrid) */}
        <Suspense fallback={<SectionFallback />}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <GithubOverview />
          </motion.div>
        </Suspense>

        {/* 8. LEADERSHIP & RESPONSIBILITIES */}
        <Suspense fallback={<SectionFallback />}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <LeadershipSection />
          </motion.div>
        </Suspense>

        {/* 10. CONTACT SECTION & RESUME DOSSIER */}
        <Suspense fallback={<SectionFallback />}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ContactSection />
          </motion.div>
        </Suspense>
      </main>

      {/* FOOTER BLOCK OF THE SITE */}
      <footer className="relative overflow-hidden bg-white dark:bg-[#030303] border-t border-gray-200/50 dark:border-zinc-900 py-8 sm:py-10 md:py-12 transition-colors duration-300">
        {/* Subtle ambient mesh glow & micro-dot canvas */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.1),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] opacity-25 dark:opacity-45 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Design summary credits */}
            <div className="text-center md:text-left space-y-1.5 md:max-w-md">
              <div className="flex items-center justify-center md:justify-start gap-2 font-display text-base font-bold text-gray-900 dark:text-white">
                <Code2 className="w-4.5 h-4.5 text-blue-500" />
                <span>Madhavan Nadar</span>
              </div>
              <p className="text-xs text-gray-505 dark:text-zinc-400 leading-relaxed font-sans">
                AI Systems Developer & UI/UX Specialist. Focused on robust backend systems, distributed AI training pipelines, and high-performance frontend engineering.
              </p>
            </div>

            {/* Social channels links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/MADHAVAN200"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900/65 dark:hover:bg-zinc-800/80 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 transition-all cursor-pointer"
                title="GitHub Link"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/madhavan-nadar-33a489265/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900/65 dark:hover:bg-zinc-800/80 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 transition-all cursor-pointer"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=madhavannadar23@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900/65 dark:hover:bg-zinc-800/80 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 transition-all cursor-pointer"
                title="Primary Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-zinc-900 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400 dark:text-zinc-500 font-sans">
            <p>&copy; {new Date().getFullYear()} Madhavan Nadar. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </>
  );
}

function ScrollToTop({ scrollToElement }: Pick<DesktopViewProps, "scrollToElement">) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    // Watch scroll position for top anchor button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={() => scrollToElement("hero")}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gray-950/85 hover:bg-gray-900 dark:bg-white/10 dark:hover:bg-white/20 text-white backdrop-blur-md border border-gray-800/60 dark:border-white/15 shadow-xl cursor-pointer transition-all hover:scale-110 active:scale-95 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <ArrowDown className="w-4 h-4 rotate-180" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
