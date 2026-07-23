export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  isFeatured?: boolean;
  metrics?: ProjectMetric[];
  screenshotType: "attendance" | "cacheflow" | "aiplan";
}

export interface Education {
  period: string;
  degree: string;
  school: string;
  location: string;
  detail?: string;
  highlights?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  iconName: string;
}

export interface Service {
  title: string;
  description: string;
  offers: string[];
  iconName: string;
  redirectUrl?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  company?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: number;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  category: string;
  skills: string[];
  credentialUrl?: string;
  badgeType?: "gold" | "red" | "standard";
}

