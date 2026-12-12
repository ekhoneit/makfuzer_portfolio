export interface Socials {
  linkedin?: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  website?: string;
}

export interface Profile {
  name: string;
  title: string;
  company: string;
  companyUrl: string;
  headline: string;
  bio: string;
  story: string;
  quote: string;
  location: string;
  email: string;
  phone: string;
  avatar: string;
  bookingUrl: string;
  profileUrl: string;
  openTo: boolean;
  expertiseTags: string[];
  socials: Socials;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  order: number;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  highlight: boolean;
  order: number;
}

export interface Expertise {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface Venture {
  id: string;
  name: string;
  role: string;
  period: string;
  description: string;
  url: string;
  logo: string;
  featured: boolean;
  order: number;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  kind: string;
  description: string;
  url: string;
  order: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  position: string;
  company: string;
  avatar: string;
  published: boolean;
  order: number;
}

export interface Insight {
  id: string;
  title: string;
  excerpt: string;
  kind: string;
  source: string;
  date: string;
  url: string;
  cover: string;
  published: boolean;
  order: number;
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  url: string;
  order: number;
}

export interface PortfolioData {
  profile: Profile;
  stats: Stat[];
  milestones: Milestone[];
  expertise: Expertise[];
  ventures: Venture[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  insights: Insight[];
  clients: Client[];
}
