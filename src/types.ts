export type CurrencyCode = 'NGN' | 'USD' | 'GBP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // Conversion rate relative to NGN (base currency)
  label: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  photo: string;
  phone: string;
  email: string;
}

export interface PropertyListing {
  id: string;
  title: string;
  description: string;
  priceNGN: number;
  type: 'Apartment' | 'Penthouse' | 'Duplex' | 'Terrace' | 'Mansion' | 'Commercial' | 'Land';
  status: 'For Sale' | 'For Rent';
  bedrooms: number;
  bathrooms: number;
  location: 'Maitama' | 'Asokoro' | 'Guzape' | 'Wuse II' | 'Jabi' | 'Katampe Extension' | string;
  images: string[];
  isFeatured?: boolean;
}

export interface ShortStayListing {
  id: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  pricePerNightNGN: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  type: 'text' | 'image';
  rating?: number;
  quote?: string;
  authorName?: string;
  authorTitle?: string;
  authorImage?: string;
  imageSrc?: string; // For lifestyle photo cards in the masonry grid
  gridSpan?: string; // Custom Tailwind grid-span classes if needed
}

export interface Curation {
  id: string;
  title: string;
  description: string;
  image: string;
  count: number;
}

export interface LifestyleTabData {
  description: string;
  places: string[];
  image: string;
}

export interface NeighborhoodData {
  slug: string;
  name: string;
  heroImage: string;
  description: string;
  subNeighborhoods: string[];
  lifestyleTabs: {
    schools: LifestyleTabData;
    hospitals: LifestyleTabData;
    landmarks: LifestyleTabData;
  };
  marketIndexImages: string[];
}
