
import { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export interface SuburbData {
  name: string;
  title: string;
  keywords: string;
  heroImage: string;
  intro: string;
  services: string[];
}

export interface ServicePageData {
  name: string;
  title: string;
  keywords: string;
  heroImage: string;
  intro: string;
  features: {
    title: string;
    description: string;
    icon: ReactNode;
  }[];
}

export interface ProblemPageData {
  name: string;
  title: string;
  keywords: string;
  heroImage: string;
  intro: string;
  sections: {
    title: string;
    icon: ReactNode;
    points: string[];
  }[];
  solution: {
    title: string;
    text: string;
  }
}

export interface LeadMagnetData {
  name: string;
  title: string;
  keywords: string;
  heroImage: string;
  intro: string;
  benefits: string[];
  formTitle: string;
}

export interface AIDiagnosis {
  possibleCauses: string[];
  suggestedActions: string[];
  urgency: 'Low' | 'Medium' | 'High' | 'Immediate';
  recommendedService: string;
  disclaimer: string;
}
