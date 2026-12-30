// Single source of truth for the projects shown on the site, ordered by importance.
// `stack` is optional: add it per project and the chips appear automatically.
// `demo` and `github` are both optional; the card shows whichever exist.
// `login: true` marks a demo that opens on a sign-in page.
// `crest: true` marks work made for CREST Capital during the internship; the rest are personal.
// `hidden: true` keeps a project here but off the page.
// `story` is optional, for the featured project and the wide cards: need, built, result.
// `tier` is 'featured' (one large band) or 'card' (illustrated). Leave it out for the compact list.
// `art` picks the drawing in src/components/ProjectArt.astro.
export const projects = [
  {
    name: 'Investor CRM',
    crest: true,
    tier: 'featured',
    art: 'crm',
    type: 'Internal CRM dashboard',
    description: 'An internal CRM for managing investor contacts, groups and follow-ups, built for CREST Capital.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    story: {
      need: 'Meetings, follow-ups and WhatsApp chats with each investor needed one home.',
      built: 'Investor profiles, follow-up scheduling, CSV import, and WhatsApp history with short AI summaries.',
      result: 'A dashboard that shows overdue follow-ups and which investors have gone quiet.',
    },
    github: 'https://github.com/adityadhikale/investor-crm',
    demo: 'https://investor-crm.crest-capital.com/',
    login: true,
  },
  {
    name: 'CAS Parser',
    crest: true,
    tier: 'card',
    art: 'parser',
    type: 'Financial data parser',
    description: 'Parses Consolidated Account Statements (CAS) from CDSL, NSDL, CAMS, and KFintech (Karvy) into structured, usable data.',
    stack: ['Python', 'FastAPI', 'pandas', 'React', 'Tailwind CSS'],
    story: {
      need: 'Four issuers send investment statements as PDFs, each in its own layout.',
      built: 'A parser for all four, and a web app that merges up to 10 family statements.',
      result: 'One portfolio to view, or download as Excel, CSV or JSON.',
    },
    github: 'https://github.com/adityadhikale/casparser',
    demo: 'https://casparser.crest-capital.com/',
  },
  {
    name: 'Portfolio Review Generator',
    crest: true,
    tier: 'card',
    art: 'review',
    type: 'Reporting automation',
    description: 'Generates client portfolio Excel workbooks and quarterly review decks directly from broker holdings files.',
    stack: ['Python', 'FastAPI', 'Vue', 'openpyxl', 'python-pptx'],
    github: 'https://github.com/adityadhikale/portfolio-review-generator',
  },
  {
    name: 'Inventory Optimizer',
    tier: 'card',
    art: 'inventory',
    type: 'Supply-chain analytics',
    description: 'Replenishment-planning automation and dashboards that turn supply-chain data into useful decisions.',
    stack: ['Python', 'Azure SQL', 'OR-Tools', 'Streamlit'],
    github: 'https://github.com/adityadhikale/inventory-optimizer',
  },
  {
    name: 'Expense Manager',
    tier: 'card',
    art: 'expense',
    type: 'Personal finance app',
    description: 'A full-stack finance manager for transaction tracking, budgeting, and clear visual reporting.',
    stack: ['Next.js', 'TypeScript', 'Hono', 'Drizzle ORM', 'PostgreSQL'],
    github: 'https://github.com/adityadhikale/Expense-Manager',
    demo: 'https://expense-manager-lite.netlify.app/',
    login: true,
  },
  {
    name: 'VidyaGram',
    type: 'Education platform',
    description: 'A learning platform with course materials, video modules and quizzes, used by 100+ students.',
    stack: ['Next.js', 'Supabase', 'Gemini API', 'OpenAI API'],
    demo: 'https://vidyagram.vercel.app/',
    login: true,
  },
  {
    name: 'Digital Gifts',
    type: 'Web application',
    description: 'A web application for creating and sharing personalised virtual gifts with a live reveal.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Framer Motion'],
    github: 'https://github.com/adityadhikale/digital-gifts',
    demo: 'https://digitalgifts.vercel.app/',
  },
  {
    name: 'MyStubs',
    type: 'Movie & TV tracker',
    description: 'A personal app for tracking the movies and TV shows you watch, with search and trending suggestions from OMDb and TMDB.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Google Sheets'],
    github: 'https://github.com/adityadhikale/mystubs',
    demo: 'https://mystubs.netlify.app/',
    login: true,
  },
  {
    name: 'Daily Dose',
    hidden: true,
    type: 'News website',
    description: 'A daily news website for searching the latest updates and browsing top stories by category, with a switchable choice of news sources.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'GNews API'],
    github: 'https://github.com/adityadhikale/daily-dose',
    demo: 'https://getdailydose.netlify.app/',
  },
  {
    name: 'TypeShift',
    hidden: true,
    type: 'Text utility',
    description: 'A text utility for transforming, formatting, and analysing text, from case conversion to readability checks.',
    stack: ['React', 'TypeScript', 'Vite', 'Bootstrap'],
    github: 'https://github.com/adityadhikale/TypeShift',
    demo: 'https://typeshift.netlify.app/',
  },
];
