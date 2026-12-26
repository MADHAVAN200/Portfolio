import { lazy, Suspense, useEffect, useState } from "react";
import { Code2, Github, Linkedin, Mail } from "lucide-react";
import AboutAndEducation from "./AboutAndEducation";

const AdditionalSections = lazy(() => import("./AdditionalSections"));

export default function PortfolioSections({ showAll }: { showAll: boolean }) {
  const [nearEducation, setNearEducation] = useState(false);
  const expanded = nearEducation || showAll;

  useEffect(() => {
    if (expanded) return;
    const education = document.getElementById("education");
    const expand = () => setNearEducation(true);
    if (!education || !("IntersectionObserver" in window)) {
      expand();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) expand();
    }, { rootMargin: "500px 0px" });
    observer.observe(education);
    window.addEventListener("keydown", expand);
    window.addEventListener("beforeprint", expand);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", expand);
      window.removeEventListener("beforeprint", expand);
    };
  }, [expanded]);

  return (
    <>
      <main className="relative w-full max-w-full">
        <AboutAndEducation />
        {expanded && (
          <Suspense fallback={<div role="status" className="py-16 text-center text-sm">Loading sections…</div>}>
            <AdditionalSections />
          </Suspense>
        )}
      </main>
      {expanded && <Footer />}
    </>
  );
}

function Footer() {
  return (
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
              AI engineer based in Mumbai, India.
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
  );
}
