export type ProjectOwnership = 'SOLO PROJECT' | 'TEAM PROJECT';

export interface Project {
  id: string;
  number: string;
  ownership: ProjectOwnership;
  ownershipSummary: string;
  category: string;
  subCategory: string;
  title: string;
  description: string;
  overview: string;
  problemStatement?: string;
  solutionHeading: string;
  solution?: string;
  keyFeatures: string[];
  architecture?: string[];
  techStack: string[];
  roleLabel: string;
  roleDescription: string;
  githubUrl: string;
  liveUrl: string;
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
