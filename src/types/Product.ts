export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  prepTime: string;
  image: string;
  veg: boolean; // true = Veg, false = Non-Veg
  bestSeller?: boolean;
  chefSpecial?: boolean;
  newArrival?: boolean;
  tags?: string[];
  availability?: boolean;
}
