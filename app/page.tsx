import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { ClosingScenes } from "@/components/closing-scenes";
import { LinkedInLink } from "@/components/linkedin-link";
import { SceneArrival, SceneTrack } from "@/components/motion";
import { Navigation } from "@/components/navigation";
import { portfolio } from "@/data/portfolio";
import { LearningScenes } from "@/components/learning-scenes";

export default function Home() {
  const { education } = portfolio;
  const emailHref = portfolio.email ? `mailto:${portfolio.email}` : undefined;
  const [firstName, ...surname] = portfolio.name.split(" ");

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <SceneTrack className="opening-track" staticUntilHydrated>
          <div className="opening-stage" aria-hidden="true">
            <div className="opening-image">
              <div className="opening-plane" />
            </div>
            <div className="opening-crosshair" />
          </div>
          <div className="opening-foreground" aria-hidden="true">
            <div className="opening-sculpture">
              <Image src="/digital-architecture.webp" alt="" fill sizes="(max-width: 700px) 77vw, 43vw" preload />
            </div>
          </div>

          <section id="home" className="hero shell" tabIndex={-1}>
            <div className="hero-title">
              <p className="eyebrow"><span />{portfolio.role}</p>
              <h1><span>{firstName}</span>{" "}<span>{surname.join(" ")}</span></h1>
            </div>
            <div className="hero-bottom">
              <a href="#about" className="scroll-link"><ArrowDown size={18} aria-hidden="true" /> Scroll to explore</a>
              <div className="hero-copy">
                <p className="hero-focus">Software Development <span>/</span> AI & ML</p>
                <p>{portfolio.introduction}</p>
                <div className="hero-actions">
                  <a className="button primary" href="#projects">Explore projects <ArrowRight size={16} /></a>
                  <a className="button secondary social-button" href={portfolio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} aria-hidden="true" /></a>
                  <LinkedInLink className="button secondary social-button" iconOnly />
                  {emailHref && <a className="button secondary social-button" href={emailHref} target="_blank" rel="noopener" aria-label={`Email ${portfolio.name}`}><Mail size={17} aria-hidden="true" /></a>}
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="identity shell" tabIndex={-1}>
            <div className="identity-drawing" aria-hidden="true"><span /><span /><span /></div>
            <div className="identity-copy">
              <p className="eyebrow"><span />About me</p>
              <h2><span><span>Learning</span></span>{" "}<span><span>by building.</span></span></h2>
              <div className="identity-story">
                <p className="identity-lead">I’m in my {education.academicYear.toLowerCase()} of the {education.degree} program at {education.institution}.</p>
                <p>{portfolio.about}</p>
                <p>{portfolio.goal}</p>
              </div>
              <ul className="identity-interests" aria-label="Interests">
                <li>Software Development</li><li>AI &amp; Machine Learning</li><li>Technology</li>
              </ul>
            </div>
          </section>
        </SceneTrack>

        <SceneArrival className="education-entry">
          <SceneTrack className="education-track" staticUntilHydrated>
            <section id="education" className="education-scene" tabIndex={-1}>
              <div className="education-environment" aria-hidden="true">
                <div className="education-camera">
                  <Image src="/academic-passage.webp" alt="" fill sizes="100vw" />
                </div>
                <div className="education-floor-light"><span /></div>
              </div>
              <div className="shell education-layout">
                <header className="education-text">
                  <p className="eyebrow"><span />Education</p>
                  <h2>Academic journey</h2>
                  <p className="education-university">{education.institution}</p>
                  <p className="education-degree">{education.degree}</p>
                </header>
                <div className="education-journey">
                  <div className="education-rail" aria-hidden="true"><span /><i /></div>
                  <ol className="education-milestones">
                    <li className="education-admission">
                      <p className="education-label">Admission</p>
                      <p className="education-year">{education.admissionYear}</p>
                    </li>
                    <li className="education-current">
                      <div className="education-milestone-reveal">
                        <p className="education-label">Currently studying</p>
                        <p className="education-status">{education.academicYear}</p>
                        <p className="education-description">{education.description}</p>
                      </div>
                    </li>
                    <li className="education-future">
                      <div className="education-milestone-reveal">
                        <p className="education-label">Expected graduation</p>
                        <p className="education-year">{education.expectedGraduationYear}</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </section>
          </SceneTrack>
        </SceneArrival>

        <LearningScenes />

        <ClosingScenes />
      </main>
      <footer>
        <div className="shell footer-inner">
          <span>© {new Date().getFullYear()} {portfolio.name}</span>
          <div className="flex items-center gap-3">
            <LinkedInLink className="button secondary social-button" iconOnly />
            {emailHref && <a className="button secondary social-button" href={emailHref} target="_blank" rel="noopener" aria-label={`Email ${portfolio.name}`}><Mail size={17} aria-hidden="true" /></a>}
            <a href="#home">Back to top <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
