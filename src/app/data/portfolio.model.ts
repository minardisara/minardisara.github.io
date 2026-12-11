export interface Profile {
  name: string;
  role: string;
  tagline: string;
  about: string[];
  /** Link pubblici: lascia la stringa vuota per nascondere il link. */
  links: {
    github: string;
    linkedin: string;
    /** Facoltativo: un indirizzo dedicato al portfolio, non quello personale. */
    email: string;
    /** Percorso del CV pubblico in /public (es. 'cv.pdf'). Vuoto = bottone nascosto. */
    cv: string;
  };
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  note?: string;
  highlights: string[];
}

export type ProjectKind = 'work' | 'personal';
export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  title: string;
  kind: ProjectKind;
  status: ProjectStatus;
  summary: string;
  /** Problema → cosa ho fatto → risultato: la struttura di un buon caso studio. */
  problem?: string;
  solution?: string;
  result?: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Education {
  title: string;
  institution: string;
  year?: string;
  detail?: string;
}

export interface PortfolioData {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  languages: string[];
}
