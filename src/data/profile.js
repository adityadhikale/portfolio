// Everything on the page that is not a project. Edit here, not in index.astro.
export const site = {
  name: 'Aditya Dhikale',
  role: 'Operations Analyst Intern',
  email: 'adityadhikale2003@gmail.com',
  github: 'https://github.com/adityadhikale',
  linkedin: 'https://www.linkedin.com/in/aditya-dhikale-674643288/',
  resume: '/resume.pdf',
};

export const navLinks = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
];

export const facts = [
  { label: 'Building now', title: 'Investor CRM', detail: 'For CREST Capital' },
  { label: 'Master’s', title: 'Global Business', detail: 'SP Jain, completed 2026' },
  { label: 'B.Tech', title: 'Computer Science', detail: 'Honours in Data Science, GPA 8.54/10' },
  { label: 'Previously', title: 'Business Development Associate Intern', detail: 'EmberCore Ventures, 2025' },
];

export const experience = [
  {
    id: 'crest',
    role: 'Operations Analyst Intern',
    company: 'CREST Capital',
    dates: 'Sep 2026 – Present',
    summary: 'I built CREST’s investor CRM, CAS Parser and Portfolio Review Generator, and support client onboarding.',
    duties: [
      'Build the CRM’s lead dashboard, contact export by tag, and WhatsApp outreach',
      'Lead its production move to PostgreSQL, NextAuth.js and Azure Blob Storage',
      'Add AI-assisted lead scoring with a manual override',
      'Onboard clients and check fund data for mutual fund analysis',
    ],
    meta: [['Focus', 'Internal tools'], ['Dates', 'Sep 2026 – Present'], ['Location', 'Mumbai, India']],
  },
  {
    id: 'embercore',
    role: 'Business Development Associate Intern',
    company: 'EmberCore Ventures Pvt Ltd',
    dates: 'Feb 2025 – May 2025',
    summary: 'I researched suppliers and managed international logistics.',
    duties: [
      'Led Asia-Pacific market research that found new supplier opportunities',
      'Managed international shipments using real-time tracking data',
      'Worked on process and reporting across sales, operations and technology',
    ],
    meta: [['Focus', 'Suppliers and logistics'], ['Dates', 'Feb – May 2025'], ['Location', 'Pune, India']],
  },
];

export const milestones = [
  { date: 'Jun 2021', title: 'Started B.Tech', detail: 'Computer Science' },
  { date: 'Feb 2025', title: 'Joined EmberCore', detail: 'Business development' },
  { date: 'Jun 2025', title: 'Started master’s', detail: 'SP Jain, Mumbai and Dubai' },
  { date: 'Now', title: 'CREST Capital', detail: 'Operations and internal tools' },
];

export const skills = [
  {
    icon: 'code',
    title: 'Software development',
    items: ['Python, JavaScript, TypeScript', 'React, Next.js, Node.js', 'FastAPI and REST APIs', 'Git and Docker'],
  },
  {
    icon: 'chart',
    title: 'Data and AI',
    items: ['PostgreSQL, Azure SQL', 'Power BI dashboards', 'Excel and report automation', 'LLM integration'],
  },
  {
    icon: 'boxes',
    title: 'Supply chain and operations',
    items: ['Inventory planning with OR-Tools', 'Supply chain analytics', 'Process automation', 'Client onboarding'],
  },
];

export const education = [
  {
    dates: 'Jun 2025 – Oct 2026, completed',
    title: 'Master of Global Business',
    school: 'SP Jain School of Global Management, Mumbai and Dubai',
    label: 'Specialisation',
    value: 'Logistics & Supply Chain',
  },
  {
    dates: 'Jun 2021 – May 2025',
    title: 'B.Tech, Computer Science',
    school: 'Fr. Conceicao Rodrigues College of Engineering, Mumbai',
    label: 'Honours in Data Science',
    value: 'GPA 8.54/10',
  },
];

export const certifications = [
  ['Machine Learning', 'Andrew Ng'],
  ['AWS Foundations & Developing', 'AWS'],
  ['Data Analytics with Generative AI'],
  ['Data Analytics', 'Deloitte, Forage'],
  ['SAP Technical Consulting', 'Forage'],
  ['Project Manager', 'Siemens, Forage'],
];

export const leadership = [
  {
    title: 'Chairperson, IEEE CRCE',
    dates: '2024 – 2025',
    detail: 'Led a team of 15+ members to run PRAKALP 2024, a national-level project competition.',
  },
  {
    title: 'Academic Committee member',
    dates: 'Jun 2025 – Oct 2026',
    detail: 'SP Jain School of Global Management, Mumbai and Dubai.',
  },
];
