export interface Category {
  id: string;
  slug: string;
  nameAr: string;
  nameFr: string;
  taglineAr: string;
  taglineFr: string;
  image: string;
  icon: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameFr: string;
  descAr: string;
  descFr: string;
  priceTnd: number;
  oldPriceTnd?: number;
  image: string;
  categoryId: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  badgeAr?: string;
  badgeFr?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Bundle {
  id: string;
  nameAr: string;
  nameFr: string;
  descAr: string;
  descFr: string;
  priceTnd: number;
  oldPriceTnd: number;
  image: string;
  itemsAr: string[];
  itemsFr: string[];
}

export type Language = 'ar' | 'fr';
