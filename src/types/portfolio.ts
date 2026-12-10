import type { VideoItem } from "./video";

export interface SocialLink {
  label: string;
  href: string;
  platform: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  year: string;
  role?: string;
  client?: string;
  tags: string[];
  coverImage?: string;
  videos?: VideoItem[];
  featured?: boolean;
}

export interface SiteMetadata {
  name: string;
  title: string;
  description: string;
  email?: string;
  location?: string;
  socials: SocialLink[];
}
