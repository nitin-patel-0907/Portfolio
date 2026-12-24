import { Project, SkillItem, Certificate, Milestone } from '../types';

export const PORTFOLIO_URL = 'https://portfolio-ni-tin.vercel.app/';

export const PERSONAL_INFO = {
  name: 'Nitin Patel',
  initials: 'NP',
  role: 'AI & Machine Learning Student / Software Developer',
  tagline: 'Building practical web applications and exploring machine learning systems with clean, structured code.',
  bio: 'I am an Artificial Intelligence and Machine Learning student focused on building reliable web applications, working with structured data, and applying machine learning concepts to practical problems. I care about clear architecture, maintainable TypeScript code, and continuous hands-on learning.',
  email: 'nitinpatel7337@gmail.com',
  github: 'https://github.com/nitin-patel-0907',
  linkedin: 'https://www.linkedin.com/in/nitin-patel-0b484738a',
  location: 'Available for Internships & Entry-Level Roles',
  status: 'Open to AI/ML & Software Engineering Opportunities',
  metrics: {
    featuredProjects: '02 Featured',
    coreLanguages: 'Python, SQL, JS/TS',
    specialization: 'ML Fundamentals, Data Analysis, Web Development'
  }
};

export const PILLARS = [
  {
    watermark: 'ML',
    title: 'MACHINE LEARNING',
    description: 'Studying and implementing core supervised learning workflows in Python with Scikit-learn, focusing on clean preprocessing, model evaluation, and interpretable outputs.',
    details: [
      'Supervised Learning Fundamentals',
      'Feature Preprocessing & Encoding',
      'Cross-Validation & Model Evaluation',
      'Explainability Concepts (e.g., SHAP)'
    ]
  },
  {
    watermark: 'DA',
    title: 'DATA & ANALYTICS',
    description: 'Working with SQL, Pandas, and NumPy to organize, clean, and analyze structured datasets and communicate findings through clear visual summaries.',
    details: [
      'SQL Queries, Joins & Aggregations',
      'Pandas & NumPy Data Preparation',
      'Exploratory Data Analysis (EDA)',
      'Structured Data Visualization'
    ]
  },
  {
    watermark: 'DEV',
    title: 'SOFTWARE DEV',
    description: 'Building responsive full-stack and frontend web applications using React, TypeScript, Vite, Tailwind CSS, and Node.js/Express with Firebase and API integrations.',
    details: [
      'React, TypeScript & Vite Frontends',
      'REST APIs with Express & Node.js',
      'Firebase Auth & Cloud Firestore',
      'Git, GitHub & Responsive UI'
    ]
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // USING NOW
  {
    name: 'PYTHON',
    category: 'now',
    iconType: 'python',
    proficiencyLevel: 'Proficient',
    description: 'Primary language for coursework, scripting, problem solving, data handling, and machine learning fundamentals.',
    color: '#387EB8'
  },
  {
    name: 'SQL',
    category: 'now',
    iconType: 'sql',
    proficiencyLevel: 'Working Knowledge',
    description: 'Relational schemas, multi-table joins, filtering, grouping, aggregations, and structured querying.',
    color: '#00758F'
  },
  {
    name: 'PANDAS',
    category: 'now',
    iconType: 'pandas',
    proficiencyLevel: 'Working Knowledge',
    description: 'Tabular dataset loading, cleaning, missing-value handling, grouping, and exploratory analysis.',
    color: '#150458'
  },
  {
    name: 'NUMPY',
    category: 'now',
    iconType: 'numpy',
    proficiencyLevel: 'Working Knowledge',
    description: 'Numerical arrays, vectorized calculations, and foundational operations supporting Python data workflows.',
    color: '#4DABCF'
  },
  {
    name: 'SCIKIT-LEARN',
    category: 'now',
    iconType: 'scikit',
    proficiencyLevel: 'Foundational',
    description: 'Train/test splits, preprocessing pipelines, baseline classification and regression models, and evaluation metrics.',
    color: '#F7931E'
  },
  {
    name: 'GIT & GITHUB',
    category: 'now',
    iconType: 'git',
    proficiencyLevel: 'Working Knowledge',
    description: 'Version control, branching, commits, pull requests, and collaborative repository workflows.',
    color: '#F05032'
  },
  {
    name: 'JAVASCRIPT',
    category: 'now',
    iconType: 'javascript',
    proficiencyLevel: 'Working Knowledge',
    description: 'Modern ES6+ syntax, async/await, API requests, DOM interaction, and client-side application logic.',
    color: '#F7DF1E'
  },
  {
    name: 'HTML5 & CSS3',
    category: 'now',
    iconType: 'html',
    proficiencyLevel: 'Proficient',
    description: 'Semantic markup, responsive Grid and Flexbox layouts, print styling, and accessible interface structure.',
    color: '#E34F26'
  },
  {
    name: 'REACT & TS',
    category: 'now',
    iconType: 'react',
    proficiencyLevel: 'Working Knowledge',
    description: 'Component-driven interfaces with React, TypeScript type safety, Vite builds, and Tailwind CSS styling.',
    color: '#61DAFB'
  },
  {
    name: 'AZURE CLOUD',
    category: 'now',
    iconType: 'azure',
    proficiencyLevel: 'Certified (AZ-900)',
    description: 'Microsoft Certified: Azure Fundamentals (AZ-900). Foundational cloud concepts, core Azure services, security, compliance, and pricing.',
    color: '#0089D6'
  },

  // LEARNING & EXPLORING
  {
    name: 'PYTORCH',
    category: 'learning',
    iconType: 'pytorch',
    proficiencyLevel: 'Learning',
    description: 'Building foundational familiarity with tensors, autograd, and introductory neural network workflows.',
    color: '#EE4C2C'
  },
  {
    name: 'DEEP LEARNING',
    category: 'learning',
    iconType: 'deeplearning',
    proficiencyLevel: 'Learning',
    description: 'Studying feedforward architectures, backpropagation, regularization, and training fundamentals.',
    color: '#10B981'
  },
  {
    name: 'MLOPS BASICS',
    category: 'learning',
    iconType: 'mlops',
    proficiencyLevel: 'Exploring',
    description: 'Exploring experiment tracking, model versioning, containerization concepts, and deployment practices.',
    color: '#6366F1'
  },
  {
    name: 'FASTAPI',
    category: 'learning',
    iconType: 'fastapi',
    proficiencyLevel: 'Learning',
    description: 'Learning to build typed Python REST endpoints for serving data processing and model inference tasks.',
    color: '#059669'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'campus-incident-response',
    number: '01',
    ownership: 'SOLO PROJECT',
    ownershipSummary: 'Independently developed by Nitin Patel.',
    category: 'Full-Stack Web App',
    subCategory: 'Campus Safety & Incident Management',
    title: 'Campus Incident Response',
    description: 'A mobile-first campus incident reporting and safety management platform designed for Indian colleges, featuring login-free student reporting, complaint tracking, bilingual support, and server-side Gemini triage.',
    overview: 'Campus Incident Response provides a structured, accessible way for students at Indian colleges to report safety concerns and incidents from mobile devices without creating an account, while giving administrators a dedicated workspace to review, categorize, and prioritize complaints.',
    problemStatement: 'Students often hesitate to report campus incidents due to lengthy sign-up barriers, unclear reporting steps, language differences, and lack of visibility into complaint status.',
    solutionHeading: 'Approach and Solution',
    solution: 'Built a mobile-first web platform backed by Firebase Anonymous Authentication and Cloud Firestore so students can submit anonymous or identified reports immediately, receive a unique complaint ID for tracking, and use English or Hindi interfaces. Server-side Express endpoints integrate the Google Gemini API to assist with incident triage before administrators review and manage cases in a dedicated dashboard.',
    keyFeatures: [
      'Login-free student access through Firebase Anonymous Authentication.',
      'Structured campus incident reporting workflow optimized for mobile devices.',
      'Unique complaint IDs and complaint status tracking.',
      'Support for both anonymous and identified complaint reporting.',
      'English and Hindi bilingual language support.',
      'Secure admin workspace for complaint review and management.',
      'Incident categorization and priority management.',
      'Insights and reporting dashboard for administrators.',
      'Gemini-powered server-side incident triage.'
    ],
    architecture: [
      'React, TypeScript, Vite, and Tailwind CSS mobile-first client supporting English and Hindi.',
      'Firebase Anonymous Authentication enabling frictionless student access without account creation.',
      'Cloud Firestore storing structured incident reports, unique complaint IDs, categories, and statuses.',
      'Express backend handling server-side incident triage requests via the Google Gemini API.',
      'Admin workspace aggregating complaints into review queues, priority controls, and insights views.'
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Firebase Authentication',
      'Cloud Firestore',
      'Google Gemini API'
    ],
    roleLabel: 'My Role',
    roleDescription: 'SOLO PROJECT — Independently designed, developed, and deployed by Nitin Patel, covering frontend UI, bilingual support, Firebase integration, server-side Express routes, and Gemini-assisted triage integration.',
    githubUrl: 'https://github.com/nitin-patel-0907/campus-incident-response',
    liveUrl: 'https://campus-incident-response.ai.studio/'
  },
  {
    id: 'cybertrace',
    number: '02',
    ownership: 'TEAM PROJECT',
    ownershipSummary: 'Developed collaboratively as part of a group.',
    category: 'Cybersecurity Dashboard',
    subCategory: 'Threat Analysis & Explainability UI',
    title: 'Cybertrace',
    description: 'A web-based cybersecurity threat analysis and explainability dashboard that presents threat-analysis results, dataset visualizations, and SHAP-based feature importance.',
    overview: 'Cybertrace is a collaborative web application built to present cybersecurity threat-analysis outputs in a structured, interactive dashboard. It brings together dataset exploration, threat-analysis results, and model explainability views in one browser interface.',
    problemStatement: 'Raw threat-analysis outputs and machine learning predictions are difficult to inspect and interpret without organized visual context explaining which features influence results.',
    solutionHeading: 'Approach and Solution',
    solution: 'The team created an interactive web interface that organizes dataset visualizations, analysis outputs, and SHAP-based feature importance views so users can explore patterns and inspect model explainability clearly.',
    keyFeatures: [
      'Cybersecurity threat analysis dashboard.',
      'Dataset exploration and interactive visualizations.',
      'Threat analysis results presentation.',
      'SHAP-based feature importance visualization.',
      'Model explainability interface.',
      'Structured and interactive results presentation.'
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'CSS'
    ],
    roleLabel: 'Project Collaboration',
    roleDescription: 'TEAM PROJECT — Developed collaboratively as part of a group. This repository is hosted under a team member account and represents shared group work rather than an independently built project.',
    githubUrl: 'https://github.com/Yash-pandey1208/Cybertrace',
    liveUrl: 'https://cybertrace-six.vercel.app/'
  }
];

export const CERTIFICATIONS_DATA: Certificate[] = [
  {
    id: 'cert-azure-fundamentals',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'Issued May 2026',
    skills: ['Cloud Computing', 'Azure Architecture', 'Azure Services & Management', 'Cloud Security & Governance', 'SaaS / PaaS / IaaS'],
    credentialId: 'f3335edc-4231-4ce1-a4c1-a1231606d3ce',
    verificationUrl: 'https://www.credly.com/badges/f3335edc-4231-4ce1-a4c1-a1231606d3ce/public_url',
    badgeCode: 'AZ-900',
    badgeType: 'azure',
    description: 'Demonstrates foundational level knowledge of cloud services and how those services are provided with Microsoft Azure.',
    completionDetails: {
      signatory: 'Satya Nadella',
      signatoryRole: 'Chairman & CEO, Microsoft'
    },
    practicalTasks: [
      'Describe cloud computing concepts and architectural components',
      'Describe Azure core services and compute, network, and storage management',
      'Describe Azure security, privacy, compliance, and trust principles',
      'Describe Azure pricing, service level agreements (SLAs), and lifecycle'
    ]
  },
  {
    id: 'cert-gemini-student',
    title: 'Gemini Certified Student (University)',
    issuer: 'Google for Education',
    date: 'Issued 23 Dec 2025',
    skills: ['Generative AI', 'Gemini Models', 'AI Prompt Engineering', 'Google AI Ecosystem', 'AI Ethics & Competencies'],
    credentialId: '170010882',
    verificationUrl: 'https://edu.google.accredible.com/529a0a88-8196-4f3c-b5df-ee756a291103',
    badgeCode: 'GOOGLE-GEMINI',
    badgeType: 'gemini',
    description: 'Awarded for having demonstrated the knowledge, skills, and basic competencies needed to use Google AI.',
    completionDetails: {
      startDate: '23/12/2025',
      validThrough: '23/12/2028',
      signatory: 'Google for Education Team',
      signatoryRole: 'Google LLC'
    },
    practicalTasks: [
      'Demonstrated core competencies in Google AI & Gemini models',
      'Effective prompt construction and workflow augmentation',
      'Application of ethical AI standards and academic integrity'
    ]
  },
  {
    id: 'cert-tata-genai-analytics',
    title: 'Tata - GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata / Forage',
    date: 'Issued 25 Dec 2025',
    skills: ['Exploratory Data Analysis', 'Risk Profiling', 'Delinquency Prediction', 'AI Collections Strategy', 'Data Storytelling'],
    credentialId: '8H84qCFXBCRetNjje',
    verificationUrl: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_694d34b3beda68c473925a85_1766670756456_completion_certificate.pdf',
    badgeCode: 'TATA-GENAI',
    badgeType: 'tata-forage',
    description: 'Completed practical enterprise tasks simulating real-world GenAI and predictive data analytics projects at Tata.',
    completionDetails: {
      signatory: 'Tom Brunskill',
      signatoryRole: 'CEO & Co-Founder, Forage',
      userVerificationCode: '694d34b3beda68c473925a85'
    },
    practicalTasks: [
      'Exploratory data analysis and risk profiling',
      'Predicting delinquency with AI',
      'Business report and data storytelling for collections strategy',
      'Implementing an AI-driven collections strategy'
    ]
  },
  {
    id: 'cert-aws-solutions-arch',
    title: 'AWS - Solutions Architecture Job Simulation',
    issuer: 'Amazon Web Services / Forage',
    date: 'Issued 25 Dec 2025',
    skills: ['Solutions Architecture', 'Scalable Hosting Systems', 'AWS Infrastructure', 'High Availability', 'Cloud Reliability'],
    credentialId: 'GMpcnDcF4nxWRH9EN',
    verificationUrl: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_694d34b3beda68c473925a85_1766669077770_completion_certificate.pdf',
    badgeCode: 'AWS-ARCH',
    badgeType: 'aws-forage',
    description: 'Completed practical enterprise simulation in architecting highly available, scalable cloud hosting environments on AWS.',
    completionDetails: {
      signatory: 'Tom Brunskill',
      signatoryRole: 'CEO & Co-Founder, Forage',
      userVerificationCode: '694d34b3beda68c473925a85'
    },
    practicalTasks: [
      'Designing a simple, scalable, hosting architecture on AWS',
      'Selecting optimal cloud compute, storage, and networking layers',
      'Evaluating cost efficiency and architectural resilience'
    ]
  },
  {
    id: 'cert-hackerrank-python',
    title: 'Introduction to Programming Using Python (Python Basic)',
    issuer: 'HackerRank',
    date: 'Earned 25 Dec 2025',
    skills: ['Python 3', 'Data Structures', 'Algorithmic Problem Solving', 'Control Flow', 'Object-Oriented Logic'],
    credentialId: 'F6C84DC743F9',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/f6c84dc743f9',
    badgeCode: 'HR-PY-BASIC',
    badgeType: 'hackerrank',
    description: 'The bearer of this certificate has passed the HackerRank skill certification test for Python (Basic).',
    completionDetails: {
      signatory: 'Harishankaran K',
      signatoryRole: 'CTO, HackerRank'
    },
    practicalTasks: [
      'Passed timed algorithmic assessment across Python core syntax',
      'Data structure manipulation (lists, dicts, tuples, sets)',
      'Algorithmic complexity analysis and functional programming'
    ]
  },
  {
    id: 'cert-tcsion-career-edge',
    title: 'TCS iON Career Edge - Young Professional (IT Primer)',
    issuer: 'Tata Consultancy Services (TCS iON)',
    date: 'Completed 10 Jan 2026',
    skills: ['IT Foundational Skills', 'Artificial Intelligence Overview', 'Business Etiquette', 'Communication & Soft Skills', 'Accounting Fundamentals'],
    credentialId: '240640-29679426-1016',
    verificationUrl: 'https://learning.tcsionhub.in',
    badgeCode: 'TCS-iON',
    badgeType: 'tcsion',
    description: 'Comprehensive industry preparedness course covering foundational IT skills, overview of Artificial Intelligence, business etiquette, and professional communication.',
    completionDetails: {
      startDate: '25 Dec 2025',
      endDate: '10 Jan 2026',
      signatory: 'Mehul Mehta',
      signatoryRole: 'Global Delivery Head – TCS iON, Tata Consultancy Services',
      userVerificationCode: '8739296794261016'
    },
    practicalTasks: [
      'IT Foundational Skills & Overview of Artificial Intelligence',
      'Communication Skills, Presentation Skills & Soft Skills',
      'Business Etiquette, Telephone Etiquette & Effective Email Writing',
      'Resume Writing, Group Discussion & Interview Skills',
      'Accounting Fundamentals & Career Guidance Framework'
    ]
  }
];

export const MILESTONES_DATA: Milestone[] = [
  {
    step: '01',
    title: 'Python Foundations',
    period: 'Stage 01',
    description: 'Built core programming habits in Python covering data structures, control flow, object-oriented principles, and clean problem solving.',
    highlights: [
      'Practiced Python data structures and algorithms',
      'Earned HackerRank Python (Basic) certification',
      'Adopted modular functions and readable code style'
    ]
  },
  {
    step: '02',
    title: 'SQL & Data Handling',
    period: 'Stage 02',
    description: 'Developed working familiarity with relational databases, SQL querying, and tabular data preparation using Pandas and NumPy.',
    highlights: [
      'Practiced joins, filtering, and aggregation queries',
      'Prepared and cleaned structured datasets in Pandas',
      'Used NumPy for numerical array manipulation'
    ]
  },
  {
    step: '03',
    title: 'Analytics & Cloud Basics',
    period: 'Stage 03',
    description: 'Strengthened exploratory data analysis skills and cloud fundamentals through structured coursework, simulations, and certifications.',
    highlights: [
      'Completed Tata GenAI Data Analytics simulation',
      'Completed AWS Solutions Architecture simulation',
      'Earned Microsoft Azure Fundamentals (AZ-900)'
    ]
  },
  {
    step: '04',
    title: 'Full-Stack & AI Applications',
    period: 'Stage 04',
    description: 'Applied React, TypeScript, Vite, Express, Firebase, and Gemini APIs to ship practical web interfaces and safety/analysis tools.',
    highlights: [
      'Independently built Campus Incident Response',
      'Collaborated on the Cybertrace dashboard team project',
      'Integrated structured workflows and interactive UI views'
    ]
  },
  {
    step: '05',
    title: 'Deep Learning & MLOps',
    period: 'Ongoing Focus',
    description: 'Continuously deepening understanding of neural networks with PyTorch, FastAPI backend serving, and practical ML deployment concepts.',
    highlights: [
      'Exploring PyTorch and deep learning fundamentals',
      'Learning FastAPI for Python API services',
      'Seeking AI/ML and software engineering internships'
    ],
    isFuture: true
  }
];
