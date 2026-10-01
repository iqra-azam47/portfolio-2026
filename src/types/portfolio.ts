export type ProjectCategory = 'all' | 'ai-ml' | 'cybersecurity' | 'backend' | 'social-impact';

export interface ProjectTechnology {
  name: string;
  category: 'ml' | 'backend' | 'security' | 'frontend' | 'database' | 'infra';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: 'Solo Project' | 'Team Project' | 'Team Project — Amal Academy Fellowship';
  categories: ProjectCategory[];
  technologies: ProjectTechnology[];
  githubUrl: string;
  liveUrl?: string;
  isDeployed: boolean;
  isFeatured: boolean;
  architectureSummary: string;
  keyHighlights: string[];
  securityEngineering: string[];
  disclaimer?: string;
  demoNotes?: string;
  accentColor: 'violet' | 'cyan' | 'blue' | 'purple' | 'emerald';
}

export interface SkillItem {
  name: string;
  associatedProjects: string[]; // Project IDs
  detail?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  iconName: string;
  description: string;
  accent: string;
  skills: SkillItem[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  location?: string;
  type: 'degree' | 'coursework' | 'milestone';
  description: string;
  tags: string[];
}

export interface ProgramMilestone {
  title: string;
  issuer: string;
  focus: string;
  description: string;
  accent: string;
}

export interface ExplorationArea {
  id: string;
  title: string;
  iconName: string;
  tag: string;
  description: string;
  learningFocus: string[];
  practicalApplication: string;
}
