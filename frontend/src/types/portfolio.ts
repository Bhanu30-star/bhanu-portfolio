export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  product?: string;
  logoKey: string;
  highlights: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  liveUrl: string;
  imageKey: string;
  category: string;
  shortDescription: string;
  highlights: string[];
  techStack: string[];
}

export interface SkillCategory {
  category: string;
  iconKey: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}
