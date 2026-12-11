"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";

const links = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
  ["Education", "education"], ["Journey", "journey"], ["Resume", "resume"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      document.getElementById("menu-toggle")?.focus();
    }
  }}>
    <div className="shell nav-inner">
      <a href="#home" className="wordmark" aria-label={`${portfolio.name} home`} onClick={() => setOpen(false)}>
        <span className="monogram">{portfolio.initials}</span><span>{portfolio.name}</span>
      </a>
      <button id="menu-toggle" className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-nav" aria-label={open ? "Close menu" : "Open menu"}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav id="primary-nav" className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Main navigation">
        {links.map(([name, id]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{name}</a>)}
        <a href="#contact" className="nav-contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={14} /></a>
      </nav>
    </div>
  </header>;
}
