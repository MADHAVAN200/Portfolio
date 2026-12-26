import type React from "react";

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about1", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const mobileItems = [
  ...navItems.slice(0, -1),
  { id: "github", label: "GitHub" },
  { id: "leadership", label: "Leadership" },
  navItems[navItems.length - 1],
];

export interface NavigationProps {
  theme: "light" | "dark";
  toggleTheme: (e?: React.MouseEvent) => void;
  scrollToElement: (id: string) => void;
}

export interface ViewProps extends NavigationProps {
  activeSection: string;
}
