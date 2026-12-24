import { useMemo, useRef, useState } from 'react'
import { AiConnectProvider, AiChatPopup } from '@tensorpass/aiconnect-react'
import type { AiModuleHandle } from '@tensorpass/aiconnect-react'
import { createAiConnectClient } from './aiconnect/client.ts'
import { persistSiteKey, resolveSiteKey, siteKeySource } from './aiconnect/siteKey.ts'
import { portfolioTools, SYSTEM_PROMPT } from './aiconnect/tools.ts'
import { SAMPLE_PROMPTS } from './data/profile.ts'
import { Architecture } from './components/Architecture.tsx'
import { Experience } from './components/Experience.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { SiteKeyPanel } from './components/SiteKeyPanel.tsx'
import { Skills } from './components/Skills.tsx'
import { ToolExplorer } from './components/ToolExplorer.tsx'

const TOOL_LABELS = {
  search_projects: 'Searching projects',
  get_skill_matrix: 'Reading the skill matrix',
  get_case_study: 'Opening a case study',
  evaluate_role_fit: 'Scoring role fit',
}

export function App() {
  const popupRef = useRef<AiModuleHandle>(null)
  const [siteKey, setSiteKey] = useState(() => resolveSiteKey())
  const [source, setSource] = useState(() => siteKeySource())
  const [siteKeyMessage, setSiteKeyMessage] = useState('')
  const client = useMemo(() => createAiConnectClient(siteKey), [siteKey])

  const applySiteKey = (next: string) => {
    persistSiteKey(next)
    setSiteKey(resolveSiteKey())
    setSource(siteKeySource())
    setSiteKeyMessage(next.trim() ? 'Site key saved in this browser.' : 'Site key override cleared.')
  }

  const ask = (question: string) => {
    popupRef.current?.ask(question)
  }

  return (
    <AiConnectProvider key={siteKey || 'no-site-key'} client={client} locale="en">
      <div className="page">
        <Header onAsk={() => ask('Give me a concise briefing on Ramon Santos for a hiring manager.')} />
        <main>
          <Hero onAsk={ask} siteKeyReady={Boolean(siteKey)} />
          <Architecture />
          <Experience />
          <Projects onAsk={ask} />
          <Skills />
          <ToolExplorer onAsk={ask} />
          <SiteKeyPanel
            siteKey={siteKey}
            source={source}
            message={siteKeyMessage}
            onSave={applySiteKey}
            onInvalid={setSiteKeyMessage}
          />
        </main>
        <Footer />
      </div>
      <AiChatPopup
        ref={popupRef}
        system={SYSTEM_PROMPT}
        tools={portfolioTools}
        title="Ask Ramon"
        intro="Ask about projects, skills, case studies, or role fit. Answers run on your own AI account."
        placeholder="Ask about Ramon, a project, or a role"
        suggestions={[...SAMPLE_PROMPTS]}
        toolLabels={TOOL_LABELS}
        credit
        launcherLabel="Ask Ramon"
      />
    </AiConnectProvider>
  )
}
