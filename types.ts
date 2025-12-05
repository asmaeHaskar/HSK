export enum Page {
  HOME = 'home',
  SHOP = 'shop',
  HISTORY = 'history',
  CONTACT = 'contact',
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tagline: string;
}

export interface Founder {
  name: string;
  role: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}