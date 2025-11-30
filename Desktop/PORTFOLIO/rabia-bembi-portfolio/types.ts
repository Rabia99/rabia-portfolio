export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tags: string[];
  features: string[];
  image: string;
  category: 'Web' | 'Mobile' | 'CRM' | 'AI/ML';
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
