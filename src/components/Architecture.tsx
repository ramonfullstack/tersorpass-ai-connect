const STEPS = [
  {
    title: 'Visitor connects',
    body: 'The page uses @tensorpass/aiconnect-react. The visitor connects ChatGPT, Claude, Gemini, Grok, or OpenRouter through AI Wallet, the TensorPass app, or a web sign-in.',
  },
  {
    title: 'The site holds no model keys',
    body: 'Inference runs on the visitor account. This showcase has no OpenAI, Anthropic, or Gemini API key on a server.',
  },
  {
    title: 'Tools stay in the page',
    body: 'search_projects, get_skill_matrix, get_case_study, and evaluate_role_fit run as an in-page ToolSource. The model reads structured results, then answers.',
  },
  {
    title: 'Reviewers can run tools locally',
    body: 'The Tool Explorer calls the same functions without a site key, so the matching logic can be inspected before AI Connect is configured.',
  },
]

export function Architecture() {
  return (
    <section className="section" id="architecture">
      <div className="section-heading">
        <p className="eyebrow">01 · BYO-AI architecture</p>
        <h2>Answers run on the visitor account.</h2>
        <p>
          AI Connect lets this portfolio chat without paying per answer and without storing LLM credentials.
          The public site key only identifies the site to TensorPass.
        </p>
      </div>
      <div className="card-grid four">
        {STEPS.map((step, index) => (
          <article className="card" key={step.title}>
            <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
