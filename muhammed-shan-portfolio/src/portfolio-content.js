export const profile = {
  name: 'Muhammed Shan',
  url: 'https://muhammedshan.online/',
  email: 'muhammedshan930o@gmail.com',
  github: 'https://github.com/muhammedshann',
  linkedin: 'https://www.linkedin.com/in/muhammedshan-',
  roles: ['Senior Software Developer', 'Forward-Deployed Engineer', 'Product Developer'],
  title: 'Muhammed Shan | Forward-Deployed Engineer & Product Developer',
  summary: 'I build web and mobile products, work directly with customers, and turn what I learn into decisions about what to build next.',
  stack: 'I use React and Next.js for web apps, React Native and Expo for mobile apps, and Django or Node.js for backends. My projects use PostgreSQL, Supabase, and MongoDB for data.',
  bio: 'I’m a developer based in Kerala, India. My work spans building software, building an AI education program from the ground up, and working directly with customers and learners.',
  nextRole: 'I’m looking to join a team with a real customer problem to solve. I want to help shape what we build, write the software, and stay close to customers as we grow the product and the company.',
  description: 'Muhammed Shan is a software developer, forward-deployed engineer, and product developer with experience building web and mobile products and leading an AI-assisted development course.',
};

export const experience = {
  title: 'Building products with customers',
  focus: 'Software development · Customer delivery · AI education',
  duration: '1 year',
  roles: ['Senior Developer', 'Forward-Deployed Engineer', 'AI Mentor'],
  summary: 'I spent a year developing software, working directly with customers, and building an AI-assisted development course from idea to launch. My work covered engineering, product development, sales conversations, and mentoring.',
  responsibilities: [
    {
      title: 'Build software products',
      description: 'I developed web applications and business software, from learning management to employee management systems.',
    },
    {
      title: 'Design and launch AI courses',
      description: 'I designed the curriculum and created lessons on using AI tools to build websites and mobile apps.',
    },
    {
      title: 'Work directly with customers',
      description: 'I managed leads and client relationships, handled sales conversations, and explained what learners could expect from the course.',
    },
    {
      title: 'Mentor developers and learners',
      description: 'I taught web and mobile development with AI tools and guided learners as they worked on their projects.',
    },
  ],
};

export const skills = [
  {
    area: 'Web',
    tools: 'React, Next.js, TypeScript',
    example: 'I built the Indiagram web app for browsing posts, stories, and reels.',
  },
  {
    area: 'Mobile',
    tools: 'React Native, Expo',
    example: 'I built Indiagram’s mobile app for iOS and Android.',
  },
  {
    area: 'Backend',
    tools: 'Python, Django REST Framework, Node.js, Express',
    example: 'I built VelVault’s checkout and purchase-only downloads with Django, and the WhereIsMyMenu API with Express.',
  },
  {
    area: 'Databases',
    tools: 'PostgreSQL, Supabase, MongoDB',
    example: 'I used PostgreSQL for VelVault purchases, Supabase to control access to Indiagram data, and MongoDB for WhereIsMyMenu.',
  },
  {
    area: 'AI tools',
    tools: 'OpenAI, Gemini, Whisper',
    example: 'Findiff drafts Git commit messages. Echo Note turns speech into text.',
  },
];

export const projectsData = [
  {
    title: "Delta AI Academy LMS",
    category: "Full Stack",
    badge: "Learning Management System",
    accent: "#4f46e5",
    description: "A web app where students browse, buy, and watch courses. Admins manage courses, student accounts, and access. Students need approval to access the course from multiple devices at the same time.",
    tags: [],
    liveUrl: "https://deltaaiacademy.ai/",
  },
  {
    title: "Employee Management System",
    demo: "/project-demos/hrms-delta.mp4",
    category: "Full Stack",
    badge: "Human Resources Management System",
    accent: "#0f766e",
    description: "A human resources management system (HRMS) that gives HR teams one place to manage employee records and day-to-day HR operations. It detects the device and location employees use to access the system.",
    tags: [],
  },
  {
    title: "VelVault",
    demo: "/project-demos/velvault.mp4",
    category: "Full Stack",
    badge: "Digital Marketplace",
    accent: "#3b82f6",
    description: "Buy digital products with Razorpay and download purchased files from a personal library. The server checks access before serving each file.",
    tags: ["Python", "Django", "DRF", "PostgreSQL", "React", "Razorpay"],
    github: "https://github.com/shanmuhammedd03-web/velvault",
    liveUrl: "https://velvault.vercel.app/"
  },
  {
    title: "Indiagram",
    demo: "/project-demos/indiagram.mp4",
    category: "Social & Mobile",
    badge: "Social Platform",
    accent: "#ec4899",
    description: "A social app for web and mobile with posts, stories, reels, and direct messages. Supabase row-level security controls who can read or change each record.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase", "React Native", "Expo"],
    github: "https://github.com/shanmuhammedd03-web/indiagram",
    liveUrl: "https://indiagram-six.vercel.app/"
  },
  {
    title: "EduFlow",
    demo: "/project-demos/eduflow.mp4",
    category: "Full Stack",
    badge: "EdTech Platform",
    accent: "#a855f7",
    description: "A learning workspace where students can take notes, get AI assistance, and learn together.",
    tags: ["Python", "Django", "PostgreSQL", "React", "Razorpay"],
    github: "https://github.com/muhammedshann/EduFlow.git",
    liveUrl: "https://fresheasy.online/"
  },
  {
    title: "Fresh Easy",
    demo: "/project-demos/fresh-easy.mp4",
    category: "Full Stack",
    badge: "E-Commerce",
    accent: "#10b981",
    description: "An online store with Razorpay checkout, inventory tracking, and order management.",
    tags: ["Python", "Django", "PostgreSQL", "Razorpay", "Tailwind"],
    github: "https://github.com/muhammedshann/fresheasy.git",
    liveUrl: ""
  },
  {
    title: "Echo Note",
    demo: "/project-demos/echo-note.mp4",
    category: "AI & Tools",
    badge: "AI Transcription",
    accent: "#06b6d4",
    description: "A transcription app that turns speech into text using OpenAI Whisper.",
    tags: ["Python", "Django", "React", "OpenAI", "PostgreSQL"],
    github: "https://github.com/muhammedshann/echo-note",
    liveUrl: ""
  },
  {
    title: "WhereIsMyMenu",
    demo: "/project-demos/where-is-my-menu.mp4",
    category: "Full Stack",
    badge: "Restaurant Tech",
    accent: "#f59e0b",
    description: "A digital menu platform that lets diners scan a QR code and browse dishes from their phone.",
    tags: ["React", "Node.js", "JavaScript", "MongoDB", "Express", "REST API"],
    github: "https://github.com/muhammedshann/whereismymenu",
    liveUrl: "https://whereismymenu.muhammedshan.info"
  },
  {
    title: "Signalroom (TradingSignals)",
    demo: "/project-demos/trading-signals.mp4",
    category: "Full Stack",
    badge: "Membership Platform",
    accent: "#2563eb",
    description: "A membership platform for a trading research community, with plan purchases, payment verification, member accounts and Telegram access management.",
    tags: ["Next.js", "TypeScript", "Supabase", "Razorpay", "Telegram"],
    github: "https://github.com/muhammedshann/trading-signals"
  },
  {
    title: "Findiff",
    category: "AI & Tools",
    badge: "Developer CLI",
    accent: "#8b5cf6",
    description: "A command-line tool that reads staged Git changes and drafts a conventional commit message using OpenAI or Gemini. Run it with npx findiff.",
    tags: ["Node.js", "JavaScript", "CLI", "AI", "OpenAI", "Gemini", "Git"],
    github: "https://github.com/muhammedshann/findiff",
    liveUrl: "https://www.npmjs.com/package/findiff"
  },
];

export const selectedProjects = [
  'Delta AI Academy LMS',
  'Employee Management System',
  'VelVault',
  'EduFlow',
  'Fresh Easy',
  'WhereIsMyMenu',
  'Echo Note',
  'Signalroom (TradingSignals)',
].map(title => projectsData.find(project => project.title === title));

export const faqsData = [
  {
    q: 'What does Muhammed Shan do?',
    a: 'I’m a software developer, forward-deployed engineer, and product developer based in Kerala, India. I build web and mobile apps, APIs, and AI tools.',
  },
  {
    q: 'What does a forward-deployed engineer do?',
    a: 'A forward-deployed engineer works directly with customers to understand their workflow, connect software to their existing systems, and refine it based on what happens during rollout.',
  },
  {
    q: 'What did you do as an AI mentor?',
    a: 'I designed the curriculum and mentored learners as they built websites and mobile apps with AI coding tools.',
  },
  {
    q: 'What technologies do you work with?',
    a: profile.stack,
  },
  {
    q: 'Can you help define the first version of a product?',
    a: 'Yes. I start with the people who will use it and the task they need to complete. Then I help choose the features to build first and test the workflow with users.',
  },
  {
    q: 'What kind of role are you looking for next?',
    a: profile.nextRole,
  },
];
