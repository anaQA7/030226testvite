export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  host: string;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  description: string;
  isSuperhost: boolean;
}

export interface FilterOptions {
  priceRange: [number, number];
  rooms: number | null;
  amenities: string[];
}

export type CategoryType = 
  | 'All'
  | 'Beachfront'
  | 'Cabins'
  | 'Trending'
  | 'Countryside'
  | 'Amazing pools'
  | 'Lakefront'
  | 'Design'
  | 'OMG!'
  | 'Tropical';
