export enum SkillStage {
  ConfidentlyPracticed = 'Confidently practiced',
  UsedInProjects = 'Used in projects',
  CurrentlyLearning = 'Currently learning',
}

export interface SkillItem {
  name: string;
  stage: SkillStage;
  context: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: SkillItem[];
  emptyNote?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  category: string;
  status: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  goals: string[];
  implementedFeatures: string[];
  plannedFeatures: string[];
  experimentalFeatures?: string[];
  implementationNote: string;
  technologies: string[];
  technologiesLabel?: string;
  technologiesNote?: string;
  contribution: string;
  challengesAndLearning: string[];
  futureDirection: string[];
  statusDescription: string;
  repositoryUrl?: string;
  repositoryNote: string;
}

export interface JourneyStep {
  index: string;
  title: string;
  summary: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export type SocialPlatform = 'github' | 'linkedin' | 'youtube' | 'instagram' | 'facebook';

export interface SocialLink {
  id: SocialPlatform;
  name: string;
  handle: string;
  url: string;
  description: string;
}

export type ThemeMode = 'light' | 'dark';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
