"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ReadingProgress } from "@/components/motion";
import { portfolio } from "@/data/portfolio";

const links = [
  ["Home", "home"], ["About", "about"], ["Education", "education"], ["Skills", "skills"],
  ["Learning Journey", "journey"], ["Projects", "projects"], ["Résumé", "resume"], ["Contact", "contact"],
];

export function Navigation() {
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const initialHash = window.location.hash;
    const section = links.find(([, id]) => initialHash === `#${id}`);
    if (!section) return;
    const target = document.getElementById(section[1]);
    const main = target?.closest("main");
    if (!target || !main) return;

    let frame = 0;
    const startup = new AbortController();
    const alignIfDisplaced = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.location.hash !== initialHash) return;
        const bounds = target.getBoundingClientRect();
        const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
        if (bounds.top >= window.innerHeight || bounds.bottom <= headerBottom) target.scrollIntoView();
      });
    };

    const resize = new ResizeObserver(alignIfDisplaced);
    const stop = () => {
      startup.abort();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
    // Watch both hydration resizing the tracks and the browser restoring scroll.
    resize.observe(main);
    alignIfDisplaced();
    const options = { signal: startup.signal, passive: true };
    window.addEventListener("pageshow", alignIfDisplaced, options);
    window.addEventListener("scroll", alignIfDisplaced, options);
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"]) {
      window.addEventListener(event, stop, { ...options, once: true });
    }
    const timeout = window.setTimeout(stop, 1500);
    return () => {
      window.clearTimeout(timeout);
      stop();
    };
  }, []);

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a href="#home" className="wordmark">
          <span className="monogram" aria-hidden="true">{portfolio.initials}</span><span>{portfolio.name}</span>
        </a>
        <nav className="quick-nav" aria-label="Quick links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
          <button className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="chapter-menu" onClick={() => menu.current?.showModal()}>
            <Menu size={17} aria-hidden="true" /> Menu
          </button>
        </div>
      </div>
      <ReadingProgress />
      <dialog id="chapter-menu" ref={menu} className="chapter-menu" aria-labelledby="chapter-menu-title"
        onClick={(event) => { if (event.target === event.currentTarget) menu.current?.close(); }}>
        <div className="menu-panel">
          <div className="menu-top">
            <h2 id="chapter-menu-title">Explore</h2>
            <button className="menu-toggle" type="button" onClick={() => menu.current?.close()}>
              <X size={17} aria-hidden="true" /> Close
            </button>
          </div>
          <nav className="chapter-links" aria-label="Portfolio sections">
            {links.map(([name, id]) => (
              <a key={id} href={`#${id}`} onClick={() => {
                menu.current?.close();
                document.getElementById(id)?.focus({ preventScroll: true });
              }}>
                {name}<ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
