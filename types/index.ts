export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  images: string[];
  link: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  type: string;
}
