export interface Skill {
  name: string;
  category: "Strategy" | "Marketing" | "Operations" | "Global";
  description: string;
  progress: number; // 0 to 100 for the indicator bar
  iconName: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  iconName: string;
  features: string[];
}

export interface TimelineEntry {
  year: string;
  title: string;
  issuer: string;
  description: string;
  iconName: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  approach: string;
  result: string;
  fullDescription: string;
  metric: string;
  metricLabel: string;
  gradientFrom: string;
  gradientTo: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
