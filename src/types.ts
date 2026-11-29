export type ProductCategory = 'hauts' | 'bas';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ColorVariant {
  name: string;
  image: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  categoryLabel: string;
  shortNote: string;
  description: string;
  specs: string[];
  variants: ColorVariant[];
  sizes: SizeOption[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  color: string;
  size: SizeOption;
  image: string;
  quantity: number;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'catalogue' }
  | { view: 'product'; productId: string }
  | { view: 'cart' };
