import python from './logos/python-original.svg'
import javascript from './logos/javascript-original.svg'
import typescript from './logos/typescript-original.svg'
import nodejs from './logos/nodejs-original.svg'
import express from './logos/express-original.svg'
import flask from './logos/flask-original.svg'
import sqlite from './logos/sqlite-original.svg'
import postgresql from './logos/postgresql-original.svg'
import sql from './logos/azuresqldatabase-original.svg'
import c from './logos/c-original.svg'
import html from './logos/html5-original.svg'
import css from './logos/css3-original.svg'
import bootstrap from './logos/bootstrap-original.svg'
import git from './logos/git-original.svg'
import github from './logos/github-original.svg'

// mono: a one-colour logo that is redrawn in the key's ink colour so it shows on dark keys
export const skills = [
  { name: 'Python', logo: python, desc: 'My main language for data structures and algorithms. ExamPace is built on it too.' },
  { name: 'JavaScript', logo: javascript, desc: 'What I build backend applications with, including Trace and our class project API.' },
  { name: 'TypeScript', logo: typescript, desc: 'What I use for backend applications when I want types to catch bugs before they run.' },
  { name: 'Node.js', logo: nodejs, desc: 'Runtime for my APIs, including the WhatsApp notification backend.' },
  { name: 'Express', logo: express, mono: true, desc: 'Routing, middleware and REST endpoints in ES modules.' },
  { name: 'Flask', logo: flask, mono: true, desc: 'The web framework behind ExamPace: routes, sessions and Jinja templates.' },
  { name: 'SQLite', logo: sqlite, desc: 'ExamPace stores its users, courses and study sessions in SQLite.' },
  { name: 'PostgreSQL', logo: postgresql, desc: 'Learning now: relational design and SQL for production backends.' },
  { name: 'SQL', logo: sql, desc: 'Writing queries, schemas and joins by hand.' },
  { name: 'C', logo: c, desc: 'From CS50x: memory, pointers and how computers actually work.' },
  { name: 'HTML', logo: html, desc: 'The structure of every page I ship.' },
  { name: 'CSS', logo: css, desc: 'Layouts that hold up on phones, which matters for Nigerian users.' },
  { name: 'Bootstrap', logo: bootstrap, desc: 'Used for ExamPace’s responsive interface.' },
  { name: 'Git', logo: git, desc: 'Version control on every project, solo and in teams.' },
  { name: 'GitHub', logo: github, mono: true, desc: 'Where my code lives, and how our SEN201 team collaborates.' }
]

export const logoOf = Object.fromEntries(skills.map(s => [s.name, s]))

export const projects = [
  {
    name: 'ExamPace', status: 'Live', when: 'CS50x final project · Nov 2026',
    text: 'A revision planner for students with several exams coming up. It builds a day-by-day timetable from each course’s credit units, difficulty, your confidence and the exam date, and it rebalances the plan when you miss a session.',
    points: [
      'Weighted scheduling: courses gain priority as their exam gets closer, capped at 2 hours on a normal day',
      'Mark sessions done or missed, and missed time gets a catch-up boost',
      'Planner logic kept separate from Flask and SQL so it can be tested on its own'
    ],
    tags: ['Python', 'Flask', 'SQLite', 'Bootstrap'],
    links: [['Open the app ↗', 'https://exampace.pythonanywhere.com'], ['Source code', 'https://github.com/AJeremiahalbert/ExamPace']],
    preview: 'exampace'
  },
  {
    name: 'Trace', status: 'Live demo', when: 'Hackathon build · Nov 2026',
    text: 'Infrastructure for customer dispute resolution and transaction investigation. When a customer reports “I was debited but never received it”, Trace pulls the transaction trail together and moves the case toward a resolution, so a support agent doesn’t have to chase it across tools by hand.',
    points: ['Designed the investigation flow from complaint intake to resolution', 'Built the MVP and pitched it on 24 Nov 2026'],
    tags: ['JavaScript', 'Anthropic API', 'Vercel'],
    links: [['View live demo ↗', 'https://trace-mvp-eta.vercel.app']],
    preview: 'trace'
  },
  {
    name: 'Class announcements & timetable', status: 'In progress', wip: true, when: 'SEN201 team project · backend',
    text: 'A system that sends class announcements and timetable changes straight to students on WhatsApp, so nobody misses a venue change buried in a group chat. I own the backend for a team of about ten.',
    points: ['REST API in Node.js and Express (ES modules) with JSON storage', 'WhatsApp notifications through Meta’s developer sandbox', 'Admin login for posting announcements and updates'],
    tags: ['Node.js', 'Express', 'WhatsApp Cloud API', 'REST'],
    links: [],
    preview: 'class'
  }
]

export const milestones = [
  ['Nov 2026', 'CS50x certificate', 'Harvard’s CS50x, completed with ExamPace as my final project'],
  ['Nov 2026', 'Built and pitched Trace', 'Hackathon MVP for transaction dispute investigation'],
  ['2026', 'Backend lead, SEN201 project', 'Node.js API and WhatsApp notifications for a team of about ten'],
  ['Programs', 'Aspire Leaders Program', 'Completed the leadership programme'],
  ['Hackathons', 'ATC, Nomba and ATF challenges', 'Innovation challenges where I build under pressure with a team']
]

export const learning = [
  ['Now', 'Building an EdTech platform', 'A social platform where language learners learn together'],
  ['Now', 'System design', 'System Design Primer and a 31-day system design challenge'],
  ['Now', 'Data structures & algorithms', 'Solving problems in Python, alongside system design'],
  ['Next', 'Relational databases & APIs', 'freeCodeCamp: SQL, PostgreSQL and back-end APIs']
]

export const socials = [
  { id: 'gh', name: 'GitHub', handle: 'github.com/AJeremiahalbert', url: 'https://github.com/AJeremiahalbert' },
  { id: 'li', name: 'LinkedIn', handle: 'in/ajeremiahalbert', url: 'https://linkedin.com/in/ajeremiahalbert' },
  { id: 'x', name: 'X', handle: '@AJeremiahalbert', url: 'https://x.com/AJeremiahalbert' }
]
