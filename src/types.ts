export interface Project {
  id: string;
  number: string;
  category: string;
  subCategory: string;
  title: string;
  description: string;
  problemStatement: string;
  solution: string;
  architecture: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  demoType?: 'web' | 'notebook' | 'api';
  featured: boolean;
}

export interface SkillItem {
  name: string;
  category: 'now' | 'learning';
  iconType: string;
  proficiencyLevel: string;
  description: string;
  color?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialId: string;
  verificationUrl: string;
  badgeCode: string;
  badgeType: 'azure' | 'gemini' | 'tata-forage' | 'aws-forage' | 'hackerrank' | 'tcsion';
  completionDetails?: {
    startDate?: string;
    endDate?: string;
    validThrough?: string;
    signatory?: string;
    signatoryRole?: string;
    userVerificationCode?: string;
  };
  practicalTasks?: string[];
  description?: string;
}

export interface Milestone {
  step: string;
  title: string;
  period: string;
  description: string;
  highlights: string[];
  isFuture?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
