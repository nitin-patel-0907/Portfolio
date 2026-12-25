import { Milestone } from '../types';

export const MILESTONES_DATA: Milestone[] = [
  {
    step: '01',
    title: 'Python Foundations',
    period: 'Stage 01',
    description: 'Learned Python syntax, data structures and object-oriented basics.',
    highlights: ['Functions and control flow', 'Lists, dicts and sets', 'Modular scripts'],
  },
  {
    step: '02',
    title: 'SQL & Data Handling',
    period: 'Stage 02',
    description: 'Practised SQL queries and tabular cleanup with Pandas and NumPy.',
    highlights: ['SQL joins and aggregations', 'Pandas DataFrame cleanup', 'NumPy arrays'],
  },
  {
    step: '03',
    title: 'Analytics & Cloud Basics',
    period: 'Stage 03',
    description: 'Built skills in exploratory analysis and core cloud services.',
    highlights: ['Exploratory charts', 'Cloud compute and storage', 'Security and pricing'],
  },
  {
    step: '04',
    title: 'Applied AI Apps',
    period: 'Stage 04',
    description: 'Built apps connecting Gemini APIs, Express routes and Firebase data.',
    highlights: [
      'Gemini complaint triage',
      'Team threat-analysis dashboard',
      'Code-based tracking workflows',
    ],
  },
  {
    step: '05',
    title: 'Deep Learning & FastAPI',
    period: 'Current Focus',
    description: 'Current focus: neural networks, deep learning and FastAPI.',
    highlights: ['PyTorch tensors and autograd', 'Model evaluation practice', 'FastAPI routes'],
    isFuture: true,
  },
];
