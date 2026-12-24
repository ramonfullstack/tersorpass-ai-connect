import { PROJECTS } from '../data/profile.ts'

interface ProjectsProps {
  onAsk: (question: string) => void
}

export function Projects({ onAsk }: ProjectsProps) {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">03 · Case studies</p>
        <h2>Featured work, with disclosure limits kept intact.</h2>
        <p>
          ALMINA Data Pipeline and Oracle FlexCube Integration are the reference professional projects.
          Private volume and SLA numbers stay unpublished.
        </p>
      </div>
      <div className="card-grid two">
        {PROJECTS.filter((project) => project.featured).map((project) => (
          <article className="card project-card" key={project.id}>
            <div className="project-kicker">
              <span>{project.kind}</span>
              <span>{project.id}</span>
            </div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="chip-row">
              {project.stack.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
            <div className="card-actions">
              <button
                type="button"
                className="ghost-button"
                onClick={() => onAsk(`Open the case study for ${project.name}.`)}
              >
                Ask about this
              </button>
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
