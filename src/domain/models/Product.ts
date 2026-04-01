 
export interface Product {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  discountPercentage: number;
  promotionalPrice: number;
  imageUrl: string;
  category: string;
  rating: number;
  reviewCount: number;
}