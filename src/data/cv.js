// Real CV content, ported from ../react-cv/src/cv/data.frontend-upgraded.js
// (same career facts, reshaped for the console-landing layout).

// Whole years since the first job (Dec 2016, CDI-Negev), counted from its start month.
// Evaluated at build time, so the number moves up on the first deploy after the anniversary.
const careerStart = { year: 2016, month: 12 };
const now = new Date();
export const yearsOfExperience = Math.floor(
  ((now.getFullYear() - careerStart.year) * 12 + (now.getMonth() + 1 - careerStart.month)) / 12,
);

export const contact = {
  name: 'Ronen Mars',
  location: 'Rishon LeZion, Israel',
  email: 'ronenmars@gmail.com',
  phone: '050-582-2445',
  phoneHref: '+9720505822445',
  linkedin: 'linkedin.com/in/ronen-mars',
  github: 'github.com/RonenMars',
};

export const identity = {
  role: `SENIOR SOFTWARE ENGINEER · ${yearsOfExperience}+ YRS`,
  headline: 'AI-Native, Frontend-Oriented Full-Stack',
  tagline:
    "Builds the frontend layer of AI-native products - architecture, design systems and product UI - and maintains open-source developer tooling running on iOS, Android, web, desktop and IDE clients.",
};

export const summary = [
  `Senior Frontend Engineer with ${yearsOfExperience}+ years owning frontend architecture, design systems and component platforms - from greenfield products to enterprise-scale modernization. React and TypeScript at the core, backed by production reach into Node.js, Go and PostgreSQL when a feature needs the whole stack.`,
  'A record of setting technical direction, hiring and mentoring engineers, and shipping to production. Believes in engineering as a craft - documentation standards, developer experience and integrating AI workflows to accelerate delivery.',
];

export const stack = [
  {
    label: 'FRONTEND',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Zustand', 'Vite', 'React Native'],
  },
  {
    label: 'BACKEND / AI',
    items: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'LLM Orchestration', 'RAG', 'MCP'],
  },
  {
    label: 'PLATFORM',
    items: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Vercel', 'Claude Code'],
  },
  {
    label: 'TESTING & QUALITY',
    items: ['Playwright', 'Cypress', 'Jest', 'React Testing Library'],
  },
  {
    label: 'PREVIOUSLY',
    items: ['AngularJS', 'PHP', 'jQuery', 'Java'],
    muted: true,
  },
];

export const jobs = [
  {
    dates: 'Aug 2026 — Present',
    company: 'Port.io',
    companyUrl: null,
    title: 'Senior Full-Stack Engineer',
    bullets: [
      "Frontend-oriented full-stack engineer on the team behind Port Workflows, the governed automation layer of Port's AI-native developer platform - taking features end to end across self-service actions, event-driven automation and workflows exposed to AI agents as MCP tools.",
    ],
  },
  {
    dates: 'Nov 2023 — Feb 2026',
    company: 'AutoKitteh',
    companyUrl: 'https://github.com/autokitteh/web-platform',
    title: 'Frontend Engineering Lead & Owner',
    bullets: [
      "Owned the company's entire frontend ecosystem - SaaS platform, production AI chatbot and VS Code extension - from architecture and technical direction through delivery, quality and developer experience.",
      'Architected the frontend from scratch in React, TypeScript, Vite, Zustand, Tailwind and Storybook, establishing the design system, state management patterns, E2E strategy and CI/CD workflows.',
      'Built the AI surface on Go backend services - LLM orchestration, RAG context retrieval and structured outputs wired into the UI.',
    ],
  },
  {
    dates: 'Jul 2022 — Aug 2023',
    company: 'Obligo',
    companyUrl: null,
    title: 'Senior Full-Stack Engineer',
    bullets: [
      'Drove product features end to end across micro-applications in Vue 2/3, TypeScript, Vuex and Storybook, planning design and architecture together with UI/UX and Product.',
      "Redesigned and shipped the customer onboarding experience, one of the platform's most important user journeys, backed by Cypress E2E coverage.",
      'Backed those interfaces with the services they needed - Node.js, GraphQL resolvers, PostgreSQL, Redis, RabbitMQ and AWS.',
    ],
  },
  {
    dates: 'Sep 2019 — Jul 2022',
    company: 'BigPanda',
    companyUrl: null,
    title: 'Senior Software Engineer',
    bullets: [
      'Drove major parts of the AngularJS-to-React modernization of a large-scale enterprise platform.',
      'Scaled the shared component library with Storybook and raised E2E coverage with Cypress across teams.',
      'Shipped WebSocket-powered real-time UI channels, backed by Node.js microservices on Kafka, MongoDB and AWS.',
    ],
  },
  {
    dates: 'Dec 2016 — Aug 2019',
    company: 'CDI-Negev',
    companyUrl: null,
    title: 'Founding Full-Stack Engineer',
    bullets: [
      'Took the iDream Healthy Aging app from concept to App Store and Google Play launch - chose the React Native, Redux and Sagas stack, defined the architecture.',
      'Built the supporting Node.js backend on MongoDB Atlas, MySQL and Firebase.',
      "Carried product management and full-stack development single-handedly until the team grew - screened and recruited the company's first Product Manager, then a Backend Engineer.",
    ],
  },
];

export const projects = [
  {
    tag: 'OPEN SOURCE · 2026 — Present',
    name: 'Threadbase',
    description:
      'Creator of an open-source (MIT) suite that streams and remote-controls live Claude Code and Codex sessions from your own machines to your phone. A Node.js streamer for macOS, Linux and Windows serves PTY sessions over WebSocket and REST, end-to-end encrypted by default between a current app and streamer (Noise IK), direct by default with an optional hosted relay that is off unless you turn it on. The React Native client (iOS, Android, web) adds push on agent prompts, full-text search and RTL localization in four languages; an Electron desktop app and earlier VS Code and IntelliJ clients browse session history. iOS in a public TestFlight beta ahead of its App Store release; Android in a Google Play beta open to anyone who joins the testers group.',
    tech: ['React Native', 'Electron', 'Node.js', 'WebSockets', 'Kotlin'],
    href: 'https://github.com/RonenMars/threadbase-mobile',
  },
  {
    tag: 'OPEN SOURCE · 2026',
    name: 'one-more-highlight',
    description:
      'An open-source (MIT) TypeScript library for multi-state substring highlighting, published on npm. It covers React, React Native, the CSS Custom Highlight API and a framework-free entry, with separate accessibility and keyboard-navigation helpers.',
    tech: ['TypeScript', 'React', 'React Native', 'CSS Custom Highlight API'],
    href: 'https://github.com/RonenMars/one-more-highlight',
  },
  {
    tag: 'OPEN SOURCE · 2026',
    name: 'tmux-ai-necromancer',
    description:
      'An open-source (MIT) tmux plugin that snapshots running AI coding agent sessions on a timer and resumes them after a crash, reboot or tmux server kill. Claude Code, Codex, Cursor Agent and GitHub Copilot CLI are supported, each through a small adapter.',
    tech: ['Shell', 'tmux', 'Claude Code', 'Codex'],
    href: 'https://github.com/RonenMars/tmux-ai-necromancer',
  },
  {
    tag: 'OPEN SOURCE · 2026',
    name: 'Gitty',
    description:
      'An open-source (MIT) Swift package that wraps libgit2 with an idiomatic, async-first API for iOS and macOS apps working with authenticated repositories.',
    tech: ['Swift', 'libgit2', 'Swift Package Manager'],
    href: 'https://github.com/RonenMars/Gitty',
  },
  {
    tag: 'IOS APP · 2026',
    name: 'PockeDev',
    description:
      'A native iOS code editor and Git client built with SwiftUI: edit files, manage projects, and commit and push to GitHub from an iPhone. Git operations run on Gitty.',
    tech: ['Swift', 'SwiftUI', 'UIKit', 'Gitty'],
    href: 'https://github.com/RonenMars/pockedev',
  },
  {
    tag: 'PLATFORM',
    name: 'AutoKitteh Web Platform',
    description:
      'The frontend of AutoKitteh, an open-source durable-execution platform where developers write workflows in plain Python, self-hosted or in the cloud. Architected and owned end to end: the web console for projects, code, connections, triggers, variables, deployments and live session monitoring; a production AI chatbot on Next.js with multi-model support and vector search; and a VS Code extension that brings the same workflow into the editor. Built on a Storybook design system and Zustand state, wired to Go backend services.',
    tech: ['React', 'TypeScript', 'Zustand', 'Next.js', 'Storybook', 'Go'],
    href: 'https://github.com/autokitteh/web-platform',
  },
  {
    tag: 'MOBILE APP',
    name: 'iDream',
    description:
      'A Healthy Aging companion app taken from concept to App Store and Google Play launch as founding engineer.',
    tech: ['React Native', 'Redux', 'Sagas'],
    href: null,
  },
];

export const writing = {
  kicker: 'TECHNICAL ARTICLE',
  title: 'How to Deal with Performance Issues in JS',
  description:
    'A pragmatic guide for senior engineers on profiling React applications, identifying bottleneck patterns, and utilizing browser APIs for smoother interactions.',
  href: 'https://medium.com/bigpanda-engineering/how-to-deal-with-performance-issues-in-js-deconstruction-ae6d8bcbb534',
};

export const talks = [
  { href: 'https://www.youtube.com/watch?v=wkJ-RBps0xs', label: 'A Story of a Reference', videoId: 'wkJ-RBps0xs' },
  { href: 'https://www.youtube.com/watch?v=P7DJIr0v8Jo&t=40', label: 'React IL Meetup Talk', videoId: 'P7DJIr0v8Jo' },
];

export const education = {
  degree: 'B.Sc. Software Engineering',
  school: 'Sami Shamoon College of Engineering',
  dates: '2012 — 2016',
};

/**
 * Off-hours interests, shown as tags under About's System Properties. The owner fills
 * this in; while it is empty the row is left out.
 * @type {string[]}
 */
export const offHours = [];

/**
 * Upstream contributions, shown as the `git log` panel in Open source. While it is empty
 * the panel is left out. `sha` is the short hash.
 * @type {{ sha: string; project: string; summary: string; href: string }[]}
 */
export const upstream = [
  {
    sha: '56ea3bc',
    project: 'todoist/todoist-mcp',
    summary: 'add filter management tools (find, add, update, delete)',
    href: 'https://github.com/todoist/todoist-mcp/pull/357',
  },
  {
    sha: '7ef0a8e',
    project: 'StanMarek/ghost-complete',
    summary: 'scope the shell init block to the Ghostty terminal',
    href: 'https://github.com/StanMarek/ghost-complete/pull/15',
  },
];
