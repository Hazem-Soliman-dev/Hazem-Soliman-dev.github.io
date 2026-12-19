// js/translations.js

window.t = {
  en: {
    // UI elements
    workspace: 'Workspace',
    files: 'Explorer',
    search: 'Search...',
    searchPlaceholder: 'Search projects, skills, etc...',
    theme: 'Theme',
    language: 'العربية',
    gitBranch: 'git branch: ',
    statusReady: 'Ready',
    statusOpenForWork: 'Open to remote opportunities',
    statusAgentReady: 'Agent: Ready',
    terminalTitle: 'Terminal — bash',
    terminalPrompt: 'hazem-dev@portfolio:~$ ',
    terminalWelcome: 'Welcome to Hazem Soliman\'s interactive terminal shell. Type "help" for commands (try "projects" or "agent").',
    closeTab: 'Close tab',
    codeMode: 'Code',
    previewMode: 'Preview',
    copyCode: 'Copy',
    copied: 'Copied!',
    contactFormSuccess: 'Message sent successfully!',
    contactFormError: 'Please fill in all fields.',
    contactFormNetworkError: 'Failed to send message. Please try again later.',
    noResults: 'No results found',

    // Directory Tree Labels
    dirRoot: 'hazem-soliman-dev',
    fileAbout: 'about_me.md',
    fileSkills: 'skills.json',
    dirProjects: 'projects',
    groupFeatured: 'Featured',
    groupMore: 'More Projects',
    fileExperience: 'experience.csv',
    fileEducation: 'education.txt',
    fileContact: 'contact_me.js',

    // About Me Content
    name: 'Hazem Soliman',
    title: 'Full-Stack Engineer',
    subtitle: 'Java backends and TypeScript front ends, with JUnit 5 test suites.',
    location: 'Giza, Egypt',
    email: 'hazem.soliman.dev@gmail.com',
    openToWork: 'Open to remote opportunities',
    aboutBio: 'Full-Stack Engineer focused on clean Java backends, reliable TypeScript front ends, and pragmatic AI integration — AI where it does real work, not as decoration. Currently growing in Raya IT\'s RTU Integration & SW Development Track while shipping tested code through pull requests and CI pipelines.',
    aboutCurrentlyLabel: 'Current Track',
    aboutCurrently: 'Software Engineering Intern at Raya IT — RTU Integration & SW Development Track (Sep 2026 – Present); completed Foundations, Sprint 1 (Java), and Sprint 2 (Advanced Java).',
    aboutJavaLabel: 'Java & Testing',
    aboutJava: 'Contributing to Sufra (promo-redemption logic & JUnit 5 suites delivered via PRs) and building Transaction Pipeline (Java 21 design patterns with GitHub Actions CI).',
    aboutContributedLabel: 'Production & Team Work',
    aboutContributed: 'Built MedFlow at XPilot (NestJS, Prisma, PostgreSQL) and previously contributed to Otasky (live marketplace) and KONTAINAR (4-platform ERP/CRM).',
    aboutEducationLabel: 'Education',
    aboutEducation: 'B.Sc. in Business Information Systems — Capital University (Helwan), graduated 2026 (GPA: 81.64%).',
    aboutLeadership: 'Leadership role: Team Leader at Digitopia Hackathon 2025 (led 5-member team to deliver an MVP in 48h) and DEPI Group Leader.',

    // Hero CTAs & Featured Hub
    ctaProjects: 'Featured Projects',
    ctaAgent: 'Ask Orchestrator',
    ctaContact: 'Contact Me',
    featuredTitle: 'Featured Projects',
    moreProjectsTitle: 'More & Production Projects',
    filterAll: 'All',
    filterJava: 'Java',
    filterBackend: 'Backend & APIs',
    filterFullstack: 'Full-Stack',
    filterAi: 'AI & Tooling',
    openFileHint: 'Inspect file →',
    tierFeatured: 'Featured',
    tierMore: 'More',

    // Skills Content
    skillsTitle: 'What I Work With',
    skillsLanguages: 'Languages',
    skillsBackend: 'Backend',
    skillsTesting: 'Testing & CI',
    skillsFrontend: 'Frontend',
    skillsDatabases: 'Databases & ORMs',
    skillsCloud: 'Cloud & DevOps',
    skillsIntegrations: 'Integrations',
    skillsAI: 'AI',

    // Projects list labels
    liveLink: 'Live Demo',
    repoLink: 'GitHub Repo',
    linkRepo: 'GitHub Repo',
    linkFork: 'My Fork',
    linkUpstream: 'Upstream Repo',
    linkLive: 'Live Demo',
    linkLiveSite: 'Live Site',
    linkApiDocs: 'API Docs',
    privateRepo: 'Private / Client Repo',
    projectAchievements: 'What I Built & Key Highlights',
    projectStack: 'Stack',

    // Projects Data (12 total: 6 Featured + 6 More)
    projects: {
      sufra: {
        title: 'Sufra — Java Food-Ordering Service',
        shortDesc: 'Shared team Java codebase — promo-redemption logic and JUnit 5 suites delivered via pull requests.',
        desc: 'Shared Java codebase with teammates; I contribute to it through pull requests, tests, and code reviews.',
        bullets: [
          'Implemented once-per-customer promo-code redemption in PromoEngine and Checkout, merged upstream, plus phone validation added to the shared Phone class.',
          'Wrote a 118-line JUnit 5 suite covering repeat redemptions and invalid promo codes.',
          'Added JUnit tests for delivery-fee calculation and reviewed teammates\' pull requests, including the SMS delivery-notification feature.'
        ]
      },
      transaction_pipeline: {
        title: 'Transaction Pipeline — Extensible Rule-Based Engine',
        shortDesc: 'Zero-framework Java 21 pipeline with design patterns, virtual threads, and JUnit 5 CI.',
        desc: 'Zero-framework Java 21 pipeline for processing immutable transactions using classic design patterns and concurrent execution.',
        bullets: [
          'Chain of Responsibility stage flow: validation → fraud check → discount → execution, with short-circuit rejection.',
          'Strategy rules pluggable through a TransactionRule functional interface.',
          'Observer listeners for audit, logging, and alerts after each transaction.',
          'Builder-based construction with Java 21 virtual threads for concurrent processing.',
          'JUnit 5 test suites running automatically on GitHub Actions.'
        ]
      },
      mosanada: {
        title: 'Mosanada — Multi-Tenant SaaS Billing Backend',
        shortDesc: 'Subscription billing built on a double-entry ledger with row-level tenant isolation and 19 test files.',
        desc: 'Multi-tenant subscription billing backend structured around double-entry bookkeeping, strict tenant isolation, and idempotent payment handling.',
        bullets: [
          'Row-level tenant isolation, deferred revenue recognition, and partial payment support.',
          'Idempotent billing with an Idempotency-Key guarding payment endpoints.',
          'OpenAPI 3.0 JSON served alongside Swagger UI and a Scalar API reference.',
          '19 unit and end-to-end test files with CI running green against PostgreSQL.'
        ],
        table: {
          title: 'Double-Entry Ledger Mapping',
          headers: ['Event', 'Debit', 'Credit'],
          rows: [
            ['Invoice Created', 'Accounts Receivable', 'Deferred Revenue'],
            ['Payment Received', 'Cash', 'Accounts Receivable'],
            ['Revenue Recognized', 'Deferred Revenue', 'Subscription Revenue']
          ]
        }
      },
      aldaleel_raqamee: {
        title: 'Aldaleel-Raqamee — Stock Reservation API',
        shortDesc: 'High-concurrency Django REST API with row-level locking to prevent overselling.',
        desc: 'High-concurrency Django REST API for stock reservation and inventory backed by PostgreSQL 16.',
        bullets: [
          'Row-level locking with select_for_update and ACID transactions so concurrent reservations cannot oversell stock; conflicts return HTTP 409.',
          'Role-based permissions for admin and customer roles, plus idempotent order creation.',
          'OpenAPI documentation, a visual storefront built on the same API, and CI running the suite against PostgreSQL 16.'
        ]
      },
      interactive_sprint_builder: {
        title: 'Interactive Sprint Builder — Claude Skill',
        shortDesc: 'Markdown skill package turning technical topics into bilingual interactive HTML lessons.',
        desc: 'Turns a technical topic or a codebase into a self-contained, interactive, bilingual (EN/AR) lesson with zero dependencies.',
        bullets: [
          'A skill (SKILL.md plus three reference files) that plans, builds, and merges single-file HTML lessons with animated isometric diagrams, a spotlighted code panel, facts and memory cards, and live EN/AR RTL switching.',
          'Four workflow modes (/details, /build, /merge, /fix) so the assistant follows one consistent process instead of improvising every lesson.',
          'Dedicated design system, isometric SVG guide, and lesson-data schema keeping every generated lesson visually consistent and mobile-first.'
        ]
      },
      kontainar: {
        title: 'KONTAINAR — Wholesale Distribution Ecosystem',
        shortDesc: '4-platform ERP/CRM and e-commerce system powered by Next.js, React 19, and Laravel 12.',
        desc: 'Enterprise wholesale distribution ecosystem combining 4 coordinated web platforms and a centralized REST API.',
        bullets: [
          'Unified SSO experience and bilingual trader/supplier analytics across portals.',
          'Centralized role-based access control (RBAC) spanning 4 distinct system roles.',
          'Coordinated catalog, order, cart, and checkout flows powered by MySQL and Redis.'
        ],
        table: {
          title: 'Platform Architecture',
          headers: ['Platform', 'Stack', 'Description'],
          rows: [
            ['Kontainar-Hub', 'Next.js 16, TypeScript, Tailwind, Zustand', 'Trader/supplier portal — SSO, analytics, bilingual'],
            ['Kontainar-System', 'React 19, Material-UI', 'Admin panel — products, brands, orders'],
            ['Hadoola-Store', 'Next.js 15', 'Customer e-commerce — cart, checkout'],
            ['Backend API', 'Laravel 12, MySQL, Redis', 'Centralized REST API — RBAC for 4 roles']
          ]
        }
      },
      medflow: {
        title: 'MedFlow — SaaS Medical Management Platform',
        shortDesc: 'Multi-tenant medical SaaS platform built at XPilot with 5 role-based dashboards.',
        desc: 'Built at XPilot — a multi-tenant SaaS medical system featuring 5 role-based dashboards (Patient, Doctor, Receptionist, Clinic Admin, Super Admin).',
        bullets: [
          'Implemented complete authentication: registration, login, email OTP, JWT refresh tokens, and OAuth.',
          'Built Role-Based Access Control (RBAC) matrix for 5 distinct portal roles.',
          'Developed clinic onboarding wizard with dynamic Q&A layouts.',
          'Created inventory management module featuring automated low-stock alerts.',
          'Engineered doctor availability engine with automatic slot generation.',
          'Collaborated in an Agile environment with a designer and developer using CI/CD.'
        ]
      },
      otasky: {
        title: 'Otasky — Live Talent Marketplace',
        shortDesc: 'Production two-sided freelance marketplace contributed to at Mega Serve.',
        desc: 'Live two-sided freelance marketplace platform (web and mobile). Contributed as part of the Mega Serve team.',
        bullets: [
          'Built key frontend features across multiple sections of the live production platform.',
          'Designed and built compliance backend services, including Terms, Privacy, and dispute resolution APIs.',
          'Developed a customer support backend featuring ticketing and status tracking.',
          'Refactored user management module, authentication flows, and profile operations.',
          'Implemented sign-up frontend logic using custom hooks, Zustand, and Zod validation.',
          'Coordinated in an Agile/Scrum structure with PMs, seniors, and designers.'
        ]
      },
      insightagent: {
        title: 'InsightAgent — Agentic Business Intelligence',
        shortDesc: 'CSV upload to natural-language SQL and interactive charts (NestJS + Prisma + Redis).',
        desc: 'Agentic business intelligence platform: upload CSV datasets, ask questions in plain English, and get real-time charts.',
        bullets: [
          'Engineered file upload parser turning CSV data into dynamic PostgreSQL database tables.',
          'Built smart JOIN detector logic to relate multiple uploaded datasets automatically.',
          'Developed natural-language to SQL compiler using Groq Llama 3.3 model.',
          'Built auto-visualization interface rendering interactive table, bar, pie, and line charts with Recharts.',
          'Created an animated real-time "thinking process" UI detailing LLM chain operations.'
        ]
      },
      hireflow: {
        title: 'HireFlow — AI-Powered Applicant Tracking System',
        shortDesc: 'Applicant tracking with Kanban pipeline and AI resume scoring (Next.js + Prisma).',
        desc: 'SaaS system streamlining candidate sourcing, resume parsing, scoring, and pipeline management using AI.',
        bullets: [
          'Built dynamic drag-and-drop Kanban pipeline: Applied → Screened → Interview → Offer → Hired/Rejected.',
          'Integrated Llama 3.3-70b (via Groq) to parse and grade candidate resumes (0–100%) against job descriptions.',
          'Generated contextual AI insights detailing strengths and gaps in candidates\' resumes.',
          'Developed smart interview scheduler with automated Nodemailer email notifications.',
          'Included an analytics panel visualizing candidate score spreads and pipeline distribution.'
        ]
      },
      proposligo: {
        title: 'ProposliGo — AI Proposal Generator',
        shortDesc: 'AI proposal generator with selectable tones and credit-based Polar billing.',
        desc: 'AI tool generating customized, high-converting job proposals for freelancers with credit-based billing.',
        bullets: [
          'Developed proposal engine generating copy with selectable tones (aggressive, professional, concise).',
          'Configured credit-based payment and subscription gateways using Polar integration.',
          'Built Clerk user profile management alongside historic proposal archives.'
        ]
      },
      nexflow: {
        title: 'NexFlow — Business Operating System',
        shortDesc: 'Unified CRM, inventory, and PDF invoicing platform with role-based access.',
        desc: 'Unified CRM, inventory, and invoicing system with real-time RBAC dashboard layouts.',
        bullets: [
          'Developed dynamic drag-and-drop Kanban pipeline for deal management using dnd-kit.',
          'Built atomic stock management module with automatic audit/adjustment logs.',
          'Created invoice generator with direct PDF exporting utilizing jsPDF.',
          'Built tailored dashboards for multiple roles: Global, Team, Personal, Logistics, and Financial KPIs.',
          'Configured NextAuth.js v5 authentication with a frictionless demo login feature.'
        ]
      }
    },

    // Experience Data (5 entries matching README)
    experienceTitle: 'Work Experience',
    expRoleLabel: 'Role:',
    expCompanyLabel: 'Company:',
    expPeriodLabel: 'Period:',
    expTypeLabel: 'Type:',
    experience: [
      {
        role: 'Software Engineering Intern',
        company: 'Raya IT (RTU Program)',
        period: '09/2026 – Present',
        type: 'Cairo',
        desc: 'RTU Integration & Software Development Track. Completed Foundations, Sprint 1 (Java), and Sprint 2 (Advanced Java) — focusing on clean code, design patterns, unit testing with JUnit 5, and collaborative PR workflows.'
      },
      {
        role: 'Full-Stack Developer',
        company: 'XPilot (MedFlow)',
        period: '04/2026 – 05/2026',
        type: 'Remote (Dubai)',
        desc: 'Built MedFlow SaaS medical platform using NestJS, Prisma, PostgreSQL, and Next.js. Designed clinic onboarding flows, RBAC across 5 dashboards, automated doctor schedules, and inventory alerts.'
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'Mega Serve (Otasky)',
        period: '02/2026 – 03/2026',
        type: 'Remote (Australia)',
        desc: 'Contributed to frontend feature rollouts and compliance backend services for the live Otasky freelance marketplace, including dispute APIs, support ticketing, and authentication refactoring.'
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'Pencil Studio',
        period: '09/2025 – 01/2026',
        type: 'Remote (Egypt)',
        desc: 'Developed responsive client-facing web applications, CRM systems, and back-office portals. Contributed to multi-platform wholesale ERP/CRM workflows and API integrations.'
      },
      {
        role: 'Customer Services Trainee',
        company: 'Banque Misr',
        period: '07/2023 – 08/2023',
        type: 'On-site',
        desc: 'Trained in banking operations, customer relations, financial data entry, and retail service workflows.'
      }
    ],

    // Education Data
    educationTitle: 'Education & Bootcamps',
    eduSchool: 'Institution',
    eduProgram: 'Program',
    eduGrade: 'Grade / Status',
    education: [
      {
        school: 'Capital University (Helwan)',
        program: 'B.Sc. in Business Information Systems (2022–2026)',
        grade: '81.64% (Very Good)'
      },
      {
        school: 'NTI (National Telecommunication Institute)',
        program: 'MEAN Stack Bootcamp (120h)',
        grade: '100% (Honors)'
      },
      {
        school: 'DEPI (Digital Egypt Pioneers Initiative)',
        program: 'React/MERN Bootcamp (200h)',
        grade: 'Excellent'
      }
    ],

    // Leadership Data
    leadershipTitle: 'Leadership & Hackathons',
    leadership: [
      {
        role: 'Team Leader',
        org: 'Digitopia Hackathon 2025',
        desc: 'Led a 5-member team to design, code, and pitch a minimum viable product (MVP) in a high-pressure 48-hour event.'
      },
      {
        role: 'Group Leader',
        org: 'DEPI (Digital Egypt Pioneers Initiative)',
        desc: 'Coordinated and mentored a learning cohort of 18 developers throughout the MERN stack curriculum.'
      }
    ],

    // Contact Form Labels
    contactTitle: 'Get in Touch',
    contactSubtitle: 'Send me a message or connect on professional platforms.',
    contactName: 'Name',
    contactEmail: 'Email',
    contactMessage: 'Message',
    contactSubmit: 'Send Message',
    contactSending: 'Sending...',
    contactInfoTitle: 'Direct Contact Info',
    contactLocation: 'Location: Giza, Egypt',
    contactAvailable: 'Status: Open to remote opportunities',
    socialLinks: 'Professional Networks',

    // Agent Mode / Orchestrator
    agentModeBtn: 'Agent Mode',
    agentTitle: 'Orchestrator',
    agentBadge: 'LOCAL AI GUIDE',
    agentWelcome: 'Ask me about Hazem\'s Java & testing work, backend systems, SaaS projects, experience, or how to get in touch. I route your question through his workspace and open the right files.',
    agentPlaceholder: 'Ask about projects, stack, experience...',
    agentSend: 'Send',
    agentClose: 'Close Orchestrator',
    agentTraceRoute: 'Routing intent',
    agentTraceScan: 'Scanning workspace index',
    agentTraceSynth: 'Synthesizing brief',
    agentPrompts: [
      { id: 'why_hire', label: 'Why hire Hazem?', query: 'Give me a quick recruiter summary of Hazem' },
      { id: 'java', label: 'Java & JUnit 5', query: 'Show Hazem\'s Java and testing projects' },
      { id: 'backend', label: 'Backend & Systems', query: 'Tell me about his backend, ledger, and API projects' },
      { id: 'experience', label: 'Experience', query: 'Summarize his work experience and education' },
      { id: 'contact', label: 'Contact', query: 'How can I contact or hire Hazem?' }
    ],
    agentReplies: {
      overview: 'Hazem Soliman is a **Full-Stack Engineer** based in Giza, Egypt (B.Sc. BIS, 2026, GPA 81.64%), currently interning at **Raya IT** (RTU Track). He combines **Java 17/21 & JUnit 5** engineering rigor with production **NestJS, Django REST, React/Next.js, and PostgreSQL** delivery.',
      java: 'Hazem\'s Java & testing track centers on **Sufra** (shared team repo — promo-redemption logic + 118-line JUnit 5 suite merged via PRs) and **Transaction Pipeline** (zero-framework Java 21 with Chain of Responsibility, Strategy, Observer, Builder, Virtual Threads, and GitHub Actions CI).',
      backend: 'For backend architecture, check **Mosanada** (NestJS multi-tenant SaaS billing on a double-entry ledger, Idempotency-Key, Swagger + Scalar, 19 test files) and **Aldaleel-Raqamee** (Django REST stock reservation API using PostgreSQL 16 `select_for_update` to return HTTP 409 instead of overselling).',
      fullstack: 'On the full-stack/ERP side, **KONTAINAR** spans 4 platforms (Next.js 16, React 19/MUI, Next.js 15, Laravel 12 + MySQL/Redis). Production SaaS roles include **MedFlow** (XPilot, 5 role dashboards) and **Otasky** (Mega Serve, live marketplace), plus **NexFlow** (CRM, inventory, PDF invoicing).',
      ai: 'Hazem builds AI where it does real work: **Interactive Sprint Builder** (Claude skill package turning topics/codebases into bilingual isometric HTML lessons), **InsightAgent** (CSV → dynamic SQL + charts), **HireFlow** (AI resume scoring ATS), and **ProposliGo** (proposal generator with Polar credits).',
      experience: '5 roles from newest to oldest: **Raya IT** (RTU Intern, 09/2026–Present), **XPilot / MedFlow** (04–05/2026, Dubai remote), **Mega Serve / Otasky** (02–03/2026, Australia remote), **Pencil Studio** (09/2025–01/2026, Egypt remote), and **Banque Misr** (07–08/2023). Education: Capital University BIS (81.64%), NTI MEAN (100%), DEPI MERN (Excellent).',
      skills: 'Core stack spans **Java, TypeScript, JS, PHP, Python, SQL**; backends (**NestJS, Node, Express, FastAPI, Laravel**); testing & CI (**JUnit 5, Maven, GitHub Actions, Postman**); frontend (**React, Next.js, Angular, Tailwind**); data (**PostgreSQL, MySQL, MongoDB, Redis, Prisma, Drizzle, Sequelize**); cloud & AI (**AWS, Docker, Firebase, Groq, OpenAI**).',
      contact: 'Hazem is **open to remote opportunities**. Reach out directly via `hazem.soliman.dev@gmail.com`, connect on LinkedIn/GitHub, or open `contact_me.js` to send a message right from this workspace.'
    }
  },

  ar: {
    // UI elements
    workspace: 'مساحة العمل',
    files: 'مستكشف الملفات',
    search: 'بحث...',
    searchPlaceholder: 'ابحث عن المشاريع، المهارات، إلخ...',
    theme: 'المظهر',
    language: 'English',
    gitBranch: 'فرع الجيت: ',
    statusReady: 'جاهز',
    statusOpenForWork: 'متاح للعمل عن بعد',
    statusAgentReady: 'المساعد: جاهز',
    terminalTitle: 'شاشة الأوامر — bash',
    terminalPrompt: 'hazem-dev@portfolio:~$ ',
    terminalWelcome: 'مرحباً بك في شاشة الأوامر التفاعلية الخاصة بـ حازم سليمان. اكتب "help" لعرض الأوامر (جرّب "projects" أو "agent").',
    closeTab: 'إغلاق علامة التبويب',
    codeMode: 'الكود',
    previewMode: 'المعاينة',
    copyCode: 'نسخ',
    copied: 'تم النسخ!',
    contactFormSuccess: 'تم إرسال الرسالة بنجاح!',
    contactFormError: 'يرجى ملء جميع الحقول المطلوبة.',
    contactFormNetworkError: 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.',
    noResults: 'لا توجد نتائج',

    // Directory Tree Labels
    dirRoot: 'hazem-soliman-dev',
    fileAbout: 'about_me.md',
    fileSkills: 'skills.json',
    dirProjects: 'projects',
    groupFeatured: 'مميزة',
    groupMore: 'مشاريع أخرى',
    fileExperience: 'experience.csv',
    fileEducation: 'education.txt',
    fileContact: 'contact_me.js',

    // About Me Content
    name: 'حازم سليمان',
    title: 'مهندس برمجيات متكامل (Full-Stack Engineer)',
    subtitle: 'أنظمة خلفية بلغة Java وواجهات TypeScript، مع اختبارات JUnit 5.',
    location: 'الجيزة، مصر',
    email: 'hazem.soliman.dev@gmail.com',
    openToWork: 'متاح للعمل عن بعد',
    aboutBio: 'مهندس برمجيات Full-Stack أركز على بناء أنظمة خلفية نظيفة بلغة Java وواجهات TypeScript موثوقة، مع دمج الذكاء الاصطناعي في المهام العملية الفعلية وليس كشكل جمالي. أتطور حالياً ضمن مسار RTU في شركة Raya IT وأسلّم كوداً مختبراً عبر Pull Requests وخطوط CI.',
    aboutCurrentlyLabel: 'المسار الحالي',
    aboutCurrently: 'متدرب هندسة برمجيات في Raya IT — مسار RTU للتكامل وتطوير البرمجيات (09/2026 – الحالي)؛ أتممت الأساسيات، Sprint 1 (Java)، وSprint 2 (Advanced Java).',
    aboutJavaLabel: 'Java والاختبارات',
    aboutJava: 'المساهمة في مشروع Sufra (منطق أكواد الخصم واختبارات JUnit 5 عبر Pull Requests) وبناء Transaction Pipeline (أنماط تصميم Java 21 مع GitHub Actions CI).',
    aboutContributedLabel: 'مشاريع الإنتاج والفرق',
    aboutContributed: 'بناء منصة MedFlow في XPilot (NestJS, Prisma, PostgreSQL) والمساهمة سابقاً في Otasky (سوق عمل حر حي) وKONTAINAR (نظام ERP/CRM من 4 منصات).',
    aboutEducationLabel: 'التعليم',
    aboutEducation: 'بكالوريوس نظم معلومات الأعمال — جامعة العاصمة (حلوان)، تخرج 2026 (المعدل: 81.64%).',
    aboutLeadership: 'الأدوار القيادية: قائد فريق في هاكاثون Digitopia 2025 (فريق من 5 أعضاء، تسليم MVP خلال 48 ساعة) وقائد مجموعة في مبادرة DEPI.',

    // Hero CTAs & Featured Hub
    ctaProjects: 'المشاريع المميزة',
    ctaAgent: 'اسأل المنسق',
    ctaContact: 'تواصل معي',
    featuredTitle: 'المشاريع المميزة',
    moreProjectsTitle: 'مشاريع الإنتاج والمشاريع الأخرى',
    filterAll: 'الكل',
    filterJava: 'Java',
    filterBackend: 'Backend و APIs',
    filterFullstack: 'Full-Stack',
    filterAi: 'AI وأدوات',
    openFileHint: 'عرض الملف ←',
    tierFeatured: 'مميز',
    tierMore: 'إضافي',

    // Skills Content
    skillsTitle: 'التقنيات التي أعمل بها',
    skillsLanguages: 'لغات البرمجة',
    skillsBackend: 'الواجهة الخلفية (Backend)',
    skillsTesting: 'الاختبارات والتكامل المستمر',
    skillsFrontend: 'الواجهة الأمامية (Frontend)',
    skillsDatabases: 'قواعد البيانات و ORMs',
    skillsCloud: 'السحابة و DevOps',
    skillsIntegrations: 'التكامل والربط',
    skillsAI: 'الذكاء الاصطناعي',

    // Projects list labels
    liveLink: 'معاينة مباشرة',
    repoLink: 'رابط الكود',
    linkRepo: 'رابط المستودع',
    linkFork: 'نسختي (Fork)',
    linkUpstream: 'المستودع الأصلي',
    linkLive: 'معاينة مباشرة',
    linkLiveSite: 'الموقع المباشر',
    linkApiDocs: 'توثيق API',
    privateRepo: 'مستودع خاص / عميل',
    projectAchievements: 'ما قمت ببنائه وأبرز الإنجازات',
    projectStack: 'التقنيات',

    // Projects Data (12 total)
    projects: {
      sufra: {
        title: 'Sufra — خدمة طلب طعام بلغة Java',
        shortDesc: 'مستودع Java مشترك مع الفريق — منطق أكواد الخصم واختبارات JUnit 5 عبر Pull Requests.',
        desc: 'قاعدة كود Java مشتركة مع الفريق؛ أساهم فيها عبر Pull Requests والاختبارات ومراجعة الكود.',
        bullets: [
          'تنفيذ منطق استخدام كود الخصم مرة واحدة لكل عميل في PromoEngine وCheckout (تم دمجه في المستودع الأصلي)، مع إضافة التحقق من رقم الهاتف في كلاس Phone المشترك.',
          'كتابة مجموعة اختبارات JUnit 5 بطول 118 سطراً تغطي التكرار والأكواد غير الصالحة.',
          'إضافة اختبارات JUnit لحساب رسوم التوصيل ومراجعة Pull Requests الخاصة بالزملاء بما فيها ميزة إشعارات التوصيل عبر SMS.'
        ]
      },
      transaction_pipeline: {
        title: 'Transaction Pipeline — محرك معالجة معاملات مرن',
        shortDesc: 'محرك Java 21 بدون أطر عمل يطبق أنماط التصميم وVirtual Threads مع GitHub Actions CI.',
        desc: 'خط معالجة معاملات غير قابلة للتعديل (immutable) مبني بلغة Java 21 بدون أطر عمل وبأنماط تصميم قياسية.',
        bullets: [
          'تدفق Chain of Responsibility: التحقق ← كشف الاحتيال ← الخصم ← التنفيذ، مع إيقاف فوري عند الرفض.',
          'قواعد Strategy قابلة للإضافة عبر واجهة TransactionRule الوظيفية.',
          'مستمعو Observer للتدقيق والسجلات والتنبيهات بعد كل معاملة.',
          'بناء الكائنات بنمط Builder مع استخدام Virtual Threads في Java 21 للمعالجة المتزامنة.',
          'اختبارات JUnit 5 تعمل تلقائياً عبر GitHub Actions.'
        ]
      },
      mosanada: {
        title: 'مساندة (Mosanada) — نظام فوترة SaaS متعدد المستأجرين',
        shortDesc: 'نظام اشتراكات مبني على القيد المزدوج مع عزل المستأجرين و19 ملف اختبار.',
        desc: 'واجهة خلفية لإدارة الاشتراكات متعددة المستأجرين مبنية على محاسبة القيد المزدوج، عزل البيانات على مستوى الصفوف، والعمليات المتكررة الآمنة (Idempotency).',
        bullets: [
          'عزل المستأجرين على مستوى الصفوف، الاعتراف المؤجل بالإيرادات، ودعم الدفعات الجزئية.',
          'فوترة Idempotent مع حماية نقاط الدفع باستخدام ترويسة Idempotency-Key.',
          'تقديم OpenAPI 3.0 JSON مع Swagger UI ومرجع Scalar التفاعلي.',
          '19 ملف اختبار (Unit & E2E) مع نجاح CI تلقائياً ضد PostgreSQL.'
        ],
        table: {
          title: 'قيود دفتر الأستاذ المزدوج',
          headers: ['الحدث', 'مدين (Debit)', 'دائن (Credit)'],
          rows: [
            ['إنشاء فاتورة', 'الذمم المدينة (Accounts Receivable)', 'إيرادات مؤجلة (Deferred Revenue)'],
            ['استلام دفعة', 'النقدية (Cash)', 'الذمم المدينة (Accounts Receivable)'],
            ['الاعتراف بالإيراد', 'إيرادات مؤجلة (Deferred Revenue)', 'إيرادات الاشتراكات (Subscription Revenue)']
          ]
        }
      },
      aldaleel_raqamee: {
        title: 'الدليل الرقمي (Aldaleel-Raqamee) — API حجز المخزون',
        shortDesc: 'واجهة Django REST عالية التزامن مع قفل صفوف يمنع البيع الزائد للمخزون.',
        desc: 'واجهة Django REST عالية التزامن لإدارة وحجز المخزون فوق PostgreSQL 16.',
        bullets: [
          'قفل على مستوى الصف باستخدام select_for_update ومعاملات ACID لمنع البيع الزائد عند التزامن مع إرجاع HTTP 409 عند التعارض.',
          'صلاحيات مبنية على الأدوار (Admin / Customer) مع إنشاء طلبات Idempotent.',
          'توثيق OpenAPI، واجهة متجر مبنية على نفس الـ API، وخط CI يختبر الحزمة ضد PostgreSQL 16.'
        ]
      },
      interactive_sprint_builder: {
        title: 'Interactive Sprint Builder — مهارة Claude',
        shortDesc: 'حزمة مهارة Markdown تحوّل المواضيع التقنية إلى دروس HTML تفاعلية ثنائية اللغة.',
        desc: 'تحويل أي موضوع تقني أو مستودع كود إلى درس HTML تفاعلي مستقل وثنائي اللغة (EN/AR) بدون اعتماديات خارجية.',
        bullets: [
          'مهارة (SKILL.md وثلاثة ملفات مرجعية) تخطط وتبني وتدمج دروس HTML في ملف واحد: رسوم أيزومترية متحركة، لوحة كود مميزة، بطاقات حقائق وتذكّر، وتبديل فوري EN/AR RTL.',
          'أربعة أوضاع عمل (/details و/build و/merge و/fix) لاتباع عملية منظمة واحدة بدلاً من الارتجال.',
          'نظام تصميم مخصص ودليل SVG أيزومتري ومخطط بيانات يضمن تناسق الدروس ودعمها للهاتف.'
        ]
      },
      kontainar: {
        title: 'KONTAINAR — منظومة توزيع وتجارة الجملة',
        shortDesc: 'نظام ERP/CRM وتجارة إلكترونية من 4 منصات (Next.js وReact 19 وLaravel 12).',
        desc: 'منظومة توزيع جملة متكاملة تضم 4 منصات مترابطة وواجهة REST API مركزية.',
        bullets: [
          'تجربة تسجيل دخول موحد (SSO) وتحليلات ثنائية اللغة للتجار والموردين.',
          'صلاحيات مركزية RBAC لـ 4 أدوار مختلفة عبر المنصات.',
          'إدارة متكاملة للمنتجات والطلبات والسلة والدفع بالاعتماد على MySQL وRedis.'
        ],
        table: {
          title: 'معمارية المنصات الأربع',
          headers: ['المنصة', 'التقنيات', 'الوصف'],
          rows: [
            ['Kontainar-Hub', 'Next.js 16, TypeScript, Tailwind, Zustand', 'بوابة التجار والموردين — SSO، تحليلات، ثنائية اللغة'],
            ['Kontainar-System', 'React 19, Material-UI', 'لوحة الإدارة — المنتجات، العلامات، الطلبات'],
            ['Hadoola-Store', 'Next.js 15', 'متجر العملاء — السلة وإتمام الدفع'],
            ['Backend API', 'Laravel 12, MySQL, Redis', 'REST API مركزي — RBAC لـ 4 أدوار']
          ]
        }
      },
      medflow: {
        title: 'MedFlow — منصة إدارة طبية (SaaS)',
        shortDesc: 'منصة طبية متعددة المستأجرين بُنيت في XPilot بـ 5 لوحات تحكم.',
        desc: 'بُنيت في XPilot — نظام طبي SaaS متعدد المستأجرين يضم 5 لوحات تحكم حسب الدور (المريض، الطبيب، الاستقبال، مدير العيادة، المدير العام).',
        bullets: [
          'نظام مصادقة متكامل: التسجيل، OTP عبر البريد، JWT refresh tokens، وOAuth.',
          'مصفوفة صلاحيات RBAC لـ 5 أدوار مختلفة داخل البوابة.',
          'معالج تهيئة العيادات بأسئلة ديناميكية.',
          'وحدة إدارة المخزون مع تنبيهات تلقائية عند انخفاض الكمية.',
          'محرك مواعيد الأطباء مع توليد الفترات الزمنية تلقائياً.',
          'العمل بنهج Agile مع مصمم ومطور وخطوط CI/CD.'
        ]
      },
      otasky: {
        title: 'Otasky — سوق عمل حر حي',
        shortDesc: 'منصة عمل حر حية ثنائية الجوانب ساهمت فيها ضمن فريق Mega Serve.',
        desc: 'منصة عمل حر حية (ويب وموبايل) ساهمت في تطويرها ضمن فريق Mega Serve.',
        bullets: [
          'بناء ميزات رئيسية بالواجهة الأمامية عبر عدة أقسام في المنصة الإنتاجية الحية.',
          'تصميم وبناء خدمات الامتثال الخلفية: الشروط، الخصوصية، وAPIs حل النزاعات.',
          'تطوير نظام دعم فني خلفي مع إدارة التذاكر وتتبع الحالات.',
          'إعادة هيكلة وحدة إدارة المستخدمين وتدفقات المصادقة والملف الشخصي.',
          'تنفيذ صفحات التسجيل باستخدام Custom Hooks وZustand وZod.',
          'التعاون ضمن بيئة Agile/Scrum مع مديري المنتج والمهندسين والمصممين.'
        ]
      },
      insightagent: {
        title: 'InsightAgent — ذكاء أعمال بوكيل ذكي',
        shortDesc: 'رفع CSV وتحويل الأسئلة إلى SQL ورسوم بيانية تفاعلية (NestJS + Prisma + Redis).',
        desc: 'منصة ذكاء أعمال: ارفع ملفات CSV، اسأل بلغة طبيعية، واحصل على رسوم بيانية فورية.',
        bullets: [
          'معالج رفع يحوّل ملفات CSV إلى جداول ديناميكية في PostgreSQL.',
          'كاشف ذكي لعلاقات JOIN لربط مجموعات البيانات المرفوعة تلقائياً.',
          'محوّل من اللغة الطبيعية إلى SQL باستخدام نموذج Groq Llama 3.3.',
          'واجهات عرض تلقائية للبيانات (جداول، أعمدة، دوائر، خطوط) عبر Recharts.',
          'واجهة تفاعلية تعرض خطوات تفكير الوكيل لحظياً.'
        ]
      },
      hireflow: {
        title: 'HireFlow — نظام تتبع متقدمين بالذكاء الاصطناعي',
        shortDesc: 'إدارة مرشحين Kanban وتقييم السير الذاتية بالذكاء الاصطناعي (Next.js + Prisma).',
        desc: 'نظام SaaS لتبسيط فرز المرشحين وتحليل السير الذاتية وتقييمها وإدارة مسار التوظيف بالذكاء الاصطناعي.',
        bullets: [
          'لوحة Kanban بالسحب والإفلات: تقديم ← فرز ← مقابلة ← عرض ← قبول/رفض.',
          'دمج Llama 3.3-70b عبر Groq لتحليل وتقييم السير الذاتية (0–100%) مقابل الوصف الوظيفي.',
          'توليد ملاحظات ذكية حول نقاط القوة والفجوات في السيرة الذاتية.',
          'جدولة مقابلات ذكية مع إشعارات بريدية تلقائية عبر Nodemailer.',
          'لوحة تحليلات لتوزيع الدرجات وحالات المرشحين.'
        ]
      },
      proposligo: {
        title: 'ProposliGo — مولّد عروض عمل بالذكاء الاصطناعي',
        shortDesc: 'توليد عروض مشاريع مخصصة بنبرات متعددة وفوترة رصيد عبر Polar.',
        desc: 'أداة ذكاء اصطناعي لإنشاء عروض عمل مخصصة للمستقلين بنظام رصيد واشتراكات.',
        bullets: [
          'محرك توليد عروض بنبرات اختيارية (مباشرة، احترافية، مختصرة).',
          'إعداد بوابة الدفع والاشتراكات بنظام النقاط عبر Polar.',
          'إدارة حسابات المستخدمين عبر Clerk مع أرشيف كامل للعروض السابقة.'
        ]
      },
      nexflow: {
        title: 'NexFlow — نظام تشغيل أعمال متكامل',
        shortDesc: 'منصة CRM ومخزون وفوترة PDF موحدة مع صلاحيات حسب الدور.',
        desc: 'منظومة CRM ومخزون وفوترة موحدة مع لوحات تحكم وصلاحيات RBAC لحظية.',
        bullets: [
          'لوحة صفقات Kanban بالسحب والإفلات باستخدام dnd-kit.',
          'إدارة مخزون ذرية مع سجلات تدقيق وتعديلات تلقائية.',
          'مولّد فواتير مع تصدير مباشر إلى PDF باستخدام jsPDF.',
          'لوحات تحكم مخصصة لعدة أدوار: عامة، فريق، شخصية، لوجستية، ومؤشرات مالية.',
          'مصادقة NextAuth.js v5 مع وضع دخول تجريبي سريع.'
        ]
      }
    },

    // Experience Data (5 entries matching README)
    experienceTitle: 'الخبرة المهنية',
    expRoleLabel: 'الوظيفة:',
    expCompanyLabel: 'الشركة:',
    expPeriodLabel: 'الفترة:',
    expTypeLabel: 'النوع:',
    experience: [
      {
        role: 'متدرب هندسة برمجيات',
        company: 'Raya IT (برنامج RTU)',
        period: '09/2026 – الحالي',
        type: 'القاهرة',
        desc: 'مسار RTU للتكامل وتطوير البرمجيات. إتمام مرحلة الأساسيات وSprint 1 (Java) وSprint 2 (Advanced Java) مع التركيز على Clean Code، أنماط التصميم، اختبارات JUnit 5، وسير عمل Pull Requests.'
      },
      {
        role: 'مطور Full-Stack',
        company: 'XPilot (MedFlow)',
        period: '04/2026 – 05/2026',
        type: 'عن بعد (دبي)',
        desc: 'بناء منصة MedFlow الطبية (SaaS) باستخدام NestJS وPrisma وPostgreSQL وNext.js، وتصميم تهيئة العيادات وصلاحيات 5 لوحات تحكم ومواعيد الأطباء وتنبيهات المخزون.'
      },
      {
        role: 'متدرب مطور Full-Stack',
        company: 'Mega Serve (Otasky)',
        period: '02/2026 – 03/2026',
        type: 'عن بعد (أستراليا)',
        desc: 'المساهمة في ميزات الواجهة الأمامية وخدمات الامتثال الخلفية لمنصة Otasky الحية، بما فيها APIs حل النزاعات ونظام التذاكر وإعادة هيكلة المصادقة.'
      },
      {
        role: 'متدرب مطور Full-Stack',
        company: 'Pencil Studio',
        period: '09/2025 – 01/2026',
        type: 'عن بعد (مصر)',
        desc: 'تطوير تطبيقات ويب متجاوبة وأنظمة CRM وبوابات إدارة خلفية، والمساهمة في منظومات ERP/CRM متعددة المنصات وتكاملات API.'
      },
      {
        role: 'متدرب خدمة عملاء',
        company: 'بنك مصر',
        period: '07/2023 – 08/2023',
        type: 'تدريب ميداني',
        desc: 'التدرب على العمليات المصرفية، علاقات العملاء، إدخال البيانات المالية، وإجراءات الخدمة.'
      }
    ],

    // Education Data
    educationTitle: 'التعليم والتدريب',
    eduSchool: 'المؤسسة',
    eduProgram: 'البرنامج',
    eduGrade: 'التقدير / الحالة',
    education: [
      {
        school: 'جامعة العاصمة (حلوان)',
        program: 'بكالوريوس نظم معلومات الأعمال (2022–2026)',
        grade: '81.64% (جيد جداً)'
      },
      {
        school: 'معهد الاتصالات القومي (NTI)',
        program: 'معسكر MEAN Stack (120 ساعة)',
        grade: '100% (امتياز)'
      },
      {
        school: 'مبادرة رواد مصر الرقمية (DEPI)',
        program: 'معسكر React/MERN Stack (200 ساعة)',
        grade: 'ممتاز'
      }
    ],

    // Leadership Data
    leadershipTitle: 'القيادة والهاكاثونات',
    leadership: [
      {
        role: 'قائد الفريق',
        org: 'هاكاثون Digitopia 2025',
        desc: 'قيادة فريق من 5 أعضاء لتصميم وبرمجة وعرض منتج MVP خلال 48 ساعة.'
      },
      {
        role: 'قائد المجموعة',
        org: 'مبادرة رواد مصر الرقمية (DEPI)',
        desc: 'تنسيق ودعم مجموعة مكونة من 18 مطوراً خلال منهج MERN Stack.'
      }
    ],

    // Contact Form Labels
    contactTitle: 'تواصل معي',
    contactSubtitle: 'أرسل لي رسالة مباشرة أو تواصل عبر المنصات المهنية.',
    contactName: 'الاسم',
    contactEmail: 'البريد الإلكتروني',
    contactMessage: 'الرسالة',
    contactSubmit: 'إرسال الرسالة',
    contactSending: 'جاري الإرسال...',
    contactInfoTitle: 'معلومات التواصل المباشر',
    contactLocation: 'الموقع: الجيزة، مصر',
    contactAvailable: 'الحالة: متاح للعمل عن بعد',
    socialLinks: 'الشبكات المهنية',

    // Agent Mode / Orchestrator
    agentModeBtn: 'وضع الوكيل',
    agentTitle: 'المنسّق',
    agentBadge: 'دليل محلي ذكي',
    agentWelcome: 'اسألني عن أعمال حازم في Java والاختبارات، أنظمة الـ Backend، مشاريع الـ SaaS، الخبرة، أو طرق التواصل. أوجّه سؤالك عبر مساحة العمل وأفتح لك الملفات المناسبة مباشرة.',
    agentPlaceholder: 'اسأل عن المشاريع، المهارات، الخبرة...',
    agentSend: 'إرسال',
    agentClose: 'إغلاق المنسق',
    agentTraceRoute: 'تحليل السؤال',
    agentTraceScan: 'فحص فهرس الملفات',
    agentTraceSynth: 'تجهيز الملخص',
    agentPrompts: [
      { id: 'why_hire', label: 'لماذا حازم؟', query: 'ملخص سريع عن حازم للمقابلة والتوظيف' },
      { id: 'java', label: 'Java و JUnit 5', query: 'اعرض مشاريع حازم في Java والاختبارات' },
      { id: 'backend', label: 'Backend وأنظمة', query: 'أخبرني عن مشاريع Backend وLedger وAPIs' },
      { id: 'experience', label: 'الخبرة والتعليم', query: 'لخص خبرته العملية وتعليمه' },
      { id: 'contact', label: 'التواصل', query: 'كيف أتواصل مع حازم؟' }
    ],
    agentReplies: {
      overview: 'حازم سليمان **مهندس برمجيات Full-Stack** مقيم في الجيزة، مصر (بكالوريوس BIS عام 2026 بتقدير 81.64%)، ومتدرب حالياً في **Raya IT** (مسار RTU). يجمع بين صرامة **Java 17/21 وJUnit 5** وبناء منتجات حية بـ **NestJS وDjango REST وReact/Next.js وPostgreSQL**.',
      java: 'يتركز مسار Java والاختبارات في **Sufra** (مستودع فريق مشترك — منطق أكواد الخصم + اختبارات JUnit 5 بطول 118 سطراً عبر PRs) و**Transaction Pipeline** (محرك Java 21 بدون أطر عمل يطبق Chain of Responsibility وStrategy وObserver وBuilder وVirtual Threads مع GitHub Actions CI).',
      backend: 'في معمارية الـ Backend راجع **Mosanada** (نظام فوترة SaaS متعدد المستأجرين على القيد المزدوج مع Idempotency-Key وSwagger + Scalar و19 ملف اختبار) و**Aldaleel-Raqamee** (API حجز مخزون بـ Django REST وقفل صفوف PostgreSQL 16 يرجع HTTP 409 بدل البيع الزائد).',
      fullstack: 'على مستوى Full-Stack وERP، تضم منظومة **KONTAINAR** أربع منصات (Next.js 16 وReact 19/MUI وNext.js 15 وLaravel 12 + MySQL/Redis). وفي الخبرة الإنتاجية: **MedFlow** (XPilot، خمس لوحات تحكم) و**Otasky** (Mega Serve، سوق حي) بالإضافة إلى **NexFlow**.',
      ai: 'يبني حازم الذكاء الاصطناعي للمهام العملية: **Interactive Sprint Builder** (مهارة Claude لتحويل المواضيع لدروس HTML أيزومترية ثنائية اللغة)، **InsightAgent** (تحويل CSV لاستعلامات SQL ورسوم بيانية)، **HireFlow** (فرز سير ذاتية)، و**ProposliGo** (مولد عروض بـ Polar).',
      experience: '5 محطات مهنية: **Raya IT** (متدرب RTU، 09/2026–الحالي)، **XPilot / MedFlow** (04–05/2026، دبي عن بعد)، **Mega Serve / Otasky** (02–03/2026، أستراليا عن بعد)، **Pencil Studio** (09/2025–01/2026، مصر عن بعد)، و**بنك مصر** (07–08/2023). التعليم: جامعة العاصمة BIS (81.64%)، NTI MEAN (100%)، وDEPI MERN (ممتاز).',
      skills: 'المهارات الأساسية: **Java وTypeScript وJS وPHP وPython وSQL**؛ خلفية (**NestJS وNode وExpress وFastAPI وLaravel**)؛ اختبارات (**JUnit 5 وMaven وGitHub Actions وPostman**)؛ واجهات (**React وNext.js وAngular وTailwind**)؛ بيانات (**PostgreSQL وMySQL وMongoDB وRedis وPrisma وDrizzle وSequelize**)؛ وسحابة وAI (**AWS وDocker وFirebase وGroq وOpenAI**).',
      contact: 'حازم **متاح لفرص العمل عن بعد**. تواصل مباشرة عبر `hazem.soliman.dev@gmail.com` أو LinkedIn/GitHub، أو افتح `contact_me.js` لإرسال رسالة من داخل مساحة العمل.'
    }
  }
};
