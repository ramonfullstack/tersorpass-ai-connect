import { PROFILE } from '../data/profile.ts'

interface HeroProps {
  onAsk: (question: string) => void
  siteKeyReady: boolean
}

export function Hero({ onAsk, siteKeyReady }: HeroProps) {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">TensorPass AI Connect · visitor-owned LLM</p>
      <h1>
        {PROFILE.name}
        <span>{PROFILE.headline}</span>
      </h1>
      <p className="lede">{PROFILE.summary}</p>
      <div className="hero-meta">
        <span>{PROFILE.location}</span>
        <span>{PROFILE.languages.join(' · ')}</span>
        <span>{PROFILE.availability}</span>
      </div>
      <div className="hero-actions">
        <button
          type="button"
          className="solid-button"
          onClick={() => onAsk('Give me a concise briefing on Ramon Santos for a hiring manager.')}
        >
          Ask with your AI
        </button>
        <a className="ghost-button" href="#tools">
          Inspect the tools
        </a>
      </div>
      <p className="hero-note">
        {siteKeyReady
          ? 'A TensorPass site key is configured. Visitors can use free answers, Sign in with TensorPass, or their own AI Wallet account.'
          : 'No site key yet. The local tool runner still works. Add a tpk_ key to enable free answers and TensorPass sign-in.'}
      </p>
    </section>
  )
}
