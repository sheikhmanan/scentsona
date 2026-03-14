export type Gender = 'men' | 'women' | 'unisex';
export type FilterKey = 'all' | 'men' | 'women' | 'unisex' | 'mid';

export interface Product {
  id: number;
  name: string;
  orig: string;
  gen: Gender;
  price: number;
  notes: string;
  img: string;
  mid?: boolean;
}
