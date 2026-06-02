export type Language = 'en' | 'hi';
export type Theme = 'light' | 'dark';

export interface MenuItem {
  id: string;
  categoryId: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  image: string;
  isVegetarian: boolean;
}

export interface MenuCategory {
  id: string;
  name: Record<Language, string>;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: Record<Language, string>;
  date: string;
}
