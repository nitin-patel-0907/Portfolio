export type ProjectOwnership = 'SOLO PROJECT' | 'TEAM PROJECT';

export interface Project {
  id: string;
  number: string;
  ownership: ProjectOwnership;
  category: string;
  subCategory: string;
  title: string;
  cardDescription: string;
  problemStatement: string;
  solutionHeading: string;
  solution: string;
  keyFeatures: string[];
  architecture?: string[];
  techStack: string[];
  roleLabel: string;
  roleDescription?: string;
  note?: string;
  resumeBullets: string[];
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

export type CertificateType =
  'Certification' | 'Skill test' | 'Job simulation' | 'Course completion';

export interface Certificate {
  id: string;
  title: string;
  type: CertificateType;
  issuer: string;
  date: string;
  shortDate?: string;
  validThrough?: string;
  skills: string[];
  credentialId: string;
  displayId: string;
  verificationUrl: string;
  isDirectlyVerifiable: boolean;
  verifyLabel: string;
  badgeCode: string;
  badgeType: 'azure' | 'gemini' | 'tata-forage' | 'aws-forage' | 'hackerrank' | 'tcsion';
  cardHeading: string;
  cardSubheading: string;
  cardFooterNote: string;
  cardStatusText?: string;
  cardTasksSummary?: string;
  practicalTasks: string[];
  description: string;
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
  phone: string;
  message: string;
  website: string;
}
