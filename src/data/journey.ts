import { Milestone } from '../types';

export const MILESTONES_DATA: Milestone[] = [
  {
    step: '01',
    title: 'Python Foundations',
    period: 'Stage 01',
    description: 'Learned Python syntax, core data structures, and object-oriented programming.',
    highlights: [
      'Functions and control flow',
      'Lists, dicts, and sets',
      'Readable modular scripts',
    ],
  },
  {
    step: '02',
    title: 'SQL & Data Handling',
    period: 'Stage 02',
    description: 'Practised relational queries and tabular cleanup with Pandas and NumPy.',
    highlights: [
      'SQL joins and aggregations',
      'Pandas DataFrame cleanup',
      'NumPy array operations',
    ],
  },
  {
    step: '03',
    title: 'Analytics & Cloud Basics',
    period: 'Stage 03',
    description: 'Built skills in exploratory data analysis and foundational cloud architecture.',
    highlights: [
      'Exploratory charts and summaries',
      'Cloud compute and storage basics',
      'Security and pricing concepts',
    ],
  },
  {
    step: '04',
    title: 'Full-Stack & Web UI',
    period: 'Stage 04',
    description: 'Built React and TypeScript apps backed by Express, Firebase, and APIs.',
    highlights: [
      'Solo incident reporting app',
      'Team threat-analysis dashboard',
      'Code-based tracking workflows',
    ],
  },
  {
    step: '05',
    title: 'Deep Learning & MLOps',
    period: 'Current Focus',
    description: 'Now studying PyTorch, neural network training, and FastAPI services.',
    highlights: [
      'PyTorch tensors and autograd',
      'FastAPI typed REST routes',
      'AI/ML internship preparation',
    ],
    isFuture: true,
  },
];
