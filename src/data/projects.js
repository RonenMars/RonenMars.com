// Project library and case studies. The facts come from `projects` in cv.js (the content
// source of truth); this file only adds a slug, links, highlights and the case-study
// sections, each restated from those facts. Nothing here is a metric or a quote.
// A case-study section with no text is left out of the page, so missing owner input
// (`differently`) shows as an omission, never as filler.
import { projects as cvProjects } from './cv.js';

const bySlug = Object.fromEntries(cvProjects.map((p) => [p.name, p]));

/** @typedef {{ label: string; href: string }} Link */

export const projects = [
  {
    ...bySlug['Threadbase'],
    slug: 'threadbase',
    kind: 'Open source',
    year: '2026 — Present',
    role: 'Creator',
    summary:
      'An open-source (MIT) suite that streams and remote-controls live Claude Code and Codex sessions from your own machines to your phone.',
    highlights: [
      'End-to-end encrypted by default (Noise IK)',
      'Node.js streamer serving PTY sessions over WebSocket and REST',
      'React Native client on iOS, Android and web',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/RonenMars/threadbase-mobile' },
      { label: 'Live', href: 'https://threadbase.sh/' },
    ],
    art: { color: 'var(--orange)', icon: /** @type {const} */ ('terminal') },
    caseStudy: {
      problem:
        'Claude Code and Codex sessions run on your own machines. Following or steering a live session meant being at that machine.',
      build: [
        'A Node.js streamer for macOS, Linux and Windows that serves PTY sessions over WebSocket and REST.',
        'End-to-end encryption by default between a current app and streamer (Noise IK); direct connections by default, with an optional hosted relay that stays off unless you turn it on.',
        'A React Native client for iOS, Android and web with push notifications on agent prompts, full-text search and RTL localization in four languages.',
        'An Electron desktop app, plus earlier VS Code and IntelliJ clients, for browsing session history.',
      ],
      outcome:
        'Open source under MIT. iOS is in a public TestFlight beta ahead of its App Store release, and Android is in a Google Play beta open to anyone who joins the testers group.',
      differently: '',
    },
  },
  {
    ...bySlug['one-more-highlight'],
    slug: 'one-more-highlight',
    kind: 'Open source',
    year: '2026',
    role: 'Creator',
    summary:
      'A TypeScript library for multi-state text highlighting, for React or with no framework at all.',
    highlights: [
      'Layered styles per match, selected by index, range or term',
      'React, React Native, CSS Custom Highlight API and vanilla engines',
      'Accessible highlighting and keyboard match navigation',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/RonenMars/one-more-highlight' },
      { label: 'Live', href: 'https://one-more-highlight.vercel.app/' },
    ],
    art: { color: 'var(--cyan)', icon: /** @type {const} */ ('writing') },
    caseStudy: {
      problem:
        'Search results, keywords and rich text often need more than one highlight style at once, with or without React.',
      build: [
        'A <Highlight> component and a headless useHighlight hook, typed for each way of selecting matches.',
        'Rendering engines for the DOM, the CSS Custom Highlight API, React Native and plain JavaScript that share one matching pipeline.',
        'Entry points for accessible highlighting, result announcements and roving keyboard focus across matches.',
      ],
      outcome: 'Open source under MIT, published on npm with a documentation site.',
      differently: '',
    },
  },
  {
    ...bySlug['tmux-ai-necromancer'],
    slug: 'tmux-ai-necromancer',
    kind: 'Open source',
    year: '2026',
    role: 'Creator',
    summary:
      'A tmux plugin that restores AI coding agent sessions after a crash or reboot.',
    highlights: [
      'Autosaves each pane’s agent and session ID in the background',
      'Restores sessions and resumes each agent',
      'Adapters for Claude Code, Codex, Cursor Agent and Copilot CLI',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/RonenMars/tmux-ai-necromancer' },
      { label: 'Live', href: 'https://tmux-ai-necromancer.vercel.app' },
    ],
    art: { color: 'var(--green)', icon: /** @type {const} */ ('terminal') },
    caseStudy: {
      problem:
        'Repeated tmux crashes ended several live Claude Code sessions at once, with no way to get them back.',
      build: [
        'A pane watcher that pins each agent session ID as soon as the agent starts.',
        'A background autosave that snapshots every pane without touching the running agent.',
        'An idempotent restore that recreates sessions and resumes each agent, plus a terminal session viewer.',
        'One small adapter file per supported agent.',
      ],
      outcome: 'Open source under MIT, installable with the tmux plugin manager (TPM).',
      differently: '',
    },
  },
  {
    ...bySlug['Gitty'],
    slug: 'gitty',
    kind: 'Open source',
    year: '2026',
    role: 'Creator',
    summary:
      'A Swift package that wraps libgit2 with an async-first API for iOS and macOS apps.',
    highlights: [
      'Async/await API for iOS and macOS',
      'Authenticated clone and push with typed diffs',
      'Merge, rebase, stash, blame and cherry-pick',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/RonenMars/Gitty' },
      { label: 'Live', href: 'https://gittykit.dev' },
    ],
    art: { color: 'var(--orange)', icon: /** @type {const} */ ('source') },
    caseStudy: {
      problem:
        'Apps that write to real, authenticated repositories need more from a Swift Git library than reading history.',
      build: [
        'A Swift API over libgit2, distributed through Swift Package Manager.',
        'A fork of libgit2 packaged for Swift Package Manager as its one dependency.',
        'A documentation site at gittykit.dev.',
      ],
      outcome: 'Open source under MIT, with a documentation site.',
      differently: '',
    },
  },
  {
    ...bySlug['PockeDev'],
    slug: 'pockedev',
    kind: 'Mobile app',
    year: '2026',
    role: 'Creator',
    summary:
      'A native iOS code editor and Git client built with SwiftUI.',
    highlights: [
      'Multi-tab editor with syntax highlighting and in-file search',
      'Clone, commit, push, pull, diff and branch switching',
      'GitHub token stored in the iOS Keychain',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/RonenMars/pockedev' },
    ],
    art: { color: 'var(--folder)', icon: /** @type {const} */ ('phone') },
    caseStudy: {
      problem:
        'Editing a project and pushing it to GitHub from an iPhone alone.',
      build: [
        'A SwiftUI app with an MVVM structure and its own design system.',
        'A multi-tab editor on a UITextView backend, with syntax highlighting and in-file search.',
        'Git operations through Gitty, with the GitHub token stored in the iOS Keychain.',
      ],
      outcome: '',
      differently: '',
    },
  },
  {
    ...bySlug['AutoKitteh Web Platform'],
    slug: 'autokitteh-web-platform',
    kind: 'Platform',
    year: '2023 — 2026',
    role: 'Frontend Engineering Lead & Owner',
    summary:
      'The frontend of AutoKitteh, an open-source durable-execution platform where developers write workflows in plain Python.',
    highlights: [
      'Web console for projects, deployments and live session monitoring',
      'Production AI chatbot on Next.js with multi-model support and vector search',
      'VS Code extension bringing the same workflow into the editor',
    ],
    links: [{ label: 'Code', href: 'https://github.com/autokitteh/web-platform' }],
    art: { color: 'var(--folder)', icon: /** @type {const} */ ('projects') },
    caseStudy: {
      problem:
        'AutoKitteh, an open-source durable-execution platform where developers write workflows in plain Python, self-hosted or in the cloud, needed its frontend architected from scratch.',
      build: [
        'A web console for projects, code, connections, triggers, variables, deployments and live session monitoring.',
        'A production AI chatbot on Next.js with multi-model support and vector search.',
        'A VS Code extension that brings the same workflow into the editor.',
        'A Storybook design system and Zustand state, wired to Go backend services.',
      ],
      outcome:
        'Architected and owned end to end: the SaaS platform, the production AI chatbot and the VS Code extension.',
      differently: '',
    },
  },
  {
    ...bySlug['iDream'],
    slug: 'idream',
    kind: 'Mobile app',
    year: '2016 — 2019',
    role: 'Founding Full-Stack Engineer',
    summary: bySlug['iDream'].description,
    highlights: ['Concept to App Store and Google Play launch', 'React Native, Redux and Sagas stack'],
    links: [],
    art: { color: 'var(--cyan)', icon: /** @type {const} */ ('phone') },
    caseStudy: {
      problem: 'The iDream Healthy Aging app had to go from concept to App Store and Google Play launch, with no team yet in place.',
      build: [
        'Chose the React Native, Redux and Sagas stack and defined the architecture.',
        'Built the supporting Node.js backend on MongoDB Atlas, MySQL and Firebase.',
      ],
      outcome:
        'Launched on the App Store and Google Play. Carried product management and full-stack development until the team grew, then recruited its first Product Manager and a Backend Engineer.',
      differently: '',
    },
  },
];

export const projectUrl = (p) => `/projects/${p.slug}/`;
