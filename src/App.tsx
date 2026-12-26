import React, { useState, useEffect } from "react";
import DesktopView from "./components/DesktopView";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (e) {
      // ignore security sandboxing limits
    }
    return "light";
  });
  const toggleTheme = (e?: React.MouseEvent) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    const updateDOM = () => {
      const root = window.document.documentElement;
      if (nextTheme === "dark") {
        root.classList.add("dark");
        root.style.backgroundColor = "#050505";
      } else {
        root.classList.remove("dark");
        root.style.backgroundColor = "#fafafa";
      }
      setTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (err) {
        // ignore
      }
    };

    const hasViewTransition =
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasViewTransition) {
      updateDOM();
      return;
    }

    try {
      const x = e?.clientX;
      const y = e?.clientY;

      const transition = (document as any).startViewTransition(() => {
        updateDOM();
      });

      if (x !== undefined && y !== undefined && (x !== 0 || y !== 0)) {
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        transition.ready.then(() => {
          const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ];
          document.documentElement.animate(
            {
              clipPath: clipPath,
            },
            {
              duration: 340,
              easing: "cubic-bezier(0.2, 0.9, 0.4, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
      } else {
        transition.ready.then(() => {
          document.documentElement.animate(
            {
              opacity: [0, 1],
            },
            {
              duration: 200,
              easing: "ease-in-out",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
      }
    } catch {
      updateDOM();
    }
  };

  useEffect(() => {
    // Synchronize document element on mount
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#050505";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#fafafa";
    }
  }, [theme]);


  const pendingNavigation = React.useRef<MutationObserver | null>(null);
  useEffect(() => () => pendingNavigation.current?.disconnect(), []);

  const scrollToElement = (id: string) => {
    pendingNavigation.current?.disconnect();

    const navigate = () => {
      const target = document.getElementById(id);
      if (!target) return false;

      // Layout offsets exclude the entrance animations on sections and their parents.
      let top = 0;
      for (let node: HTMLElement | null = target; node; node = node.offsetParent as HTMLElement | null) {
        top += node.offsetTop;
      }
      const instant = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, top - 80), behavior: instant ? "instant" : "smooth" });
      return true;
    };

    if (!navigate()) {
      const observer = new MutationObserver(() => {
        if (navigate()) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      pendingNavigation.current = observer;
    }
  };

  return (
    <DesktopView
      theme={theme}
      toggleTheme={toggleTheme}
      scrollToElement={scrollToElement}
    />
  );
}
