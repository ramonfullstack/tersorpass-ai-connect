import { EXPERIENCE } from '../data/profile.ts'

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">02 · Experience</p>
        <h2>Published engineering roles.</h2>
        <p>Amaris Consulting, previously Microsoft, plus other public roles from the portfolio and LinkedIn.</p>
      </div>
      <ol className="timeline">
        {EXPERIENCE.map((item) => (
          <li key={item.id}>
            <div className="timeline-meta">
              <strong>{item.company}</strong>
              <span>{item.period}</span>
            </div>
            <h3>{item.role}</h3>
            <p className="muted">{item.location}</p>
            <ul>
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="chip-row">
              {item.stack.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
