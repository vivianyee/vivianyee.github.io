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
  about: [
    'I’m a software engineer based in New York who likes building software that makes someone’s day a bit easier. I’m currently at Bubble, improving how its AI agent builds native mobile apps. Before that I worked across React, Angular and TypeScript on revenue features, partner portals and the testing and CI pipelines that keep them shipping.',
    'The work I enjoy most sits where product and engineering meet: features people notice, like a paywall that pays for itself or an app that opens seconds faster, and the quieter fixes behind them, like steadier tests and tools that save other engineers time.',
    'Away from work, I’m usually playing some casual video games, taking long walks across parks, or trying to keep another houseplant alive.\u00a0🪴',
  ],
  favorites: [
    { icon: 'game', text: 'Casual video games' },
    { icon: 'flower', text: 'Long walks through the park' },
    { icon: 'heart', text: 'Keeping houseplants alive' },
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
      'Shipped monetization initiatives with cross-functional teams in the Growth Revenue pod, growing revenue and customer acquisition.',
      'Built a React and TypeScript paywall for automatic video subtitles that earned $60,000 in its first quarter.',
      'Built a feature that stops churned users from selling their courses, raising paid-plan reactivations by 12%.',
      'Helped revamp pricing and packaging across teams, clearing tech debt so future plan models can scale.',
    ],
    skills: ['React', 'TypeScript'],
  },
  {
    role: 'Software Engineer',
    company: 'Rocket Mortgage',
    time: 'Jun 2022 – Aug 2023',
    type: 'COMPLETED',
    icon: 'code',
    colors: 'bg-[#f7e9dc] text-[#875239] border-[#ecd5c2]',
    details: [
      'Built three Angular web components in TypeScript that show loans, account executives and announcements on the partner portal homepage.',
      'Brought Angular builds into a CircleCI pipeline, automating testing and deployment for faster, more reliable releases.',
      'Helped build and maintain the RocketProTPO WordPress site, growing its monthly traffic by 68,000 visitors.',
    ],
    skills: ['Angular', 'TypeScript', 'CircleCI', 'WordPress'],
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
