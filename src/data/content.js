// All portfolio content lives here so it can be updated without touching components.
// Project details were checked against each public repository on GitHub.

export const profile = {
  name: 'Aun Shamsi',
  initials: 'AS',
  location: 'Karachi, Pakistan',
  github: 'https://github.com/Aun2005',
  githubUser: 'Aun2005',
  linkedin: 'https://www.linkedin.com/in/aun-shamsi-03261a38b/',
  email: 'aunshamsi2005@gmail.com',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const projects = [
  {
    id: 'nexus',
    featured: true,
    badge: 'Featured Project',
    name: 'Nexus AI',
    subtitle: 'Advanced RAG Knowledge Assistant',
    category: 'AI Engineering',
    status: 'Live',
    visual: 'rag',
    image: 'projects/nexus.jpg',
    imageAlt: 'Nexus AI sign-in screen in a browser window',
    accent: ['#4C8C89', '#64B5E8'],
    description:
      'A document-based AI knowledge assistant. Users upload PDF documents and ask questions about their contents; the app retrieves the most relevant passages and uses an AI model to generate context-aware answers through Retrieval-Augmented Generation.',
    features: [
      'PDF uploading and document management',
      'AI-powered question answering with RAG',
      'Semantic vector search',
      'OCR text extraction for scanned PDFs',
      'User authentication',
      'User-specific document storage',
      'Conversational answers with chat history',
      'Cloud-based PDF storage',
      'Deployed frontend and backend',
    ],
    tech: [
      'Python', 'FastAPI', 'React', 'Vite', 'Google Gemini API', 'Gemini Embeddings', 'FAISS',
      'Firebase Authentication', 'Supabase Storage', 'PyMuPDF', 'Tesseract OCR', 'Vercel', 'Render',
    ],
    links: {
      github: 'https://github.com/Aun2005/RAG-AGENT',
      live: 'https://rag-agent-gold-chi.vercel.app/',
      backend: 'https://rag-agent-l74e.onrender.com',
    },
  },
  {
    id: 'asaaniyat',
    badge: 'Hackathon Project',
    name: 'Asaaniyat',
    subtitle: 'Agentic AI Home Services Platform',
    category: 'Agentic AI',
    status: 'Hackathon',
    visual: 'agents',
    image: 'projects/asaaniyat.jpg',
    imageAlt: 'Asaaniyat app icon on the team’s green brand artwork',
    accent: ['#1E9E63', '#E2B451'],
    description:
      'A multilingual, AI-powered home-services platform built by a team, helping users find and book local service providers. An eight-stage pipeline of specialised agents interprets requests, resolves locations, ranks providers and coordinates the workflow.',
    achievement:
      '5th place, Karachi Region — AI Seekho Google Antigravity Hackathon 2026, among 200+ teams.',
    role: 'Team member, with involvement in Quality Assurance.',
    features: [
      'Multi-agent architecture',
      'Shared context state',
      'Intent parsing',
      'Location resolution',
      'Service-provider ranking',
      'Multilingual interaction',
      'Workflow orchestration',
    ],
    featuresLabel: 'Key concepts',
    tech: ['React Native (Expo)', 'Express', 'SQLite', 'Gemini / Groq LLMs', 'React admin dashboard', 'Google Cloud Run'],
    links: { github: 'https://github.com/Asad101001/Asaaniyat', githubLabel: 'Team repo' },
  },
  {
    id: 'receiptledger',
    name: 'ReceiptLedger',
    subtitle: 'Intelligent Receipt Management System',
    category: 'Software Engineering',
    status: 'In Development',
    visual: 'document',
    image: 'projects/receiptledger.jpg',
    imageFit: 'contain',
    imageAlt: 'ReceiptLedger mobile screens: ledger, receipt capture and review',
    accent: ['#6C7BF0', '#9C8CF5'],
    description:
      'An academic software project (SPM course, University of Karachi) that turns photos of printed and handwritten receipts into structured, categorised spending data — combining a mobile capture app, OCR pipelines and AI-assisted receipt understanding.',
    role: 'Project Manager / SPM & Operations Co-Lead',
    features: [
      'Receipt image capture and processing',
      'OCR-based text extraction',
      'AI-assisted receipt understanding',
      'Urdu and English receipt classification',
      'Confidence-based review workflow',
      'Human review for low-confidence results',
    ],
    tech: ['Flutter', 'Python', 'FastAPI', 'React', 'Vite', 'OpenCV', 'OCR', 'Gemini Vision'],
    links: { github: 'https://github.com/Aun2005/ReceiptLedger' },
  },
  {
    id: 'imtiaz',
    name: 'Imtiaz Queue Simulation',
    subtitle: 'Retail checkout queue simulation',
    category: 'Academic Projects',
    status: 'Completed',
    visual: 'queue',
    accent: ['#F2B84B', '#F0806A'],
    description:
      'A C# WinForms simulation of the checkout area at Imtiaz Super Store. Customers arrive, wait in a FIFO queue, and are served by the first of three cashiers to become free — with live statistics and an animated interface.',
    features: [
      'FIFO queue with three cashier servers',
      'Exponentially distributed customer arrivals',
      'Random service times per customer',
      'Start, pause and reset controls',
      'Adjustable simulation speed and arrival rate',
      'Live statistics and animated UI',
    ],
    tech: ['C#', '.NET 8', 'WinForms', 'Queue Data Structure'],
    links: { github: 'https://github.com/Aun2005/Imtiaz-Queue-Simulation' },
  },
]

export const skillGroups = [
  { title: 'Programming Languages', icon: 'Code2', items: ['Python', 'Java', 'C++', 'C#', 'HTML', 'CSS'] },
  {
    title: 'AI & Generative AI',
    icon: 'Sparkles',
    items: [
      'Large Language Models', 'Generative AI', 'Retrieval-Augmented Generation', 'AI Agents',
      'Agentic AI Concepts', 'Prompt Engineering', 'Embeddings', 'Vector Search',
      'Multi-Agent Systems Concepts', 'AI Workflow Orchestration',
    ],
  },
  { title: 'Frameworks & Technologies', icon: 'Layers', items: ['FastAPI', 'React', 'Vite', 'Flutter', 'FAISS', 'Firebase', 'Supabase'] },
  { title: 'AI Tools & APIs', icon: 'Cpu', items: ['Google Gemini API', 'Gemini Embeddings', 'Gemini Vision'] },
  { title: 'Development Tools', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'REST APIs', 'Postman'] },
]

export const exploring = [
  { label: 'Agentic AI Engineering', icon: 'Bot' },
  { label: 'AI Agent Architecture', icon: 'Network' },
  { label: 'Multi-Agent Systems', icon: 'Users' },
  { label: 'LLM Tool Calling', icon: 'Wrench' },
  { label: 'AI Orchestration', icon: 'Workflow' },
  { label: 'Advanced RAG Architectures', icon: 'Database' },
  { label: 'API Integration', icon: 'Plug' },
  { label: 'AI Application Development', icon: 'AppWindow' },
  { label: 'Cloud Deployment', icon: 'Cloud' },
]

export const experience = [
  {
    role: 'Software Quality Assurance Engineer Intern',
    company: 'OVAL',
    description:
      'During my internship at OVAL, I gained practical exposure to software quality assurance, testing workflows, test case design, and bug reporting. This experience helped me understand the importance of software quality and structured testing in the development lifecycle.',
    points: [
      'Software quality assurance',
      'Testing web and mobile applications',
      'Test case design',
      'Bug identification and reporting',
      'QA processes and testing fundamentals',
      'Software Development Life Cycle',
    ],
  },
]

export const education = {
  degree: 'BS Computer Science',
  school: 'University of Karachi — UBIT',
  period: '2025–2028',
  areas: [
    'Programming Fundamentals', 'Object-Oriented Programming', 'Data Structures and Algorithms',
    'Software Engineering', 'Artificial Intelligence', 'Computer Science Fundamentals',
  ],
}
