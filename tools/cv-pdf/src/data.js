// Content for the CV PDF. Contact, headline, profile, roles and education come from
// the website's src/data/cv.js, so a change there reaches the PDF on the next export.
// The open-source line, community links and skills grouping are PDF-only wording.
import { contact, identity, summary, jobs, education } from '../../../src/data/cv.js';

// The PDF writes ranges with an en dash; the website uses an em dash.
const dash = (s) => s.replace(' — ', ' – ');

export default {
  ...contact,
  headline: identity.headline,
  tagline: identity.tagline,
  profile: summary.join(' '),
  jobs: jobs.map((j) => ({ ...j, dates: dash(j.dates) })),
  openSource: {
    name: 'Threadbase',
    url: 'https://github.com/RonenMars/threadbase-mobile',
    description:
      '2026 – present · Streams and remote-controls live Claude Code and Codex sessions across React Native, Electron, VS Code and IntelliJ clients on an encrypted Node.js server.',
  },
  community: {
    talks: [
      { href: 'https://www.youtube.com/watch?v=wkJ-RBps0xs', label: 'A Story of a Reference' },
      { href: 'https://www.youtube.com/watch?v=P7DJIr0v8Jo&t=40', label: 'React IL Meetup Talk' },
    ],
    article: {
      href: 'https://medium.com/bigpanda-engineering/how-to-deal-with-performance-issues-in-js-deconstruction-ae6d8bcbb534',
      label: 'JS Performance',
    },
    summary:
      'Speaker at React IL and frontend engineering meetups on React architecture, AI integration and web performance.',
      writing: 'Published frontend architecture and JS performance deep-dives on Medium (BigPanda Engineering)',
  },
  skills: [
    ['Languages & Frameworks', 'TypeScript • JavaScript • React • Next.js • React Native • Vue.js • Vite • AngularJS'],
    ['Frontend Architecture', 'Design Systems • Design Tokens • Component Libraries • Storybook • Tailwind CSS • State Management (Zustand, Redux) • Monorepo • Web Performance • Accessibility • i18n • Real-time UI • IDE Extensions (VS Code, IntelliJ)'],
    ['AI-Native Development', 'Claude Code • Cursor • OpenAI Codex • MCP • Agentic Workflows • AI Agents • LLMs • RAG • Prompt Engineering'],
    ['Testing & Quality', 'Playwright • Cypress • Jest • React Testing Library • E2E Testing • CI/CD'],
    ['Backend', 'Node.js • Next.js • Go • Python • SQL • GraphQL • PostgreSQL • MongoDB • Redis • WebSockets • Kafka • NestJS'],
    ['Infrastructure & DevOps', 'AWS • Docker • Kubernetes • GitHub Actions • Linux • App Store • Google Play • npm'],
  ],
  education: { ...education, dates: dash(education.dates) },
};
