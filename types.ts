import { LucideIcon } from 'lucide-react';

export interface ExperienceItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  description?: string[];
  type: 'education' | 'work' | 'volunteer';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}