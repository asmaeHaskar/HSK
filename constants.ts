import { Product, Founder, FaqItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sérum Éclat Chimiste',
    category: 'Sérum',
    price: 45,
    description: 'Vitamine C stabilisée & Acide Hyaluronique pour un teint radieux.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop',
    tagline: 'Vitamine C & Acide Hyaluronique'
  },
  {
    id: '2',
    name: 'Crème Bio-Active',
    category: 'Crème',
    price: 60,
    description: 'Une hydratation intense grâce aux céramides végétaux.',
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1780&auto=format&fit=crop',
    tagline: 'Céramides Végétaux & Peptides'
  },
  {
    id: '3',
    name: 'Masque Détox Argile',
    category: 'Masque',
    price: 38,
    description: 'Purifie en profondeur sans dessécher la peau.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?q=80&w=1887&auto=format&fit=crop',
    tagline: 'Charbon Activé & Zinc'
  },
  {
    id: '4',
    name: 'Huile de Nuit Régénérante',
    category: 'Sérum',
    price: 60,
    description: 'Répare la barrière cutanée pendant votre sommeil.',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=1926&auto=format&fit=crop',
    tagline: 'Retinol Doux & Huiles Précieuses'
  },
   {
    id: '5',
    name: 'Nettoyant Doux pH 5.5',
    category: 'Nettoyant',
    price: 25,
    description: 'Nettoie sans agresser le microbiome.',
    image: 'https://images.unsplash.com/photo-1556228720-1957be98f31e?q=80&w=1887&auto=format&fit=crop',
    tagline: 'Extrait de Thé Vert'
  }
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Hajar Hasker',
    role: 'CO-FONDATRICE & DIRECTRICE R&D',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop'
  },
  {
    name: 'Salma Igounni',
    role: 'CO-FONDATRICE & RESPONSABLE QUALITÉ',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop'
  },
  {
    name: 'Kawthar Lokmane',
    role: 'CO-FONDATRICE & BRAND MANAGER',
    image: 'https://images.unsplash.com/photo-1598550832205-d41f1e9a8e9f?q=80&w=1887&auto=format&fit=crop'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Les produits sont-ils adaptés aux peaux sensibles ?",
    answer: "Oui, toutes nos formules 'Smart Skin' sont testées dermatologiquement et conçues avec des ingrédients apaisants comme l'aloe vera et le panthénol pour respecter le microbiome des peaux les plus réactives."
  },
  {
    question: "D'où proviennent vos ingrédients ?",
    answer: "Nous privilégions les ingrédients d'origine naturelle sourcés éthiquement, principalement au Maroc pour nos huiles précieuses (Argan, Figue de Barbarie) et auprès de laboratoires certifiés pour nos actifs biotechnologiques."
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "Pour le Maroc, la livraison prend 24 à 48h. Pour l'international, comptez 5 à 7 jours ouvrés."
  },
  {
    question: "Acceptez-vous les retours ?",
    answer: "Nous acceptons les retours des produits non ouverts et scellés dans un délai de 14 jours après réception."
  }
];
