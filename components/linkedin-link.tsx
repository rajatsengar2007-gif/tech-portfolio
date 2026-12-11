import { ArrowUpRight, Linkedin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function LinkedInLink({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  if (!portfolio.linkedin) return null;

  return (
    <a
      className={className}
      href={portfolio.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn (opens in a new tab)"
    >
      <Linkedin size={18} aria-hidden="true" />
      {!iconOnly && <>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></>}
    </a>
  );
}
