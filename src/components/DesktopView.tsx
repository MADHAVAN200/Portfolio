import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./Navbar";
import CosmicPlanetaryHero from "./CosmicPlanetaryHero";
import PortfolioSections from "./PortfolioSections";
import { ArrowDown } from "lucide-react";

interface DesktopViewProps {
  theme: "light" | "dark";
  toggleTheme: (e?: React.MouseEvent) => void;
  scrollToElement: (id: string) => void;
}

export default function DesktopView({
  theme,
  toggleTheme,
  scrollToElement: navigate,
}: DesktopViewProps) {
  // Keep several screens of content ready, then mount the rest as visitors
  // approach Education. Direct navigation bypasses the observer.
  const [showAll, setShowAll] = useState(() =>
    window.matchMedia("(min-width: 768px)").matches || !!location.hash
  );

  const scrollToElement = (id: string) => {
    if (id !== "hero") setShowAll(true);
    navigate(id);
  };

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

      {/* Mount About with the hero so the very first swipe has somewhere to go. */}
      <PortfolioSections showAll={showAll} />
      <ScrollToTop scrollToElement={scrollToElement} />
    </div>
  );
}

function ScrollToTop({ scrollToElement }: Pick<DesktopViewProps, "scrollToElement">) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    let hideTimer: number | undefined;
    const mobile = window.matchMedia("(max-width: 767px)");
    const handleScroll = () => {
      // Leave room for calendar cells and commit links behind the floating button.
      const github = document.getElementById("github")?.getBoundingClientRect();
      const overlaps = github && github.top < window.innerHeight && github.bottom > window.innerHeight - 80;
      const visible = window.scrollY > 500 && !overlaps;
      setShowScrollTop(visible);
      // Keep the corner clear while reading on a narrow screen.
      window.clearTimeout(hideTimer);
      if (visible && mobile.matches) {
        hideTimer = window.setTimeout(() => {
          if (!document.getElementById("scroll-top")?.matches(":focus-visible")) setShowScrollTop(false);
        }, 1500);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.clearTimeout(hideTimer);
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
          id="scroll-top"
          aria-label="Scroll to top"
        >
          <ArrowDown className="w-4 h-4 rotate-180" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
