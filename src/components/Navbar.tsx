import { useEffect, useState } from "react";
import MobileView from "./MobileView";
import TabletView from "./TabletView";
import { mobileItems, type NavigationProps } from "./navigation";

export default function Navbar(props: NavigationProps) {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 768px)");
    const update = () => setMobile(!breakpoint.matches);
    update();
    breakpoint.addEventListener("change", update);
    return () => breakpoint.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Include sections without desktop links so Skills does not stay highlighted below it.
    const items = mobileItems;
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setScrolled(false);
        setActiveSection("hero");
        return;
      }
      setScrolled(window.scrollY > 20);
      for (let i = items.length - 1; i >= 0; i--) {
        const section = document.getElementById(items[i].id);
        if (section && section.getBoundingClientRect().top <= 140) {
          setActiveSection(items[i].id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobile]);

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 w-full max-w-full transition-all duration-300 ${
        scrolled
          ? "py-2.5 sm:py-3 bg-white/90 dark:bg-[#050508]/90 border-b border-gray-200/70 dark:border-white/10 shadow-md backdrop-blur-xl"
          : "py-3 sm:py-4 bg-white/75 sm:bg-white/40 dark:bg-[#050508]/80 sm:dark:bg-transparent border-b border-gray-200/40 sm:border-transparent dark:border-white/5 sm:dark:border-transparent backdrop-blur-lg sm:backdrop-blur-none"
      }`}
    >
      {mobile ? (
        <MobileView {...props} activeSection={activeSection} />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-full">
          <div className="flex items-center justify-between">
            <TabletView {...props} activeSection={activeSection} />
          </div>
        </div>
      )}
    </nav>
  );
}
