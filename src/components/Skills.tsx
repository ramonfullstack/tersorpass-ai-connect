import { SKILL_CATEGORIES } from '../data/profile.ts'

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 · Skill matrix</p>
        <h2>The stack the tools actually score against.</h2>
      </div>
      <div className="card-grid three">
        {SKILL_CATEGORIES.map((category) => (
          <article className="card" key={category.id}>
            <h3>{category.label}</h3>
            <p>{category.summary}</p>
            <div className="chip-row">
              {category.skills.map((skill) => (
                <span className="chip" key={skill.name}>
                  {skill.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
