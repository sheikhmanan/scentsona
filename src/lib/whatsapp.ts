import { WA_NUMBER } from '@/data/products';

export function wa(message: string): void {
  window.open(
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank'
  );
}

export function order(name: string, price: number): void {
  wa(`Hi Scentsona! I want to order *${name}* — Rs. ${price.toLocaleString()}. Please confirm availability 🌹`);
}
