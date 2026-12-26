import { useState, useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { mobileItems, type ViewProps } from "./navigation";

export default function MobileView({ theme, toggleTheme, activeSection, scrollToElement }: ViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && !panel.current?.contains(target) && !trigger.current?.contains(target)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside, true);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", closeOutside, true);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    scrollToElement(id);
  };

  return (
    <>
      <div className="flex items-center justify-end gap-1 px-5 sm:px-6 text-sm text-zinc-950 dark:text-white">
        <button
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="grid size-11 place-items-center rounded-full"
        >
          {theme === "dark" ? (
            <Sun aria-hidden="true" className="size-5 text-amber-400" />
          ) : (
            <Moon aria-hidden="true" className="size-5 text-indigo-700" />
          )}
        </button>
        <button
          ref={trigger}
          onClick={() => setIsOpen(!isOpen)}
          className="min-h-11 min-w-11 text-right font-medium"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-links"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>
      <div
        ref={panel}
        id="mobile-links"
        hidden={!isOpen}
        className="max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain px-5 sm:px-6 bg-white dark:bg-[#050508]"
      >
        {mobileItems.map(({ id, label }) => (
          <button
            key={id}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => scrollToSection(id)}
            className="block w-full min-h-12 text-left text-base border-t border-zinc-100 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 aria-[current=location]:font-semibold aria-[current=location]:text-blue-700 dark:aria-[current=location]:text-blue-400"
          >
            {label}
          </button>
        ))}
        <div className="flex gap-5 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 underline underline-offset-4">
          <a className="py-4" href="https://github.com/MADHAVAN200" target="_blank" rel="noopener noreferrer">GitHub profile</a>
          <a className="py-4" href="https://www.linkedin.com/in/madhavan-nadar-33a489265/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="py-4" href="mailto:madhavannadar23@gmail.com">Email</a>
        </div>
      </div>
    </>
  );
}
