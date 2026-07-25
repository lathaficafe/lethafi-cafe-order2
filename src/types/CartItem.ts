import { Product } from "./Product";
import { Addon } from "./Addon";

export interface CartItem {
  id: string; // Unique identifier combining product.id and selected addons
  product: Product;
  quantity: number;
  addons: Addon[];
  notes?: string;
  totalPrice: number; // (product.price + sum(addons.price)) * quantity
}
