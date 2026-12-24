import { useAiConnect } from '@tensorpass/aiconnect-react'
import { PROFILE } from '../data/profile.ts'

interface HeaderProps {
  onAsk: () => void
}

export function Header({ onAsk }: HeaderProps) {
  const { state, openPicker } = useAiConnect()
  const connected = state.status === 'connected'

  return (
    <header className="site-header">
      <a className="brand" href="#top">
        <span className="brand-mark" aria-hidden="true" />
        <span>
          Ask Ramon
          <small>AI Connect showcase</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="Primary">
        <a href="#architecture">Architecture</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#tools">Tools</a>
        <a href="#site-key">Site key</a>
      </nav>
      <div className="header-actions">
        <button type="button" className="ghost-button" onClick={connected ? onAsk : openPicker}>
          {connected ? `Connected · ${state.providerName}` : 'Connect AI'}
        </button>
        <a className="solid-button" href={PROFILE.links.portfolio} target="_blank" rel="noreferrer">
          Portfolio
        </a>
      </div>
    </header>
  )
}
