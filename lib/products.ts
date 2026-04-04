import productsData from "@/data/products.json";
import type { Product } from "@/lib/types";

export function getProducts(): Product[] {
  return productsData as Product[];
}

export function getProductById(id: number): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getCategories(): string[] {
  const set = new Set(getProducts().map((p) => p.category));
  return [...set].sort();
}
