import { CartItem } from "./CartItem";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  location: string; // Coordinate or landmark
  specialInstructions?: string;
  paymentMethod: "COD" | "UPI" | "Card";
  items: CartItem[];
  subtotal: number;
  packagingFee: number;
  total: number;
  status: "pending" | "preparing" | "delivered";
  createdAt: string;
}
