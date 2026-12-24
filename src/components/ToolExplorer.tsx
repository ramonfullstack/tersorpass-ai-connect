import { useMemo, useState } from 'react'
import { SAMPLE_PROMPTS } from '../data/profile.ts'
import { SAMPLE_TOOL_ARGS, TOOL_DEFINITIONS, runPortfolioTool } from '../aiconnect/tools.ts'

interface ToolExplorerProps {
  onAsk: (question: string) => void
}

export function ToolExplorer({ onAsk }: ToolExplorerProps) {
  const [selected, setSelected] = useState(TOOL_DEFINITIONS[0]?.name ?? 'search_projects')
  const selectedTool = TOOL_DEFINITIONS.find((tool) => tool.name === selected) ?? TOOL_DEFINITIONS[0]
  const [argsText, setArgsText] = useState(() =>
    JSON.stringify(SAMPLE_TOOL_ARGS[selected] ?? {}, null, 2),
  )
  const [result, setResult] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [busy, setBusy] = useState(false)

  const schema = useMemo(
    () => JSON.stringify(selectedTool?.inputSchema ?? {}, null, 2),
    [selectedTool],
  )

  const chooseTool = (name: string) => {
    setSelected(name)
    setArgsText(JSON.stringify(SAMPLE_TOOL_ARGS[name] ?? {}, null, 2))
    setResult('')
    setError('')
  }

  const run = async () => {
    setBusy(true)
    setError('')
    try {
      const parsed = JSON.parse(argsText) as unknown
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Arguments must be a JSON object.')
      }
      const output = await runPortfolioTool(selected, parsed as Record<string, unknown>)
      setResult(output)
    } catch (caught) {
      setResult('')
      setError(caught instanceof Error ? caught.message : 'Tool run failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="section" id="tools">
      <div className="section-heading">
        <p className="eyebrow">05 · Tool explorer</p>
        <h2>Registered AI Connect tools, schemas, and a local runner.</h2>
        <p>
          These are the same <code>ToolSource</code> definitions the visitor model calls. The runner
          executes them in the browser with no site key.
        </p>
      </div>

      <div className="prompt-row">
        {SAMPLE_PROMPTS.map((prompt) => (
          <button type="button" className="prompt-chip" key={prompt} onClick={() => onAsk(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      <div className="tool-layout">
        <aside className="tool-list" aria-label="Registered tools">
          {TOOL_DEFINITIONS.map((tool) => (
            <button
              type="button"
              key={tool.name}
              className={tool.name === selected ? 'tool-item active' : 'tool-item'}
              onClick={() => chooseTool(tool.name)}
            >
              <strong>{tool.name}</strong>
              <span>{tool.description}</span>
            </button>
          ))}
        </aside>

        <div className="tool-detail">
          <h3>{selectedTool?.title ?? selected}</h3>
          <p>{selectedTool?.description}</p>
          <label>
            Input schema
            <pre>{schema}</pre>
          </label>
          <label>
            Arguments
            <textarea
              value={argsText}
              onChange={(event) => setArgsText(event.target.value)}
              spellCheck={false}
              rows={8}
            />
          </label>
          <button type="button" className="solid-button" onClick={() => void run()} disabled={busy}>
            {busy ? 'Running…' : 'Run tool locally'}
          </button>
          {error ? <p className="error-text">{error}</p> : null}
          {result ? (
            <label>
              Result
              <pre>{result}</pre>
            </label>
          ) : null}
        </div>
      </div>
    </section>
  )
}
