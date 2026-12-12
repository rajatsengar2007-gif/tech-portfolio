import Image from "next/image";
import { SceneArrival, SceneTrack } from "@/components/motion";
import { learning } from "@/data/portfolio";

export function LearningScenes() {
  return (
    <>
      <SceneTrack className="skills-track" staticUntilHydrated>
        <section id="skills" className="skills-stage" tabIndex={-1} aria-label="Skills">
          <div className="skills-environment" aria-hidden="true">
            <div className="skills-camera">
              <Image src="/learning-core.webp" alt="" fill sizes="100vw" />
            </div>
            <div className="skills-light" />
          </div>
          <div className="shell skills-layout">
            <div className="skills-program skills-program-c">
              <p className="eyebrow"><span />{learning.c.status}</p>
              <div className="skills-glyph" aria-hidden="true">C</div>
              <div className="skills-caption">
                <h2>{learning.c.title}</h2>
                <p>{learning.c.description}</p>
                <ul aria-label="C learning topics">
                  {learning.c.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            </div>
            <div className="skills-program skills-program-python">
              <p className="eyebrow"><span />{learning.python.status}</p>
              <div className="skills-glyph" aria-hidden="true">Python</div>
              <div className="skills-caption">
                <h2>{learning.python.title}</h2>
                <p>{learning.python.description}</p>
              </div>
            </div>
          </div>
        </section>
      </SceneTrack>

      <SceneArrival className="learning-horizon">
        <section id="journey" className="learning-horizon-scene" tabIndex={-1}>
          <div className="learning-horizon-image" aria-hidden="true">
            <Image src="/learning-horizon.webp" alt="" fill sizes="100vw" />
          </div>
          <div className="shell learning-horizon-copy">
            <p className="eyebrow"><span />Learning journey</p>
            <h2>{learning.future.title}</h2>
            <p className="learning-direction">{learning.future.status}</p>
            <p>{learning.future.description}</p>
          </div>
        </section>
      </SceneArrival>
    </>
  );
}
