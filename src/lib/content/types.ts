export type Locale = "id" | "en";

export type Localized = {
  id: string;
  en: string;
};

export type IconName =
  | "bar-chart"
  | "settings"
  | "target"
  | "rocket"
  | "code"
  | "database"
  | "layout"
  | "github"
  | "headphones"
  | "briefcase"
  | "mail"
  | "linkedin"
  | "globe"
  | "graduation-cap"
  | "users"
  | "trophy"
  | "lightbulb";

export type AccentColor = "blue" | "orange";

export type SocialLink = {
  id: string;
  label: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "globe" | "x";
};

export type Profile = {
  name: string;
  credentials: string;
  heroEyebrow: Localized;
  tagline: Localized;
  bio: Localized;
  portraitSrc: string;
  currentFocusLabel: Localized;
  currentFocusText: Localized;
  email: string;
  location: Localized;
  socials: SocialLink[];
  resumeUrl?: string;
};

export type Stat = {
  id: string;
  value: number;
  suffix: string;
  label: Localized;
  accent: AccentColor;
};

export type Expertise = {
  id: string;
  icon: IconName;
  title: Localized;
  description: Localized;
};

export type Experience = {
  id: string;
  role: Localized;
  organization: string;
  period: string;
  description: Localized;
  current: boolean;
};

export type Education = {
  id: string;
  degree: Localized;
  institution: string;
  period: string;
  description?: Localized;
};

export type Project = {
  id: string;
  title: Localized;
  description: Localized;
  tags: string[];
  icon: IconName;
  caseStudyUrl?: string;
  accent: AccentColor;
};

export type Section = {
  id: string;
  title: Localized;
  subtitle?: Localized;
};

export type Content = {
  profile: Profile;
  sections: {
    expertise: Section;
    experience: Section;
    projects: Section;
    education: Section;
    stats: Section;
    contact: Section;
  };
  stats: Stat[];
  expertise: Expertise[];
  experiences: Experience[];
  educations: Education[];
  projects: Project[];
  lifestyle: {
    eyebrow: Localized;
    title: Localized;
    body: Localized;
  };
  contact: {
    heading: Localized;
    body: Localized;
    formLabels: {
      name: Localized;
      email: Localized;
      subject: Localized;
      message: Localized;
      submit: Localized;
      preferEmail: Localized;
    };
    placeholders: {
      name: Localized;
      email: Localized;
      subject: Localized;
      message: Localized;
    };
  };
  footer: {
    headline: Localized;
    headlineAccent: Localized;
    body: Localized;
  };
};
