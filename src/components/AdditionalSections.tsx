import { startTransition, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { flushSync } from "react-dom";
import ExperienceShowcase from "./ExperienceShowcase";
import ProjectShowcase from "./ProjectShowcase";
import SkillsGrid from "./SkillsGrid";
import GithubOverview from "./GithubOverview";
import LeadershipSection from "./LeadershipSection";
import ContactSection from "./ContactSection";

function reveal(key: string, children: ReactNode, compact = false) {
  return (
    <motion.div
      key={key}
      initial={{ opacity: 0, y: compact ? 15 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: compact ? "-20px" : "-30px" }}
      transition={{ duration: compact ? 0.35 : 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// Reuse mounted elements as each group is appended in document order.
const groups = [
  reveal("experience", <ExperienceShowcase />),
  reveal("projects", <ProjectShowcase />),
  reveal("skills", <SkillsGrid />),
  reveal("github", <GithubOverview />, true),
  reveal("leadership", <LeadershipSection />),
  reveal("contact", <ContactSection />),
];

export default function AdditionalSections() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    if (count === groups.length) return;
    // Give input and paint a turn between expensive sections on slow devices.
    const frame = requestAnimationFrame(() => {
      startTransition(() => setCount(current => Math.min(current + 1, groups.length)));
    });
    const finish = () => flushSync(() => setCount(groups.length));
    window.addEventListener("beforeprint", finish);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("beforeprint", finish);
    };
  }, [count]);

  return <>{groups.slice(0, count)}</>;
}
