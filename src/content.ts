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
  details: readonly string[]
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
    details: [
      'Shape how the Bubble AI agent builds native mobile apps, from prompts and LangChain to Braintrust evals.',
      'Cut mobile cold starts by over 4 seconds and fixed the top iOS hangs and Android memory crashes affecting 220 users a month.',
      'Cut 2.5 minutes from the test suite by fixing flaky tests, and set up Claude Tag to turn bug reports into PRs.',
    ],
    skills: ['LangChain', 'Braintrust', 'iOS', 'Android', 'Honeycomb'],
  },
  {
    role: 'Software Engineer II',
    company: 'Teachable',
    time: 'Apr 2024 – Jul 2025',
    type: 'COMPLETED',
    icon: 'cube',
    colors: 'bg-[#f0e3f7] text-[#79508f] border-[#e4cde9]',
    details: [
      'Built a React and TypeScript paywall for automatic subtitles that earned $60,000 in its first quarter.',
      'Stopped churned users from selling their courses, raising paid-plan reactivations by 12%.',
      'Helped rebuild pricing and packaging, and moved legacy code into an Angular and React micro-frontend.',
    ],
    skills: ['React', 'TypeScript', 'Angular'],
  },
  {
    role: 'Software Engineer',
    company: 'Rocket Mortgage',
    time: 'Jun 2022 – Aug 2023',
    type: 'COMPLETED',
    icon: 'code',
    colors: 'bg-[#f7e9dc] text-[#875239] border-[#ecd5c2]',
    details: [
      'Built three Angular web components for the partner portal homepage.',
      'Added Jasmine and Cypress tests and ran Angular builds through CircleCI.',
      'Helped grow the RocketProTPO WordPress site by 68,000 monthly visitors.',
    ],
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
