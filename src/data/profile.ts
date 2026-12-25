export const PORTFOLIO_URL = 'https://portfolio-ni-tin.vercel.app/';

export const PERSONAL_INFO = {
  name: 'Nitin Patel',
  initials: 'NP',
  role: 'AI/ML Engineer',
  shortRole: 'AI/ML Engineer',
  tagline: 'I build machine learning workflows and AI-powered apps with Python.',
  bio: 'I work with Python, SQL and scikit-learn to prepare data and evaluate models. I also build apps that use AI APIs. Now learning deep learning with PyTorch.',
  email: 'nitinpatel7337@gmail.com',
  github: 'https://github.com/nitin-patel-0907',
  linkedin: 'https://www.linkedin.com/in/nitin-patel-0b484738a',
  leetcode: 'https://leetcode.com/u/Nitin-Patel/',
  status: 'Open to AI/ML roles and internships',
  bannerTitle: 'Focus & Approach',
  bannerText: 'From data preparation to AI features in working apps.',
  cardBadge: 'Portfolio',
  cardScope: 'Machine Learning',
  cardSubtitle: 'Python · Models · Applied AI',
  cardStackLabel: 'Core Stack',
  cardStackValue: 'Python / scikit-learn',
  cardProjectsLabel: 'Projects',
  cardProjectsValue: '02 Featured',
  cardFooterText: 'Data, models and AI apps',
};

export interface EducationEntry {
  degree: string;
  institute: string;
  startYear: string;
  graduationYear: string;
  cgpa?: string;
}

export interface ExperienceEntry {
  employer: string;
  title: string;
  dates: string;
  work: string;
}

// Skipped in UI until supplied by the user.
export const EDUCATION_DATA: EducationEntry[] = [];
export const EXPERIENCE_DATA: ExperienceEntry[] = [];

export const NAV_LINKS = [
  { name: 'About me', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Journey', href: '#journey', id: 'journey' },
  { name: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const UI_COPY = {
  hero: {
    greeting: 'Hi, I am',
    viewProjects: 'View Projects',
    viewResume: 'View Resume',
    readMore: 'READ MORE',
    leetcodeLabel: 'LeetCode Profile',
    githubLabel: 'GitHub Profile',
    linkedinLabel: 'LinkedIn Profile',
  },
  nav: {
    resumeButton: 'View Resume',
    resumeCompact: 'CV',
    contactButton: 'Contact Me',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
  },
  about: {
    title: 'ABOUT ME',
    actionText: 'EXPLORE PROJECTS',
  },
  skills: {
    title: 'SKILLS',
    subtitle: 'What I use now and what I am learning.',
    usingNowHeading: 'USING NOW:',
    learningHeading: 'LEARNING & EXPLORING:',
    levelPrefix: 'Level:',
    closeLabel: 'Close',
  },
  projects: {
    title: 'FEATURED PROJECTS',
    subtitle: 'One solo applied AI app and one team dashboard.',
    techHeading: 'Technologies',
    detailsButton: 'View Project Details',
    githubLink: 'GitHub Repository',
    liveLink: 'Live Demo',
    modalClose: 'Close Details',
    problemHeading: 'Problem',
    featuresHeading: 'Key Features',
    architectureHeading: 'Data Flow',
    stackHeading: 'Technology Stack',
  },
  certifications: {
    title: 'CERTIFICATIONS',
    subtitle: 'Certifications, assessments and job simulations.',
    featuredBadge: 'FEATURED CERTIFICATION',
    otherHeading: 'ASSESSMENTS, SIMULATIONS & COURSEWORK:',
    detailsButton: 'Details',
    featuredDetailsButton: 'View Details',
    verifiedLabel: 'Verified',
    unverifiedLabel: 'Issuer portal',
    modalClose: 'Close',
    modalTasksHeading: 'Curriculum & Tasks',
    modalIssuerLabel: 'Issuer:',
    modalTypeLabel: 'Type:',
    modalDateLabel: 'Issued:',
    modalValidLabel: 'Valid Through:',
    modalIdLabel: 'Credential ID:',
    openProofButton: 'Open Credential',
    openPortalButton: 'Open Issuer Portal',
  },
  journey: {
    title: 'LEARNING JOURNEY',
    subtitle: 'From Python basics to applied AI and models.',
    highlightsHeading: 'Focus Areas:',
  },
  contact: {
    title: 'CONTACT',
    subtitle: 'Internships, collaboration or questions.',
    nameLabel: 'Your Name (required)',
    namePlaceholder: 'ENTER YOUR NAME*',
    emailLabel: 'Your Email (required)',
    emailPlaceholder: 'ENTER YOUR EMAIL*',
    phoneLabel: 'Phone Number (optional)',
    phonePlaceholder: 'PHONE NUMBER (OPTIONAL)',
    messageLabel: 'Your Message (required)',
    messagePlaceholder: 'YOUR MESSAGE*',
    honeypotLabel: 'Leave this field empty',
    submitText: 'SUBMIT',
    sendingText: 'SENDING...',
    deliveryHint: 'Sent to my email',
    successHeading: 'Message Sent',
    successBody: 'Thanks for reaching out. I will reply by email.',
    directEmailLabel: 'Direct Email:',
    composeMail: 'Compose Mail',
    copyEmail: 'Copy Email',
    copiedEmail: 'Copied',
    copyFailed: 'Copy Failed',
    openMailClient: 'Open Email Client',
    timeoutError: 'Request timed out. Use the email link below.',
    networkError: 'Network error. Your message is kept above; use the email link below.',
    providerError: 'Message delivery failed. Use the email link below.',
    activationError:
      'Form setup is waiting for one-time email activation by the owner. Use the email link below for now.',
  },
  resume: {
    modalTitleSuffix: 'Curriculum Vitae',
    printButton: 'Print / Save PDF',
    closeButton: 'Close',
    summaryHeading: 'Profile Summary',
    skillsHeading: 'Technical Skills',
    projectsHeading: 'Projects',
    educationHeading: 'Education',
    experienceHeading: 'Experience',
    certificationsHeading: 'Credentials',
    skillsGroups: [
      {
        label: 'ML & Data',
        items: 'Python, scikit-learn, Pandas, NumPy, SQL, exploratory data analysis',
      },
      {
        label: 'Applied AI & Apps',
        items: 'Google Gemini API, Express, Firebase Auth, Cloud Firestore, React, TypeScript',
      },
      {
        label: 'Cloud & Tools',
        items: 'Microsoft Azure (AZ-900), Git, JavaScript, HTML & CSS',
      },
      {
        label: 'Learning',
        items: 'Deep Learning, PyTorch, FastAPI, MLOps basics',
      },
    ],
  },
  footer: {
    backToTop: 'BACK TO TOP',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    leetcodeLabel: 'LeetCode',
    rightsReserved: 'All Rights Reserved.',
  },
};

export const PILLARS = [
  {
    watermark: 'ML',
    title: 'MACHINE LEARNING',
    description: 'Prepare data, train models and measure results.',
    details: [
      'Preprocessing pipelines',
      'Classification and regression',
      'Cross-validation',
      'Evaluation metrics',
    ],
  },
  {
    watermark: 'DA',
    title: 'DATA',
    description: 'Clean, query and explore tabular data.',
    details: [
      'SQL joins and aggregation',
      'Pandas and NumPy',
      'Exploratory analysis',
      'Data visualisation',
    ],
  },
  {
    watermark: 'AI',
    title: 'APPLIED AI',
    description: 'Put AI features into working apps.',
    details: [
      'Gemini API integration',
      'Express endpoints',
      'Firebase data layer',
      'React interfaces',
    ],
  },
];
