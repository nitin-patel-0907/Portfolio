import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'campus-incident-response',
    number: '01',
    ownership: 'SOLO PROJECT',
    category: 'Full-Stack Web App',
    subCategory: 'Campus Incident Reporting',
    title: 'Campus Incident Response',
    cardDescription:
      'Mobile-first incident reporting for colleges. No sign-up, English and Hindi, code-based tracking.',
    problemStatement: 'Sign-up forms and unclear status discourage students from reporting.',
    solutionHeading: 'Approach',
    solution:
      'Anonymous Auth lets students report without an account. Firestore stores reports. An Express route calls Gemini for triage.',
    keyFeatures: [
      '4-step report form',
      'Anonymous or identified reports',
      'Complaint ID and tracking code',
      'English and Hindi',
      'Admin queues and insights',
      'Gemini triage',
    ],
    architecture: [
      'React client',
      'Firebase Anonymous Auth',
      'Firestore (security rules)',
      'Express + Gemini API',
      'Admin workspace',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Firebase Authentication',
      'Cloud Firestore',
      'Google Gemini API',
    ],
    roleLabel: 'Ownership',
    roleDescription: 'Built solo by Nitin Patel.',
    resumeBullets: [
      'Built a mobile-first React, TypeScript and Tailwind CSS reporting flow with English and Hindi support.',
      'Integrated Firebase Anonymous Auth and Cloud Firestore rules for code-tracked anonymous or identified reports.',
      'Added an Express backend route calling the Gemini API to triage complaints for the admin workspace.',
    ],
    githubUrl: 'https://github.com/nitin-patel-0907/campus-incident-response',
    liveUrl: 'https://campus-incident-response.ai.studio/',
  },
  {
    id: 'cybertrace',
    number: '02',
    ownership: 'TEAM PROJECT',
    category: 'Frontend Dashboard',
    subCategory: 'Network-Threat Analysis UI',
    title: 'Cybertrace',
    cardDescription:
      'Dashboard for network-threat results, dataset charts and SHAP-style feature importance.',
    problemStatement:
      'Raw threat-analysis outputs are hard to inspect without dataset context and feature-level explanations.',
    solutionHeading: 'Approach',
    solution:
      'A Vite frontend organises dataset charts, results and SHAP-style plots. Its browser uses simulated inference (runLocalCascadeSimulation), not a live trained model.',
    keyFeatures: [
      'Threat-analysis dashboard',
      'Dataset exploration charts',
      'Simulated inference results (browser-side)',
      'SHAP-style feature importance',
      'Model explainability views',
      'Interactive results tables',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'CSS'],
    roleLabel: 'Ownership',
    roleDescription: 'Built collaboratively as a team project.',
    note: 'Results shown in the frontend come from simulated inference via runLocalCascadeSimulation rather than a live model server.',
    resumeBullets: [
      'Collaborated on a React, TypeScript and Vite dashboard displaying network-threat results and dataset charts.',
      'Presented SHAP-style feature importance views powered by browser-side simulated inference (runLocalCascadeSimulation).',
    ],
    githubUrl: 'https://github.com/Yash-pandey1208/Cybertrace',
    liveUrl: 'https://cybertrace-six.vercel.app/',
  },
];
