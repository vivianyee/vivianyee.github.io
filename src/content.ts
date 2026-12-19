// All of the site's text lives here. Edit this file to update the portfolio.
import type { IconName } from './Icon'

export const profile = {
  name: 'Vivian Yee',
  tagline: 'Software Engineer & Cozy Gamer',
  location: 'New York, NY',
  education: {
    degree: 'B.S. in Computer Science and Applied Mathematics & Statistics',
    school: 'Stony Brook University',
  },
  about:
    'I’m a software engineer in New York who likes building software that makes someone’s day a bit easier. I’m currently at Bubble, improving how its AI agent builds native mobile apps. Before that I worked across React, Angular and TypeScript on revenue features, partner portals and the testing and CI pipelines that keep them shipping.',
  hobbies:
    'Away from the keyboard, I’m usually playing a cozy game, looking for the first spring blooms, or trying to keep another houseplant alive.',
  favorites: [
    { icon: 'game', text: 'Cozy and co-op games' },
    { icon: 'flower', text: 'Cherry blossom walks' },
    { icon: 'code', text: 'Small creative coding projects' },
  ] as { icon: IconName; text: string }[],
  skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'CircleCI', 'AWS'],
  links: [
    { label: 'Resume', href: '/vivian-resume.pdf' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivian-yee/' },
    { label: 'GitHub', href: 'https://github.com/vivianyee' },
    { label: 'Email', href: 'mailto:vivianyee888@gmail.com' },
  ],
}

type Quest = {
  role: string
  company: string
  time: string
  type: string
  icon: IconName
  colors: string
  details: string
  skills: readonly string[]
}

export const quests: readonly Quest[] = [
  {
    role: 'Software Engineer',
    company: 'Bubble',
    time: 'Jul 2025 – Present',
    type: 'CURRENT QUEST',
    icon: 'sword',
    colors: 'bg-[#f9dce9] text-[#a92e63] border-[#ecc0d4]',
    details:
      'Shaping how the Bubble AI agent generates native mobile apps: running spikes that settle open questions about converting web apps to mobile, building the AI service’s prompts and LangChain stack, and defining how its output is measured with Braintrust evals. On mobile performance, added safety limits on builder content, cut cold starts by over 4 seconds, fixed the largest iOS hang clusters and resolved Android out-of-memory crashes affecting 220 users a month. Also cut 2.5 minutes from the test suite by tracking pipeline timings in Honeycomb and reducing flaky behavioral tests, and improve developer experience with skills that streamline other engineers’ work and Claude Tag in channels, which opens PRs as soon as bug reports come in.',
    skills: ['LangChain', 'Braintrust', 'iOS', 'Android', 'Honeycomb'],
  },
  {
    role: 'Software Engineer II',
    company: 'Teachable',
    time: 'Apr 2024 – Jul 2025',
    type: 'COMPLETED',
    icon: 'cube',
    colors: 'bg-[#f0e3f7] text-[#79508f] border-[#e4cde9]',
    details:
      'Worked in the Growth Revenue pod on monetization. Built a React and TypeScript paywall for automatic video subtitles that brought in $60,000 in its first quarter, and a feature that stops churned users from selling their courses, which raised paid-plan reactivations by 12%. Also helped rebuild pricing and packaging infrastructure and move legacy code into a new Angular and React micro-frontend.',
    skills: ['React', 'TypeScript', 'Angular'],
  },
  {
    role: 'Software Engineer',
    company: 'Rocket Mortgage',
    time: 'Jun 2022 – Aug 2023',
    type: 'COMPLETED',
    icon: 'code',
    colors: 'bg-[#f7e9dc] text-[#875239] border-[#ecd5c2]',
    details:
      'Built three Angular web components for the partner portal homepage, showing loans, account executives and company announcements. Covered them with Jasmine unit tests and Cypress end-to-end tests, and added Angular builds to a CircleCI pipeline. Also developed a WordPress-backed microsite used by thousands of people daily and helped grow RocketProTPO’s monthly traffic by 68,000 visitors.',
    skills: ['Angular', 'TypeScript', 'Cypress', 'CircleCI', 'WordPress'],
  },
]

type Project = {
  title: string
  icon: IconName
  time?: string
  text: string
  tools: string
  link?: { label: string; href: string }
}

export const projects: readonly Project[] = [
  {
    title: 'Online Board Game',
    icon: 'game',
    time: 'Sep 2023 – Present',
    text: 'A web board game for friends to play together online. Webhooks keep every player’s board in sync in real time, and PostgreSQL with Prisma stores game state and players.',
    tools: 'Next.js · React · Node.js · PostgreSQL · Prisma',
  },
  {
    title: 'SWE-VMY',
    icon: 'flower',
    text: 'This portfolio: a pixel-art start menu with a cherry blossom tree drawn entirely in SVG, keyboard navigation and a petal to collect.',
    tools: 'React · TypeScript · Tailwind CSS · Vite',
    link: { label: 'View source', href: 'https://github.com/vivianyee/vivianyee.github.io' },
  },
]
