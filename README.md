# Ask Ramon — AI Connect Portfolio & Tool-Calling Showcase

Open-source portfolio chat for **Ramon Santos** (Senior Full Stack / Backend / AI Engineer). Visitors ask questions with **their own** ChatGPT, Claude, Gemini, Grok, or OpenRouter account through [TensorPass AI Connect](https://github.com/tensorpass/aiconnect). The site pays nothing per answer and holds **no LLM API keys**.

- GitHub: [ramonfullstack](https://github.com/ramonfullstack)
- LinkedIn: [ramonfullstack](https://www.linkedin.com/in/ramonfullstack)
- Portfolio: [ramonfullstack-portifolio.vercel.app](https://ramonfullstack-portifolio.vercel.app/)

## What this showcases

- React 19 + TypeScript + Vite
- `@tensorpass/aiconnect` 0.1.27 and `@tensorpass/aiconnect-react` 0.1.27
- `AiConnectProvider`, `AiChatPopup`, and `useAiConnect`
- In-page `ToolSource` tools (no MCP server required):
  - `search_projects`
  - `get_skill_matrix`
  - `get_case_study`
  - `evaluate_role_fit`
- A local tool runner so reviewers can execute those tools before configuring a site key

## How AI Connect is integrated

1. The page builds one `AiConnect` client with the public site key.
2. `AiConnectProvider` owns the connect window.
3. `AiChatPopup` runs the conversation on the visitor account and calls `portfolioTools`.
4. Each tool returns JSON. The model reads that JSON and answers. Matching logic lives in `src/lib/` and is covered by Vitest.

```tsx
import { AiConnect } from '@tensorpass/aiconnect'
import { AiConnectProvider, AiChatPopup } from '@tensorpass/aiconnect-react'
import '@tensorpass/aiconnect-react/styles.css'
import { portfolioTools, SYSTEM_PROMPT } from './aiconnect/tools'

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
  signInCallback: '/callback.html',
})

<AiConnectProvider client={client}>
  <AiChatPopup system={SYSTEM_PROMPT} tools={portfolioTools} credit />
</AiConnectProvider>
```

`callback.html` finishes OpenRouter / TensorPass web sign-in with `finishSignIn()` from `@tensorpass/aiconnect/callback`.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). AI Wallet works on `localhost`.

Quality checks:

```bash
npx tsc --noEmit -p tsconfig.app.json
npm test
npm run build
```

## Site key

Every AI Connect site needs a **public** TensorPass site key (`tpk_...`). It enables free answers, Sign in with TensorPass, Explore, and the TensorPass connector. It is not a secret model key.

Create one:

```bash
npx @tensorpass/aiconnect site-key localhost
```

Or use [https://plan.tensorpass.app/sites](https://plan.tensorpass.app/sites).

Then either:

- set `VITE_TENSORPASS_SITE_KEY=tpk_...` in `.env.local`, or
- paste the key into the **Site key** panel in the UI (stored in `localStorage`, overrides the env value).

Without a key, the portfolio and local tool runner still work. The SDK writes a console warning, and free answers / TensorPass sign-in stay off.

## Deploy on Vercel

This repo includes `vercel.json`.

1. Import the GitHub repository in Vercel.
2. Set `VITE_TENSORPASS_SITE_KEY` in the project environment.
3. Deploy. After the domain is live, create a site key for that domain and publish `tensorpass-key=<key>` at `/.well-known/tensorpass-site.txt`.

## Profile notes

Featured professional references:

- **ALMINA Data Pipeline** — Python, SQL, automated high-reliability data processing
- **Oracle FlexCube Integration** — enterprise corporate system integration, APIs, backend

Experience highlighted here includes Amaris Consulting and previously Microsoft. Private volume, SLA, and undisclosed implementation details are omitted on purpose.

## License

MIT. TensorPass, AI Connect, and AI Wallet names and marks belong to TensorPass.
