import type { Product } from '@/types';

export const WA_NUMBER = '923064768198';

export const products: Product[] = [
  { id: 1,  name: 'Sahara Noir',   orig: 'Dior Sauvage',               gen: 'men',    price: 2199, notes: 'Bergamot · Ambroxan · Pepper',     img: '/images/sahara-noir.png' },
  { id: 2,  name: 'Neel Royale',   orig: 'Bleu de Chanel',             gen: 'men',    price: 2199, notes: 'Citrus · Cedarwood · Incense',       img: '/images/neel-royale.png' },
  { id: 3,  name: 'Junoon',        orig: 'Versace Eros',               gen: 'men',    price: 2199, notes: 'Mint · Vanilla · Apple',             img: '/images/junoon.png' },
  { id: 4,  name: 'Raat Ka Raja',  orig: 'Club de Nuit Intense',       gen: 'men',    price: 2199, notes: 'Pineapple · Birch · Musk',           img: '/images/raat-ka-raja.png' },
  { id: 5,  name: 'Shola',         orig: 'Stronger With You',          gen: 'men',    price: 2199, notes: 'Cardamom · Vanilla · Amber',         img: '/images/shola.png' },
  { id: 6,  name: 'Shab-e-Itr',   orig: 'Afnan 9PM',                  gen: 'men',    price: 2199, notes: 'Cinnamon · Vanilla · Amber',         img: '/images/shab-e-itr.png' },
  { id: 7,  name: 'Neelo',         orig: 'Black Opium YSL',            gen: 'women',  price: 2199, notes: 'Coffee · Vanilla · White Flowers',   img: '/images/neelo.png' },
  { id: 8,  name: 'Rani',          orig: 'Good Girl Carolina Herrera', gen: 'women',  price: 2199, notes: 'Jasmine · Tonka · Rose',             img: '/images/rani.png' },
  { id: 9,  name: 'Bahar',         orig: 'Gucci Bloom',                gen: 'women',  price: 2199, notes: 'Jasmine · Tuberose · Rangoon',       img: '/images/bahar.png' },
  { id: 10, name: 'Gulbahar',      orig: "Bombshell Victoria's Secret",gen: 'women',  price: 2199, notes: 'Peony · Citrus · Musk',             img: '/images/gulbahar.png' },
  { id: 11, name: 'Amaan',         orig: 'Lattafa Khamrah',            gen: 'unisex', price: 2199, notes: 'Oud · Vanilla · Saffron',           img: '/images/amaan.png' },
  { id: 12, name: 'Rooh',          orig: 'Angel Share By Kilian',      gen: 'unisex', price: 2199, notes: 'Cognac · Tonka · Vanilla',           img: '/images/rooh.png' },
  { id: 13, name: 'Taj',           orig: 'Creed Aventus',              gen: 'men',    price: 2499, notes: 'Pineapple · Birch · Oak Moss',       img: '/images/taj.png',  mid: true },
  { id: 14, name: 'Noor',          orig: 'Miss Dior',                  gen: 'women',  price: 2499, notes: 'Rose · Lily · Iris',                img: '/images/noor.png', mid: true },
  { id: 15, name: 'Ishq',          orig: 'Baccarat Rouge 540',         gen: 'unisex', price: 2499, notes: 'Jasmine · Amberwood · Cedar',        img: '/images/ishq.png', mid: true },
];

export const featuredProducts = [
  products[0],   // Sahara Noir
  products[12],  // Taj
  products[6],   // Neelo
  products[14],  // Ishq
];
