/**
 * Single source of truth for all portfolio content.
 * Edit text, links, and lists here — components read from this file.
 */

export const profile = {
  name: 'Israr Ahmed',
  shortName: 'Israr',
  title: 'Backend AI Engineer',
  roles: ['Backend AI Engineer', 'Python Developer', 'Software Engineering Student'],
  location: 'Karachi, Pakistan',
  email: 'israr.ahmed.se27@gmail.com',
  resume: './resume.pdf',
  photo: { small: './images/israr-480.webp', large: './images/israr-800.webp' },
  socials: {
    github: 'https://github.com/IsrarSoomro60',
    linkedin: 'https://linkedin.com/in/israrahmedsoomro',
  },
  headline: 'Building intelligent backends & AI-powered solutions.',
  intro:
    'I design and ship Python backends, REST APIs and AI systems — from Django and FastAPI services to conversational voice agents and data-driven tools built on real-world datasets.',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a Software Engineering student passionate about backend development, artificial intelligence, and building practical software solutions.",
    'My primary focus is Python, Django, Django REST Framework, FastAPI, and AI technologies. I enjoy developing backend systems, REST APIs, and AI-powered applications while continuously improving my software engineering skills.',
  ],
  facts: [
    { label: 'Based in', value: 'Karachi, Pakistan' },
    { label: 'Studying', value: 'BS Software Engineering, SMIU' },
    { label: 'Focus', value: 'Backend systems · AI agents · APIs' },
    { label: 'Status', value: 'Open to roles & internships' },
  ],
  stats: [
    { value: '3', label: 'Industry roles' },
    { value: '4+', label: 'Shipped projects' },
    { value: '8+', label: 'Certifications' },
    { value: '1', label: 'NASA Space Apps award' },
  ],
}

export const skillGroups = [
  {
    id: 'backend',
    title: 'Backend Development',
    blurb: 'APIs, data models and auth for production services.',
    icon: 'server',
    skills: [
      'Python',
      'Django',
      'Django REST Framework',
      'FastAPI',
      'REST APIs',
      'Authentication & Authorization',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Data Science',
    blurb: 'From classical ML to LLM-powered agents and retrieval.',
    icon: 'brain',
    skills: [
      'Machine Learning',
      'Generative AI',
      'AI Agents',
      'RAG',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    blurb: 'Clean, responsive interfaces for the systems I build.',
    icon: 'layout',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    blurb: 'The daily toolkit for building, testing and shipping.',
    icon: 'wrench',
    skills: ['Git & GitHub', 'Postman', 'VS Code', 'Docker'],
  },
]

export const marqueeItems = [
  'Python', 'Django', 'DRF', 'FastAPI', 'PostgreSQL', 'React', 'RAG', 'AI Agents',
  'Scikit-learn', 'Pandas', 'Docker', 'REST APIs', 'Generative AI', 'MySQL',
]

/**
 * `visual` selects the illustrative mini-UI rendered on each card.
 * Set `repo` / `demo` to null when not public.
 */
export const projects = [
  {
    id: 'crop-watch',
    featured: true,
    title: 'Crop-Watch AI',
    subtitle: 'NASA Space Apps Challenge 2026 · Field Shift',
    award: 'Runner-up',
    description:
      'An AI-powered crop rotation advisory platform that uses NASA Earth observation data to help farmers make informed rotation decisions. It compares a farmer’s current multi-season rotation against alternatives — weighing climate risk, water use, soil health, income and resilience — and shows the evidence and data gaps behind every recommendation.',
    highlights: ['NASA POWER + SoilGrids data', 'FAO-56 water-use model', 'Evidence-backed comparisons'],
    stack: ['React.js', 'TypeScript', 'FastAPI', 'NASA POWER API'],
    repo: 'https://github.com/IsrarSoomro60/crop-watch-nasa',
    demo: 'https://crop-watch-ai.vercel.app',
    visual: 'crop',
  },
  {
    id: 'voice-agent',
    title: 'AI Voice Agent & Conversational AI Platform',
    subtitle: 'Wenawa Capstone Project',
    description:
      'A multi-tenant platform for businesses to create, configure, test and deploy AI chatbots and voice agents — with knowledge-base management, automated conversations, lead generation, website embedding, analytics and human handoff.',
    stack: ['Django', 'React.js', 'AI Agents', 'Knowledge base'],
    repo: null,
    demo: null,
    note: 'Private capstone',
    visual: 'voice',
  },
  {
    id: 'webhooks',
    title: 'Webhook Simulation & Monitoring System',
    subtitle: 'Built during Wenawa',
    description:
      'Receives events through an authenticated endpoint, stores them in PostgreSQL and processes them in a background worker — with safe duplicate handling under concurrency, automatic retries and a React dashboard for monitoring and manual replay.',
    stack: ['Django', 'DRF', 'PostgreSQL', 'React'],
    repo: 'https://github.com/IsrarSoomro60/webhook-event-system',
    demo: null,
    visual: 'webhook',
  },
  {
    id: 'ecommerce-api',
    title: 'E-commerce REST API',
    subtitle: 'Django REST Framework',
    description:
      'A production-style e-commerce backend: JWT auth with token rotation, role-based permissions, cart-to-order checkout in atomic transactions with stock management, purchase-verified reviews, 32+ automated tests and Swagger docs.',
    stack: ['Python', 'Django REST Framework', 'SQL', 'SimpleJWT'],
    repo: 'https://github.com/IsrarSoomro60/ecommerce_api',
    demo: null,
    visual: 'api',
  },
]

export const experience = [
  {
    company: 'FlyRank AI',
    role: 'Backend AI Engineer',
    type: 'Remote',
    period: '6 weeks',
    summary:
      'Worked on backend and AI engineering — building Python services and integrating AI capabilities into production workflows within a remote, async team.',
    tags: ['Python', 'Backend', 'AI integration', 'Remote'],
  },
  {
    company: 'Wenawa',
    role: 'Full Stack Developer Trainee',
    type: 'Training program',
    period: 'Full-stack track',
    summary:
      'Built full-stack features with Django and React, and contributed to the AI Voice Agent & Conversational AI Platform capstone. Also developed a webhook simulation & monitoring system.',
    tags: ['Django', 'React.js', 'Conversational AI', 'Webhooks'],
  },
  {
    company: 'Innovelous',
    role: 'React.js Intern',
    type: 'Internship',
    period: '1 month',
    summary:
      'Worked with the React.js team and gained hands-on experience in component-driven frontend development and team workflows.',
    tags: ['React.js', 'JavaScript', 'Frontend'],
  },
]

export const highlightAchievement = {
  title: 'NASA Space Apps Challenge 2026',
  result: 'Runner-up',
  description:
    'Recognised for Crop-Watch AI — an advisory platform that brings NASA Earth observation data to everyday crop-rotation decisions.',
}

/** Add `url` to any certificate to make the card link to it. */
export const certifications = [
  { name: 'Introduction to Python', issuer: 'DataCamp' },
  { name: 'Introduction to SQL', issuer: 'DataCamp' },
  { name: 'Machine Learning', issuer: 'DataCamp' },
  { name: 'Data Science and Machine Learning', issuer: 'UniAthena' },
  { name: 'Data Scientist with PITP', issuer: 'NED Academy' },
  { name: 'Advanced Python — Summer of Code 2025', issuer: 'IBA CICT & NAVTTC' },
  { name: 'Google AI Learning Achievements', issuer: 'Google' },
  { name: 'AI Study Jam — Season 6', issuer: 'Google Cloud Skills Boost' },
]

export const education = {
  school: 'Sindh Madressatul Islam University (SMIU)',
  city: 'Karachi',
  degree: 'BS Software Engineering',
  period: 'Sep 2023 — Jun 2027 (Expected)',
}

export const leadership = [
  { org: 'TEDxClifton', role: 'Management & Marketing' },
  { org: 'TEDxSMIU', role: 'Logistics & Security' },
  { org: 'YIFP × SMIU', role: 'Core Team Operations' },
  { org: 'NIC Karachi', role: 'Student Ambassador at SMIU' },
  { org: "KhiNext'26", role: 'Organizing Team' },
  { org: 'Wall of Hope — Karachi', role: 'Management' },
]
