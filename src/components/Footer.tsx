import { PROFILE } from '../data/profile.ts'

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{PROFILE.name}</strong>
        <p>{PROFILE.headline}</p>
      </div>
      <div className="footer-links">
        <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={PROFILE.links.portfolio} target="_blank" rel="noreferrer">
          Portfolio
        </a>
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
      </div>
      <p className="muted">
        Built with @tensorpass/aiconnect and @tensorpass/aiconnect-react. No server-side LLM API keys.
      </p>
    </footer>
  )
}
