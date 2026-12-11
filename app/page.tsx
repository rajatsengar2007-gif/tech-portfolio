import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Binary, BookOpen, Braces, Code2, Download, Github, GraduationCap, Linkedin, Mail, ScanLine, Terminal } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { LinkedInLink } from "@/components/linkedin-link";
import { HeroEntrance } from "@/components/motion";
import { Navigation } from "@/components/navigation";
import { journey, portfolio, projects, skills } from "@/data/portfolio";

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    <p className="eyebrow"><span />{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className="section-description">{children}</p>}
  </div>;
}

export default function Home() {
  const projectIcons = [Terminal, Braces, Binary];
  const emailHref = portfolio.email ? `mailto:${portfolio.email}` : undefined;
  const { education } = portfolio;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">
      <section id="home" className="hero">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <HeroEntrance>
              <p className="role"><span />{portfolio.role}</p>
              <h1>{portfolio.name.split(" ")[0]} <span>{portfolio.name.split(" ").slice(1).join(" ")}</span></h1>
              <p className="hero-focus">Software Development <span>/</span> AI & ML</p>
              <p className="hero-description">{portfolio.introduction}</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">Explore projects <ArrowRight size={18} /></a>
                <a className="button secondary" href={portfolio.github}><Github size={18} /> GitHub <ArrowUpRight size={15} /></a>
                <LinkedInLink className="button secondary" />
                {emailHref && <a className="button secondary" href={emailHref} target="_blank" rel="noopener" aria-label="Email Rajat Sengar"><Mail size={18} aria-hidden="true" /></a>}
              </div>
            </HeroEntrance>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-frame"><i /><i /><i /><i /></div>
            <Image className="hero-art" src="/orbital.webp" alt="" width={800} height={800} preload />
            <span className="visual-label"><ScanLine size={16} /> SOFTWARE / AI</span>
          </div>
          <a href="#about" className="scroll-link"><ArrowDown size={15} /> Scroll to explore</a>
        </div>
      </section>

      <section id="about" className="section shell about-grid">
        <div>
          <SectionHeading eyebrow="About" title="About me" />
          <p className="body-copy">
            I’m in my {education.academicYear.toLowerCase()} of the {education.degree} program at {education.institution}.
            I started in {education.admissionYear} and expect to graduate in {education.expectedGraduationYear}.
          </p>
          <p className="body-copy">{portfolio.about}</p>
          <p className="body-copy">{portfolio.goal}</p>
        </div>
        <div className="glass interests">
          <h3>Interests</h3>
          <ul>
            <li><Code2 /> Software Development</li>
            <li><Binary /> Artificial Intelligence & Machine Learning</li>
            <li><BookOpen /> Technology</li>
          </ul>
        </div>
      </section>

      <section id="skills" className="section shell">
        <SectionHeading eyebrow="Skills" title="My technical toolkit">What I’m practicing today and what I’m starting to explore.</SectionHeading>
        <div className="two-columns">
          {skills.map((group, index) => <article className="glass skill-card" key={group.title}>
            <h3><span className="icon-tile">{index === 0 ? <Terminal /> : <Binary />}</span>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>)}</ul>
          </article>)}
        </div>
      </section>

      <section id="projects" className="section shell">
        <SectionHeading eyebrow="Projects" title="Project showcase">Project details and screenshots will be added as they’re ready.</SectionHeading>
        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];
            return <article className="project-card glass" key={project.title}>
              <div className={`project-image ${project.theme}`}>
                {project.screenshot ? <Image src={project.screenshot.src} alt={project.screenshot.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /> : <><Icon size={44} strokeWidth={1.25} aria-hidden="true" /><span>Screenshot placeholder</span></>}
              </div>
              <div className="project-body">
                <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a className="text-link" href={project.githubUrl || portfolio.github}><Github size={16} />{project.githubUrl ? "View repository" : "GitHub profile"}<ArrowUpRight size={14} /></a>
              </div>
            </article>;
          })}
        </div>
      </section>

      <div className="shell two-columns academic-grid">
        <section id="education" className="section">
          <SectionHeading eyebrow="Education" title="Academic background" />
          <article className="glass education-card">
            <span className="icon-tile"><GraduationCap /></span>
            <p className="eyebrow">{education.academicYear}</p>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <p>Admitted in {education.admissionYear} · Expected graduation in {education.expectedGraduationYear}</p>
            <p className="mt-2">{education.description}</p>
          </article>
        </section>
        <section id="journey" className="section">
          <SectionHeading eyebrow="Learning journey" title="How I’m learning" />
          <ol className="timeline">
            {journey.map((step) => <li key={step.title}><span className="step-status">{step.status}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}
          </ol>
        </section>
      </div>

      <section id="resume" className="section shell">
        <div className="glass resume-card">
          <div><SectionHeading eyebrow="Resume" title="Download my résumé" />
            <p>{portfolio.resumeIsPlaceholder ? "A placeholder PDF is available while I prepare my résumé." : "Download a PDF copy of my résumé."}</p>
          </div>
          <a className="button secondary" href={portfolio.resumePath} download><Download size={18} />{portfolio.resumeIsPlaceholder ? "Download placeholder PDF" : "Download résumé"}</a>
        </div>
      </section>

      <section id="contact" className="section shell contact-grid">
        <div>
          <SectionHeading eyebrow="Contact" title="Let’s connect">I’m interested in internship opportunities and conversations about software development and AI.</SectionHeading>
          <ul className="contact-links">
            <li><a href={portfolio.github}><Github size={18} />GitHub <ArrowUpRight size={14} /></a></li>
            <li>{emailHref ? <a href={emailHref} target="_blank" rel="noopener"><Mail size={18} aria-hidden="true" />{portfolio.email} <ArrowUpRight size={14} aria-hidden="true" /></a> : <span><Mail size={18} />Email pending</span>}</li>
            <li>{portfolio.linkedin ? <LinkedInLink /> : <span><Linkedin size={18} />LinkedIn pending</span>}</li>
          </ul>
        </div>
        <ContactForm email={portfolio.email} />
      </section>
    </main>
    <footer>
      <div className="shell footer-inner">
        <span>© {new Date().getFullYear()} {portfolio.name}</span>
        <div className="flex items-center gap-3">
          <LinkedInLink className="button secondary" iconOnly />
          {emailHref && <a className="button secondary" href={emailHref} target="_blank" rel="noopener" aria-label="Email Rajat Sengar"><Mail size={18} aria-hidden="true" /></a>}
          <a href="#home">Back to top <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </footer>
  </>;
}
