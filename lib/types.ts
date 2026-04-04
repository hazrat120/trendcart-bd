export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  discount: number;
  category: string;
  image: string;
  rating: number;
  inStock: boolean;
  sizes: (number | string)[];
  colors: string[];
  description: string;
}
