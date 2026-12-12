import Image from "next/image";
import { ArrowUpRight, ChevronDown, Download, FileText, Github, Linkedin, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LinkedInLink } from "@/components/linkedin-link";
import { SceneArrival, SceneTrack } from "@/components/motion";
import { portfolio, projects } from "@/data/portfolio";

export function ClosingScenes() {
  const emailHref = portfolio.email ? `mailto:${portfolio.email}` : undefined;

  return (
    <>
      <section id="projects" className="project-scene" tabIndex={-1}>
        <div className="shell project-layout">
          <header className="project-heading">
            <p className="eyebrow"><span />Projects</p>
            <h2>In the works.</h2>
            <p>Project details and screenshots will be added as they’re ready.</p>
          </header>
          <div className="project-entries">
            {projects.map((project, index) => (
              <SceneArrival className={`project-chapter ${project.theme}`} key={project.title}>
                <details className="project-entry" open={index === 0}>
                  <summary>
                    <span className="project-title">{project.title}</span>
                    <span className="project-chevron"><ChevronDown size={22} aria-hidden="true" /></span>
                  </summary>
                  <div className="project-panel">
                    <div className="project-image">
                      {project.screenshot ? (
                        <Image src={project.screenshot.src} alt={project.screenshot.alt} fill sizes="(max-width: 700px) 100vw, 56vw" />
                      ) : (
                        <>
                          <div className="project-model" aria-hidden="true"><i /><i /><i /></div>
                          <span>Screenshot placeholder</span>
                        </>
                      )}
                    </div>
                    <div className="project-body">
                      <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                      <p>{project.description}</p>
                      <a className="text-link" href={project.githubUrl || portfolio.github} target="_blank" rel="noopener noreferrer">
                        <Github size={17} aria-hidden="true" />
                        {project.githubUrl ? "View repository" : "GitHub profile"}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </details>
              </SceneArrival>
            ))}
          </div>
        </div>
      </section>

      <SceneTrack className="final-scene" staticUntilHydrated>
        <div className="final-wipe" aria-hidden="true">
          <div className="final-environment"><Image src="/finale-passage.webp" alt="" fill sizes="100vw" /></div>
        </div>
        <section id="resume" className="resume-section shell" tabIndex={-1}>
          <div className="resume-content">
            <p className="eyebrow"><span />Résumé</p>
            <h2>Download my résumé</h2>
            <p>{portfolio.resumeIsPlaceholder ? "A placeholder PDF is available while I prepare my résumé." : "Download a PDF copy of my résumé."}</p>
          </div>
          <a className="resume-download" href={portfolio.resumePath} download>
            <span className="resume-file"><FileText size={26} aria-hidden="true" /> PDF</span>
            <span>{portfolio.resumeIsPlaceholder ? "Download placeholder PDF" : "Download résumé"}<Download size={19} aria-hidden="true" /></span>
          </a>
        </section>

        <SceneArrival className="contact-arrival">
          <section id="contact" className="shell contact-scene" tabIndex={-1}>
            <p className="eyebrow"><span />Contact</p>
            <h2>Let’s connect.</h2>
            <div className="contact-grid">
              <div>
                <p>I’m interested in internship opportunities and conversations about software development and AI.</p>
                <ul className="contact-links">
                  <li><a href={portfolio.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" />GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></li>
                  <li>{portfolio.linkedin ? <LinkedInLink /> : <span><Linkedin size={18} />LinkedIn pending</span>}</li>
                  <li>{emailHref ? <a href={emailHref} target="_blank" rel="noopener"><Mail size={18} aria-hidden="true" />{portfolio.email}<ArrowUpRight size={16} aria-hidden="true" /></a> : <span><Mail size={18} />Email pending</span>}</li>
                </ul>
              </div>
              <ContactForm email={portfolio.email} />
            </div>
          </section>
        </SceneArrival>
      </SceneTrack>
    </>
  );
}
