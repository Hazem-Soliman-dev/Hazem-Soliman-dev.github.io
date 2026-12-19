// js/data.js — Single Source of Truth for Portfolio Data

window.PORTFOLIO_DATA = {
  version: '20261219',

  profile: {
    email: 'hazem.soliman.dev@gmail.com',
    github: 'https://github.com/Hazem-Soliman-dev',
    linkedin: 'https://linkedin.com/in/hazem-soliman-swd',
    portfolio: 'https://hazem-soliman-dev.github.io',
    initials: 'HS'
  },

  skills: {
    languages: ['Java', 'TypeScript', 'JavaScript', 'PHP', 'Python', 'SQL'],
    backend: ['NestJS', 'Node.js', 'Express', 'FastAPI', 'Laravel'],
    testing: ['JUnit 5', 'Maven', 'GitHub Actions', 'Postman'],
    frontend: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'ShadCN', 'Radix UI', 'Material UI'],
    databases_orms: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma', 'Sequelize', 'Drizzle'],
    cloud_devops: ['AWS', 'Supabase', 'Docker', 'Vercel', 'Railway', 'Firebase', 'Cloudflare', 'Git'],
    integrations: ['Stripe', 'Polar', 'Clerk', 'Twilio', 'Swagger', 'Cloudinary', 'UploadThing'],
    ai_integrations: ['OpenAI', 'Groq']
  },

  files: [
    { id: 'about_me.md', icon: 'markdown', type: 'md', path: 'about_me.md' },
    { id: 'skills.json', icon: 'json', type: 'json', path: 'skills.json' },
    { id: 'experience.csv', icon: 'csv', type: 'csv', path: 'experience.csv' },
    { id: 'education.txt', icon: 'text', type: 'txt', path: 'education.txt' },
    { id: 'contact_me.js', icon: 'js', type: 'js', path: 'contact_me.js' }
  ],

  projects: [
    // ── Featured Projects (6) ──
    {
      id: 'sufra.json',
      icon: 'json',
      type: 'json',
      path: 'projects/sufra.json',
      key: 'sufra',
      tier: 'featured',
      category: 'java',
      stack: ['Java 17', 'Maven', 'JUnit 5', 'Git'],
      links: [
        { labelKey: 'linkFork', url: 'https://github.com/Hazem-Soliman-dev/Sufra', icon: 'git-fork', primary: true },
        { labelKey: 'linkUpstream', url: 'https://github.com/H0SS4M/Sufra', icon: 'github' }
      ]
    },
    {
      id: 'transaction_pipeline.json',
      icon: 'json',
      type: 'json',
      path: 'projects/transaction_pipeline.json',
      key: 'transaction_pipeline',
      tier: 'featured',
      category: 'java',
      stack: ['Java 21', 'Maven', 'JUnit 5', 'Virtual Threads', 'GitHub Actions'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/transaction-pipeline', icon: 'github', primary: true }
      ]
    },
    {
      id: 'mosanada.json',
      icon: 'json',
      type: 'json',
      path: 'projects/mosanada.json',
      key: 'mosanada',
      tier: 'featured',
      category: 'backend',
      stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'JWT/RBAC', 'Swagger + Scalar', 'GitHub Actions'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/Mosanada', icon: 'github', primary: true },
        { labelKey: 'linkApiDocs', url: 'https://mosanada-production.up.railway.app/api/docs', icon: 'external-link' }
      ]
    },
    {
      id: 'aldaleel_raqamee.json',
      icon: 'json',
      type: 'json',
      path: 'projects/aldaleel_raqamee.json',
      key: 'aldaleel_raqamee',
      tier: 'featured',
      category: 'backend',
      stack: ['Python', 'Django REST', 'PostgreSQL 16', 'GitHub Actions'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/Aldaleel-Raqamee', icon: 'github', primary: true }
      ]
    },
    {
      id: 'interactive_sprint_builder.json',
      icon: 'json',
      type: 'json',
      path: 'projects/interactive_sprint_builder.json',
      key: 'interactive_sprint_builder',
      tier: 'featured',
      category: 'ai',
      stack: ['Markdown Skill Package', 'Single-File HTML', 'Vanilla JS', 'Zero Dependencies'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/Interactive-Sprint-Builder', icon: 'github', primary: true }
      ]
    },
    {
      id: 'kontainar.json',
      icon: 'json',
      type: 'json',
      path: 'projects/kontainar.json',
      key: 'kontainar',
      tier: 'featured',
      category: 'fullstack',
      stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React 19', 'Material-UI', 'Next.js 15', 'Laravel 12', 'MySQL', 'Redis'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/Kontainar_system', icon: 'github', primary: true }
      ]
    },

    // ── More & Production Projects (6) ──
    {
      id: 'medflow.json',
      icon: 'json',
      type: 'json',
      path: 'projects/medflow.json',
      key: 'medflow',
      tier: 'more',
      category: 'fullstack',
      privateRepo: true,
      stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Next.js', 'Zustand', 'React Query', 'Radix UI', 'Cloudinary', 'Twilio', 'Railway'],
      links: [
        { labelKey: 'linkLive', url: 'https://med-flow-frontend.vercel.app', icon: 'globe', primary: true }
      ]
    },
    {
      id: 'otasky.json',
      icon: 'json',
      type: 'json',
      path: 'projects/otasky.json',
      key: 'otasky',
      tier: 'more',
      category: 'fullstack',
      privateRepo: true,
      stack: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Sequelize', 'Stripe', 'AWS', 'Twilio', 'Firebase'],
      links: [
        { labelKey: 'linkLiveSite', url: 'https://otasky.com', icon: 'globe', primary: true }
      ]
    },
    {
      id: 'insight_agent.json',
      icon: 'json',
      type: 'json',
      path: 'projects/insight_agent.json',
      key: 'insightagent',
      tier: 'more',
      category: 'ai',
      stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'Groq SDK', 'Clerk', 'Polar', 'Next.js 14', 'ShadCN', 'Radix UI', 'Tailwind CSS', 'Recharts'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/Insight-Agent', icon: 'github', primary: true },
        { labelKey: 'linkLive', url: 'https://insight-agent-frontend-lilac.vercel.app', icon: 'globe' }
      ]
    },
    {
      id: 'hireflow.json',
      icon: 'json',
      type: 'json',
      path: 'projects/hireflow.json',
      key: 'hireflow',
      tier: 'more',
      category: 'ai',
      stack: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'Groq SDK', 'dnd-kit', 'UploadThing', 'Nodemailer', 'Recharts', 'Tailwind CSS'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/HireFlow', icon: 'github', primary: true },
        { labelKey: 'linkLive', url: 'https://hire-flow-eosin.vercel.app', icon: 'globe' }
      ]
    },
    {
      id: 'proposligo.json',
      icon: 'json',
      type: 'json',
      path: 'projects/proposligo.json',
      key: 'proposligo',
      tier: 'more',
      category: 'ai',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Clerk', 'Groq SDK', 'Polar', 'Tailwind CSS'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/ProposliGo', icon: 'github', primary: true },
        { labelKey: 'linkLive', url: 'https://proposligo.vercel.app', icon: 'globe' }
      ]
    },
    {
      id: 'nexflow.json',
      icon: 'json',
      type: 'json',
      path: 'projects/nexflow.json',
      key: 'nexflow',
      tier: 'more',
      category: 'fullstack',
      stack: ['Next.js 16', 'React 19', 'Tailwind CSS v4', 'ShadCN', 'Radix UI', 'Prisma', 'PostgreSQL', 'NextAuth.js v5', 'dnd-kit', 'Recharts', 'jsPDF'],
      links: [
        { labelKey: 'linkRepo', url: 'https://github.com/Hazem-Soliman-dev/nextflow', icon: 'github', primary: true },
        { labelKey: 'linkLive', url: 'https://next-flow-taupe.vercel.app', icon: 'globe' }
      ]
    }
  ]
};
