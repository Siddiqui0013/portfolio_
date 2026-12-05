import sellioWebImg from '../images/p1.jpg';
import sellioExtImg from '../images/p2.jpg';
import mindCanvasImg from '../images/p3.jpg';
import ewlCrmImg from '../images/p4.png';
import pubbliImg from '../images/p8.png';

export const PROFILE = {
  name: 'Muhammad Asif',
  shortName: 'Asif',
  initials: 'MA',
  role: 'Full-Stack Web & AI Engineer',
  headline: 'I build production-ready Full-Stack Web Apps & AI Integrations',
  subheadline:
    'Helping startups, agencies, and founders ship fast, reliable Next.js/MERN web applications and practical LLM or computer-vision workflows—from architecture to deployment.',
  email: 'asifm8702@gmail.com',
  github: 'https://github.com/siddiqui0013',
  linkedin: 'https://linkedin.com/in/asif-tahir-198044275',
  location: 'Islamabad, Pakistan (UTC+5 · Working Globally)',
  availability: 'Available for freelance projects',
  responseTime: '< 24h response',
  experienceSummary: '3+ yrs production',
  degreeSummary: 'MS in AI ',
  photoPath: '/profile.jpg',
  formspreeEndpoint: 'https://formspree.io/f/mqpbkqaj',
};

export const HERO_STACK = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'FastAPI',
  'Python',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'AWS',
];

export const SERVICES = [
  {
    id: 'full-stack',
    title: 'Full-Stack Web Applications',
    summary:
      'End-to-end SaaS platforms, client portals, and internal dashboards engineered for speed, security, and maintainability.',
    deliverables: [
      'SaaS MVPs & web apps with Next.js, React, and TypeScript',
      'REST APIs, auth & database architecture (Node.js, FastAPI, MongoDB, SQL)',
      'Role-based dashboards, CRMs & third-party API integrations',
      'Cloud deployment, AWS automation & performance tuning',
    ],
    idealFor: 'Founders & teams launching a new product or replacing brittle spreadsheets.',
  },
  {
    id: 'ai-integrations',
    title: 'AI Integrations & Intelligent Workflows',
    summary:
      'Practical AI features wired cleanly into your existing web product—focused on reliability, cost control, and real user value.',
    deliverables: [
      'LLM-powered document, slide & content generation',
      'Multimodal AI analysis for text & inspection image evaluation',
      'Custom AI assistants, structured extraction & workflow automation',
      'Production Python & FastAPI AI backends integrated with React/Next.js',
    ],
    idealFor: 'Businesses automating manual review, reporting, or content creation.',
  },
];

export const PROJECTS = [
  {
    id: 'pubbli',
    title: 'Pubbli',
    category: 'Full-Stack',
    featured: true,
    image: pubbliImg,
    imageAlt: 'Pubbli creator-brand marketplace dashboard',
    tagline: 'Creator-brand collaboration marketplace with automated media pipelines.',
    problem:
      'Brands and creators needed a central marketplace to manage campaign briefs, deliverables, and protected creator media across multiple social platforms.',
    solution:
      'Built a full-stack marketplace platform with campaign discovery, creator workflows, social platform integrations, and automated serverless media watermarking.',
    highlights: [
      'Implemented AWS Lambda functions to automatically watermark uploaded creator content',
      'Integrated TikTok, Instagram, and YouTube campaign tracking workflows',
      'Built responsive marketplace filtering, wallet views, and campaign management UI',
    ],
    stack: ['MERN', 'AWS Lambda', 'Tailwind CSS', 'Ant Design'],
    liveUrl: 'https://creator.pubbli.com',
    repoUrl: '',
    repoLabel: '',
    isPrivate: false,
  },
  {
    id: 'clearsite',
    title: 'Clearsite',
    category: 'AI Systems',
    featured: false,
    image: null,
    customImagePath: '/projects/clearsite.png',
    imageAlt: 'Clearsite AI site hazard inspection platform preview',
    tagline: 'Multimodal AI site safety and hazard detection platform for field teams.',
    problem:
      'Site technicians and supervisors spent hours manually reviewing field notes and inspection photos to catch safety hazards before incidents occurred.',
    solution:
      'Engineered an AI-assisted inspection web application combining a Next.js supervisor portal with a Python FastAPI service analyzing both textual logs and site imagery.',
    highlights: [
      'Multimodal AI analysis evaluating site descriptions and uploaded inspection images',
      'Dedicated workflows for field technicians and site supervisors to review flagged hazards',
      'FastAPI inference backend paired with a clean Next.js + Ant Design dashboard',
    ],
    stack: ['Next.js', 'FastAPI', 'AI / Vision', 'Ant Design'],
    liveUrl: '',
    repoUrl: '',
    repoLabel: '',
    isPrivate: true,
  },
  {
    id: 'mindcanvas-ai',
    title: 'MindCanvas AI',
    category: 'AI Systems',
    featured: false,
    image: mindCanvasImg,
    imageAlt: 'MindCanvas AI document and slide generation interface',
    tagline: 'AI-powered document and presentation deck generator from prompts or files.',
    problem:
      'Teams wanted to turn rough outlines, pasted notes, or imported articles into structured documents and slide decks without starting from blank templates.',
    solution:
      'Built a full-stack MERN + Python application integrating the OpenAI API for multi-mode generation, editing, and persistent workspace storage.',
    highlights: [
      'Supports prompt generation, pasted text conversion, and file import workflows',
      'Managed OpenAI API orchestration, prompt formatting, and backend persistence',
      'Clean document management table with themes, templates, and rapid creation modal',
    ],
    stack: ['MERN', 'Python', 'OpenAI API', 'Tailwind CSS'],
    liveUrl: 'https://mindcanvas-ai.vercel.app/',
    repoUrl: '',
    repoLabel: '',
    isPrivate: false,
  },
  {
    id: 'sellioamz-suite',
    title: 'SellioAMZ Suite',
    category: 'Full-Stack',
    featured: false,
    image: sellioWebImg,
    secondaryImage: sellioExtImg,
    secondaryCaption: 'Companion Chrome Extension surfacing live ASIN analytics directly on Amazon product pages.',
    imageAlt: 'SellioAMZ profit and product analytics dashboard',
    tagline: 'Amazon seller analytics web dashboard & companion Chrome Extension.',
    problem:
      'Amazon sellers needed unified profit/inventory analytics alongside quick in-browser product metrics while browsing live Amazon listings.',
    solution:
      'Developed both the React + Firebase web analytics dashboard and a companion Chrome Extension delivering instant ASIN rank, pricing, and calculator insights.',
    highlights: [
      'Interactive profit trends, inventory tracking, and listing optimizer dashboard',
      'Companion Chrome Extension rendering live rank, price, and margin calculators on Amazon',
      'Real-time Firebase synchronization across web portal and browser extension',
    ],
    stack: ['React', 'Firebase', 'Chrome Extension', 'Tailwind CSS'],
    liveUrl: 'https://amazon-seller-tool.vercel.app/',
    repoUrl: 'https://github.com/Siddiqui0013/AMZ-Chrome-Extension',
    repoLabel: 'Extension Repo',
    isPrivate: false,
  },
  {
    id: 'ewl-crm',
    title: 'EWL Internal CRM',
    category: 'Full-Stack',
    featured: false,
    image: ewlCrmImg,
    imageAlt: 'EWL Internal CRM multi-role analytics dashboard',
    tagline: 'Multi-role agency CRM for sales, HR, attendance, and team operations.',
    problem:
      'Growing agency teams needed one internal portal unifying daily attendance, sales targets, meeting logs, and cross-department messaging.',
    solution:
      'Built a role-based MERN CRM featuring tailored dashboards for BDOs, HR, Developers, and Designers with live team communication.',
    highlights: [
      'Role-specific dashboards for BDOs, HR, Developers, and Designers',
      'Daily check-in/check-out, sales target reporting, meetings, and team inbox',
      'Built with MERN, ShadCN UI, Tailwind CSS, and real-time WebSocket updates',
    ],
    stack: ['MERN', 'Tailwind CSS', 'ShadCN UI', 'WebSockets'],
    liveUrl: 'https://ewl-crm.vercel.app/',
    repoUrl: '',
    repoLabel: '',
    isPrivate: false,
  },
];

export const EXPERIENCE = [
  {
    company: 'Octaloops Technologies',
    role: 'Full-Stack Developer',
    period: 'Jun 2025 – Present',
    summary:
      'Developing and maintaining production frontend and backend systems—leading architecture, database configuration, deployment, and ongoing feature delivery.',
    stack: ['React.js', 'Next.js', 'Node.js', 'FastAPI', 'MongoDB'],
  },
  {
    company: 'EON Weave Labs',
    role: 'Full-Stack Developer',
    period: 'Aug 2024 – May 2025',
    summary:
      'Delivered multiple client-facing frontend and backend web applications alongside cross-functional product and design teams.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Firebase', 'ShadCN UI'],
  }
  // {
  //   company: 'EV Square',
  //   role: 'Web Developer Intern',
  //   period: 'Jun 2024 – Jul 2024',
  //   summary:
  //     'Built responsive user interfaces and collaborated with backend engineers to ship production API integrations.',
  //   stack: ['React.js', 'Tailwind CSS'],
  // },
];

export const EDUCATION = [
  {
    degree: 'MS in Artificial Intelligence',
    institution: 'Bahria School of Engineering and Applied Sciences',
    period: '2026 – Present',
  },
  {
    degree: 'BS in Information Technology',
    institution: 'University of Gujrat',
    period: '2020 – 2024',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'ShadCN UI', 'Redux Toolkit'],
  },
  {
    label: 'Backend & Cloud',
    items: ['Node.js', 'Express', 'FastAPI', 'Python', 'AWS Lambda', 'Firebase'],
  },
  {
    label: 'AI & Databases',
    items: ['LLMs', 'Machine Learning', 'Chat bots', 'MongoDB', 'PostgreSQL'],
  },
  {
    label: 'Additional',
    items: ['Git & GitHub', 'REST APIs', 'Chrome Extensions', 'WebSockets'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scope & Architecture',
    description:
      'We align on goals, user flows, and a clear technical plan with fixed milestones before writing code.',
  },
  {
    step: '02',
    title: 'Weekly Milestones & Demos',
    description:
      'You get regular staging deployments and async updates so there are zero surprises on progress.',
  },
  {
    step: '03',
    title: 'Production Launch & Support',
    description:
      'Clean, documented code deployed to your cloud/Vercel with post-launch handoff and ongoing support.',
  },
];
