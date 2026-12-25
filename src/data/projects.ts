import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'campus-incident-response',
    number: '01',
    ownership: 'SOLO PROJECT',
    category: 'Applied AI App',
    subCategory: 'Gemini API Complaint Triage',
    title: 'Campus Incident Response',
    cardDescription:
      'Students report campus incidents without signing up. Gemini helps sort complaints for admins.',
    problemStatement: 'Sign-up forms and unclear status discourage students from reporting.',
    solutionHeading: 'Approach',
    solution:
      'An Express route calls Gemini to sort complaints. Anonymous Auth enables reports without accounts, stored in Firestore.',
    keyFeatures: [
      'Gemini complaint triage',
      '4-step report form',
      'Anonymous or identified reports',
      'Complaint ID and tracking code',
      'English and Hindi',
      'Admin queues and insights',
    ],
    architecture: [
      'React client',
      'Firebase Anonymous Auth',
      'Firestore (security rules)',
      'Express + Gemini API',
      'Admin workspace',
    ],
    techStack: [
      'Google Gemini API',
      'Express',
      'Cloud Firestore',
      'Firebase Authentication',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
    ],
    roleLabel: 'Ownership',
    roleDescription: 'Built solo by Nitin Patel.',
    resumeBullets: [
      'Added an Express route using the Gemini API to sort campus complaints for admins.',
      'Integrated Firebase Anonymous Auth and Firestore rules for tracked reports without sign-up.',
      'Built a mobile-first React and TypeScript interface supporting English and Hindi.',
    ],
    githubUrl: 'https://github.com/nitin-patel-0907/campus-incident-response',
    liveUrl: 'https://campus-incident-response.ai.studio/',
  },
  {
    id: 'cybertrace',
    number: '02',
    ownership: 'TEAM PROJECT',
    category: 'ML Explainability UI',
    subCategory: 'Threat Results & Feature Importance',
    title: 'Cybertrace',
    cardDescription:
      'Team dashboard for network-threat results and feature importance. Results are simulated in the browser.',
    problemStatement:
      'Raw threat-analysis outputs are hard to inspect without dataset context and feature-level explanations.',
    solutionHeading: 'Approach',
    solution:
      'A Vite dashboard organizes dataset charts, threat-analysis results and SHAP-style feature-importance views.',
    keyFeatures: [
      'SHAP-style feature importance',
      'Dataset exploration charts',
      'Threat-analysis dashboard',
      'Model explainability views',
      'Interactive results tables',
      'Structured output layout',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'CSS'],
    roleLabel: 'Ownership',
    roleDescription: 'Built collaboratively as a team project.',
    note: 'Results shown in the frontend are simulated in the browser rather than served by a live model.',
    resumeBullets: [
      'Collaborated on a dashboard presenting SHAP-style feature importance and dataset charts.',
      'Displayed network-threat analysis outputs powered by browser-side simulated results.',
    ],
    githubUrl: 'https://github.com/Yash-pandey1208/Cybertrace',
    liveUrl: 'https://cybertrace-six.vercel.app/',
  },
];
