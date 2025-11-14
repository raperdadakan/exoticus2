export type Page = 'home' | 'facility' | 'strains' | 'story' | 'brand' | 'merchandise' | 'where-to-buy' | 'contact';

export type Theme = 'light' | 'dark' | 'cinematic';

export interface Strain {
  id: number;
  name: string;
  type: 'Indica' | 'Sativa' | 'Hybrid';
  description: string;
  imageUrl: string;
  terpenes: { name: string; iconColor: string }[];
  effects: string[];
}

export interface Merchandise {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface Retailer {
    id: number;
    name: string;
    address: string;
    city: string;
    phone: string;
    imageUrl: string;
}

export interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    imageUrl: string;
}