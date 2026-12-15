import type React from "react";
import { Home, User, GraduationCap, Briefcase, FolderGit2, Sparkles, Mail, Github, Users } from "lucide-react";

export const navItems = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about1", label: "About", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "contact", label: "Contact", icon: Mail },
];

export const mobileItems = [
  ...navItems.slice(0, -1),
  { id: "github", label: "GitHub", icon: Github },
  { id: "leadership", label: "Leadership", icon: Users },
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
