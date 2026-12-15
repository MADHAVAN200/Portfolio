import { Sun, Moon, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { navItems, type ViewProps } from "./navigation";

// Tablets and desktops share the horizontal navigation.
export default function TabletView({ theme, toggleTheme, activeSection, scrollToElement }: ViewProps) {
  return (
    <>
      {/* Left Spacer to keep navigation pill centered on desktop & tablet */}
      <div className="hidden md:flex items-center w-36" />

      {/* Desktop & Tablet Navigation Pill */}
      <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5 bg-gray-100/70 dark:bg-white/5 p-1 rounded-full border border-gray-200/50 dark:border-white/10 backdrop-blur-md">
        {navItems.map((item) => (
          <button
            key={item.id}
            aria-current={activeSection === item.id ? "location" : undefined}
            onClick={() => scrollToElement(item.id)}
            className="relative px-2.5 lg:px-4 py-1 lg:py-1.5 rounded-full text-[11px] lg:text-xs font-medium cursor-pointer transition-colors duration-200 outline-hidden select-none"
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="desktop-active-pill"
                className="absolute inset-0 bg-white dark:bg-[#151620] rounded-full shadow-xs border border-gray-200/60 dark:border-white/10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={`relative z-10 transition-colors duration-200 ${
                activeSection === item.id
                  ? "text-blue-600 dark:text-blue-400 font-semibold"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white"
              }`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center justify-end gap-2.5">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-700" />
          )}
        </button>

        {/* Quick Contact Button */}
        <button
          onClick={() => scrollToElement("contact")}
          className="relative px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-gray-950 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 transition-all shadow-xs hover:shadow flex items-center gap-1.5 cursor-pointer group overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-1">
            Collaborate{" "}
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </button>
      </div>
    </>
  );
}
