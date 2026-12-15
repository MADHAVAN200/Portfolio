import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mobileItems, type ViewProps } from "./navigation";

export default function MobileView({ theme, toggleTheme, activeSection, scrollToElement }: ViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    scrollToElement(id);
  };
  return (
    <>
      <div className="flex items-center justify-end gap-2 px-4 sm:px-6">
        {/* Theme Toggle (Mobile) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-600 dark:text-gray-300 bg-gray-100/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:bg-gray-200/70 dark:hover:bg-white/10 transition-all active:scale-95"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>

        {/* Mobile Menu Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl text-gray-700 dark:text-gray-200 bg-gray-100/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:bg-gray-200/70 dark:hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain bg-white/95 dark:bg-[#07070c]/95 backdrop-blur-2xl border-b border-gray-200/70 dark:border-white/10 shadow-2xl"
          >
            <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6">
              {mobileItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    aria-current={activeSection === item.id ? "location" : undefined}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer outline-hidden select-none ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100/70 dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent
                        className={`w-4 h-4 ${
                          isActive
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-gray-400 dark:text-zinc-500"
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                    )}
                  </button>
                );
              })}

              {/* Mobile CTA */}
              <div className="pt-3 border-t border-gray-100 dark:border-white/5 space-y-2">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 transition-transform"
                >
                  <span>Get in Touch with Madhavan</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {/* Quick Social links inside mobile drawer */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <a
                    href="https://github.com/MADHAVAN200"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/madhavan-nadar-33a489265/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=madhavannadar23@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
