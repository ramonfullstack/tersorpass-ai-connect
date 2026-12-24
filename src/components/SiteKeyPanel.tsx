import { useState } from 'react'
import type { FormEvent } from 'react'
import { isSiteKey, type SiteKeySource } from '../aiconnect/siteKey.ts'

interface SiteKeyPanelProps {
  siteKey: string
  source: SiteKeySource
  message: string
  onSave: (value: string) => void
  onInvalid: (message: string) => void
}

export function SiteKeyPanel({ siteKey, source, message, onSave, onInvalid }: SiteKeyPanelProps) {
  const [draft, setDraft] = useState(siteKey)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next = draft.trim()
    if (next && !isSiteKey(next)) {
      onInvalid('A TensorPass site key starts with tpk_ and contains only letters and numbers after the prefix.')
      return
    }
    onSave(next)
  }

  return (
    <section className="section" id="site-key">
      <div className="section-heading">
        <p className="eyebrow">06 · Site key</p>
        <h2>Configure the public TensorPass site key.</h2>
        <p>
          The key is public and starts with <code>tpk_</code>. It turns on free answers, Sign in with
          TensorPass, Explore listing, and the TensorPass connector. It grants no model access by itself.
        </p>
      </div>
      <div className="card site-key-card">
        <p>
          Current source: <strong>{source}</strong>
          {siteKey ? ` · ${siteKey.slice(0, 8)}…` : ' · none configured'}
        </p>
        <form onSubmit={submit} className="site-key-form">
          <label>
            Override in this browser
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="tpk_..."
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <div className="card-actions">
            <button type="submit" className="solid-button">
              Save key
            </button>
            <button
              type="button"
              className="ghost-button"
              onClick={() => {
                setDraft('')
                onSave('')
              }}
            >
              Clear override
            </button>
          </div>
        </form>
        {message ? <p className="muted">{message}</p> : null}
        <ol className="setup-steps">
          <li>
            Create a key with <code>npx @tensorpass/aiconnect site-key &lt;domain&gt;</code> or at{' '}
            <a href="https://plan.tensorpass.app/sites" target="_blank" rel="noreferrer">
              plan.tensorpass.app/sites
            </a>
            .
          </li>
          <li>
            Put it in <code>.env.local</code> as <code>VITE_TENSORPASS_SITE_KEY=tpk_...</code>, or paste it
            above. The UI override is stored in localStorage and wins over the env value.
          </li>
          <li>
            For production, set the same variable in Vercel and publish{' '}
            <code>tensorpass-key=&lt;key&gt;</code> at <code>/.well-known/tensorpass-site.txt</code>.
          </li>
        </ol>
      </div>
    </section>
  )
}
