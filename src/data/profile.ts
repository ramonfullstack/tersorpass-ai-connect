import type { Experience, Profile, Project, SkillCategory } from './types.ts'

export const PROFILE: Profile = {
  name: 'Ramon Santos',
  headline: 'Senior Full Stack / Backend / AI Engineer',
  location: 'Brazil · Remote',
  languages: ['Portuguese', 'English', 'Spanish'],
  availability: 'Open to remote Senior, Staff, and Lead engineering roles',
  summary:
    'Senior software engineer focused on backend platforms, distributed systems, enterprise integrations, and AI engineering. Core stack is C# / .NET / ASP.NET Core, with Python / FastAPI, TypeScript / Node.js / React / Next.js, SQL Server / PostgreSQL / Redis / Kafka, and AWS / Azure / GCP / Docker / Kubernetes / Terraform. Builds LLM applications with RAG, MCP, and AI agents.',
  email: 'ramonss.bque@gmail.com',
  links: {
    github: 'https://github.com/ramonfullstack',
    linkedin: 'https://www.linkedin.com/in/ramonfullstack',
    portfolio: 'https://ramonfullstack-portifolio.vercel.app/',
  },
}

export const EXPERIENCE: Experience[] = [
  {
    id: 'dgt',
    company: 'DGT — Tecnologias e Soluções',
    role: 'Technical Lead',
    period: 'Apr 2026 — Sep 2026',
    location: 'Estância Velha, RS · Remote',
    highlights: [
      'Led technical direction for mission-critical products and mentored development teams.',
      'Designed distributed architectures, REST APIs, and microservices with .NET, Go, Node.js, and TypeScript.',
      'Built integrations with RabbitMQ, Redis, and MySQL, plus CI/CD, Docker, and observability.',
    ],
    stack: ['.NET', 'C#', 'Go', 'Node.js', 'TypeScript', 'RabbitMQ', 'Redis', 'MySQL', 'Docker'],
  },
  {
    id: 'amaris',
    company: 'Amaris Consulting',
    role: 'Senior Full Stack Developer',
    period: 'Feb 2025 — Apr 2026',
    location: 'Lisbon, Portugal · Remote',
    highlights: [
      'Delivered microservices, APIs, and B2B/B2C platforms in cloud-native environments.',
      'Designed event-driven flows with Kafka, Google Pub/Sub, and RabbitMQ.',
      'Built React / Next.js frontends and large-scale data processing pipelines.',
      'Used LLMs in production engineering workflows, including MCP integrations.',
    ],
    stack: [
      'C#',
      'ASP.NET Core',
      'Python',
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'Kafka',
      'PostgreSQL',
      'SQL Server',
      'Redis',
      'AWS',
      'Azure',
      'GCP',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    id: 'microsoft',
    company: 'Microsoft',
    role: 'Full-stack Developer / Engineer',
    period: 'Mar 2023 — Feb 2025',
    location: 'United States · Remote',
    highlights: [
      'Built financial and data systems in regulated environments.',
      'Developed high-performance APIs with C#, .NET Core, Node.js, and Python.',
      'Worked across Angular and React, data pipelines, AWS, and applied AI / machine learning.',
    ],
    stack: [
      'C#',
      '.NET Core',
      'ASP.NET Web API',
      'Node.js',
      'Python',
      'Angular',
      'React',
      'SQL Server',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'Azure',
      'AWS',
      'GCP',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    id: 'magalu',
    company: 'Magalu',
    role: 'Site Reliability Engineer',
    period: 'Previous role',
    location: 'Brazil',
    highlights: [
      'SRE work focused on reliability and operation of production systems.',
    ],
    stack: ['SRE', 'Monitoring', 'MySQL', 'PostgreSQL'],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'almina-data-pipeline',
    name: 'ALMINA Data Pipeline',
    kind: 'professional',
    featured: true,
    summary:
      'Professional data engineering pipeline covering ingestion, processing, and delivery of curated data for downstream consumers.',
    problem:
      'Source systems needed a reliable path from raw ingestion to processed data that other teams could consume, without ad-hoc extracts.',
    approach: [
      'Ingest data from source systems into a controlled processing path.',
      'Apply transformation stages in Python and SQL.',
      'Deliver curated datasets to downstream consumers.',
      'Treat reliability as a first-class requirement: repeatable runs, clear stage boundaries, and automated processing.',
    ],
    outcomes: [
      'A documented ETL path from ingestion through processing to delivery.',
      'The repository is private; volume, SLA, and numeric results are not disclosed.',
    ],
    stack: ['Python', 'SQL', 'ETL', 'Data pipelines'],
    tags: ['data', 'etl', 'python', 'sql', 'reliability'],
    links: [],
    disclosure:
      'Professional project. Implementation details stay within what can be shared publicly.',
  },
  {
    id: 'oracle-flexcube-integration',
    name: 'Oracle FlexCube Integration',
    kind: 'professional',
    featured: true,
    summary:
      'Enterprise corporate system integration connecting internal platforms to Oracle FlexCube through APIs and backend services.',
    problem:
      'Core banking and operational systems needed dependable interfaces to Oracle FlexCube without coupling every consumer to the vendor platform.',
    approach: [
      'Design backend APIs that mediate between internal systems and FlexCube.',
      'Keep integration contracts explicit so callers do not depend on vendor internals.',
      'Support operational monitoring of the integrated flows.',
    ],
    outcomes: [
      'Enterprise integration surface for FlexCube-backed operations.',
      'Public write-ups describe APIs and backend integration work; numeric results are not disclosed.',
    ],
    stack: ['APIs', 'Backend', 'C#', 'ASP.NET', 'SQL Server', 'Oracle FlexCube'],
    tags: ['integration', 'enterprise', 'apis', 'backend', 'flexcube'],
    links: [
      {
        label: 'Portfolio',
        href: 'https://ramonfullstack-portifolio.vercel.app/',
      },
    ],
    disclosure:
      'Professional integration work. Stack notes stay at the level already published on the portfolio.',
  },
  {
    id: 'go-resilient-gateway',
    name: 'Go Resilient Gateway',
    kind: 'open-source',
    featured: true,
    summary:
      'HTTP gateway in Go using only the standard library: retries with exponential backoff and full jitter, circuit breaker, idempotency keys, rate limiting, and Prometheus metrics.',
    problem:
      'Outbound HTTP calls fail in partial, bursty ways. Callers need bounded retries and isolation without pulling a heavy framework.',
    approach: [
      'Implement retries with exponential backoff and full jitter.',
      'Trip a circuit breaker when a dependency stays unhealthy.',
      'Honor idempotency keys and apply rate limits.',
      'Expose Prometheus metrics for operations.',
    ],
    outcomes: [
      'Public demo and source for a small, inspectable resilience gateway.',
    ],
    stack: ['Go', 'Docker', 'Prometheus'],
    tags: ['go', 'resilience', 'gateway', 'observability'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ramonfullstack/go-resilient-gateway',
      },
    ],
    disclosure: 'Public personal project.',
  },
  {
    id: 'ai-enterprise-hub',
    name: 'AI Enterprise Hub',
    kind: 'personal',
    featured: true,
    summary:
      'Personal FastAPI backend for a multi-tenant AI platform with agent orchestration, RAG, MCP integration, and observability.',
    problem:
      'Enterprise AI features need tenancy, retrieval, tool protocols, and operational visibility in one backend.',
    approach: [
      'Hexagonal FastAPI service with multi-tenancy.',
      'RAG retrieval and MCP tool integration.',
      'Agent orchestration with observability hooks.',
    ],
    outcomes: [
      'Public repository demonstrating the architecture of an AI backend.',
    ],
    stack: ['Python', 'FastAPI', 'RAG', 'MCP', 'Docker'],
    tags: ['ai', 'rag', 'mcp', 'fastapi', 'python'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ramonfullstack/projeto_ia_full',
      },
    ],
    disclosure: 'Personal project. Treat it as an architecture lab, not a production SLA claim.',
  },
  {
    id: 'qa-production-lab',
    name: 'QA Production Lab',
    kind: 'personal',
    featured: false,
    summary:
      'Published console for following AI agent runs, RAG, and observability. Currently a demo: disconnected API, deterministic baselines, lexical retrieval, and no LLM provider configured.',
    problem:
      'Reviewers need a visible console for agent traces and RAG without overstating production readiness.',
    approach: [
      'Ship a public console with an explicit demo mode.',
      'Keep retrieval lexical through a development adapter.',
      'Leave the LLM provider unconfigured rather than implying a live backend.',
    ],
    outcomes: [
      'Honest demo of the console surface, with the current limitations stated on the portfolio.',
    ],
    stack: ['RAG', 'Agents', 'Observability'],
    tags: ['ai', 'rag', 'agents', 'observability'],
    links: [
      {
        label: 'Live console',
        href: 'https://agentic-ai-production-lab.vercel.app/',
      },
    ],
    disclosure:
      'Demo mode. The portfolio states that the API is disconnected and no LLM provider is configured.',
  },
  {
    id: 'etl-data',
    name: 'ETL Data',
    kind: 'open-source',
    featured: false,
    summary:
      'C# / .NET ETL pipeline that extracts data from a REST API and loads it into a database with Entity Framework.',
    problem:
      'A small, readable example of extract-transform-load from an HTTP API into a relational store.',
    approach: [
      'Extract posts and related resources from a public REST API.',
      'Map payloads into domain entities.',
      'Persist with Entity Framework.',
    ],
    outcomes: ['Public repository with the pipeline source.'],
    stack: ['C#', '.NET', 'Entity Framework', 'REST'],
    tags: ['etl', 'csharp', 'dotnet', 'sql'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ramonfullstack/ETLData',
      },
    ],
    disclosure: 'Public study project.',
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend',
    summary: 'APIs, services, and enterprise backends.',
    skills: [
      { name: 'C#', aliases: ['csharp', 'c sharp', 'dotnet csharp'], evidence: ['microsoft', 'amaris', 'etl-data'] },
      { name: '.NET', aliases: ['dotnet', 'dot net', '.net core', 'net core'], evidence: ['microsoft', 'amaris', 'dgt'] },
      { name: 'ASP.NET Core', aliases: ['asp.net', 'aspnet', 'asp.net core', 'aspnet core'], evidence: ['amaris', 'microsoft'] },
      { name: 'Python', aliases: ['python3'], evidence: ['almina-data-pipeline', 'ai-enterprise-hub', 'microsoft'] },
      { name: 'FastAPI', aliases: ['fast api'], evidence: ['ai-enterprise-hub'] },
      { name: 'Node.js', aliases: ['node', 'nodejs'], evidence: ['microsoft', 'amaris', 'dgt'] },
      { name: 'TypeScript', aliases: ['ts'], evidence: ['amaris', 'dgt', 'microsoft'] },
      { name: 'Go', aliases: ['golang'], evidence: ['go-resilient-gateway', 'dgt'] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Product UI when the work needs an end-to-end delivery.',
    skills: [
      { name: 'React', aliases: ['react.js', 'reactjs'], evidence: ['amaris', 'microsoft'] },
      { name: 'Next.js', aliases: ['nextjs', 'next'], evidence: ['amaris', 'microsoft'] },
      { name: 'Angular', aliases: [], evidence: ['microsoft'] },
    ],
  },
  {
    id: 'data',
    label: 'Data & messaging',
    summary: 'Relational stores, caches, and event backbones.',
    skills: [
      { name: 'SQL Server', aliases: ['mssql', 'sqlserver', 'microsoft sql server'], evidence: ['microsoft', 'oracle-flexcube-integration'] },
      { name: 'PostgreSQL', aliases: ['postgres', 'psql'], evidence: ['microsoft', 'amaris'] },
      { name: 'Redis', aliases: [], evidence: ['microsoft', 'amaris', 'dgt'] },
      { name: 'Kafka', aliases: ['apache kafka'], evidence: ['microsoft', 'amaris'] },
      { name: 'SQL', aliases: ['relational sql'], evidence: ['almina-data-pipeline', 'etl-data'] },
      { name: 'RabbitMQ', aliases: ['rabbit mq'], evidence: ['amaris', 'dgt', 'microsoft'] },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & platform',
    summary: 'Multi-cloud delivery, containers, and infrastructure as code.',
    skills: [
      { name: 'AWS', aliases: ['amazon web services'], evidence: ['microsoft', 'amaris'] },
      { name: 'Azure', aliases: ['microsoft azure'], evidence: ['microsoft', 'amaris'] },
      { name: 'GCP', aliases: ['google cloud', 'google cloud platform'], evidence: ['microsoft', 'amaris'] },
      { name: 'Docker', aliases: ['containers'], evidence: ['microsoft', 'amaris', 'go-resilient-gateway'] },
      { name: 'Kubernetes', aliases: ['k8s', 'eks', 'gke', 'aks'], evidence: ['microsoft', 'amaris'] },
      { name: 'Terraform', aliases: ['iac', 'infrastructure as code'], evidence: ['amaris'] },
    ],
  },
  {
    id: 'ai',
    label: 'AI engineering',
    summary: 'LLM applications with retrieval, tools, and agents.',
    skills: [
      { name: 'LLMs', aliases: ['llm', 'large language models', 'generative ai'], evidence: ['amaris', 'ai-enterprise-hub'] },
      { name: 'RAG', aliases: ['retrieval augmented generation', 'retrieval-augmented generation'], evidence: ['ai-enterprise-hub', 'qa-production-lab'] },
      { name: 'MCP', aliases: ['model context protocol'], evidence: ['amaris', 'ai-enterprise-hub'] },
      { name: 'AI agents', aliases: ['agents', 'ai agent', 'agentic'], evidence: ['ai-enterprise-hub', 'qa-production-lab'] },
    ],
  },
  {
    id: 'practices',
    label: 'Practices',
    summary: 'How the systems are designed and operated.',
    skills: [
      { name: 'Microservices', aliases: ['distributed systems'], evidence: ['amaris', 'dgt'] },
      { name: 'Clean Architecture', aliases: ['clean architecture'], evidence: ['microsoft'] },
      { name: 'CI/CD', aliases: ['cicd', 'continuous delivery'], evidence: ['microsoft', 'amaris', 'dgt'] },
      { name: 'Observability', aliases: ['monitoring', 'prometheus', 'grafana'], evidence: ['microsoft', 'go-resilient-gateway'] },
    ],
  },
]

export const SAMPLE_PROMPTS = [
  'Which of Ramon\'s projects show data pipeline work?',
  'Show Ramon\'s skill matrix for AI engineering.',
  'Walk me through the Oracle FlexCube integration case study.',
  'Evaluate fit for a Senior Backend role requiring C#, Kafka, PostgreSQL, and Kubernetes.',
] as const
