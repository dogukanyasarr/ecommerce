export interface Product {
  _id: number;
  title: string;
  isNew: boolean;
  oldPrice: string;
  price: number;
  discountedPrice?: number; // yeni ekledim
  description: string;
  category: string;
  type: string;             // yeni ekledim
  stock: number;            // yeni ekledim
  brand: string;            // yeni ekledim
  size: string[];           // yeni ekledim
  image: string;
  rating: number;
  quantity?: number;
}