"use client";

import React from "react";
import { CartItem } from "../../types/CartItem";
import { useCart } from "../../context/CartContext";
import { Trash2, Plus, Minus, Edit, AlertCircle } from "lucide-react";
import { SafeImage } from "../shared/SafeImage";

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const addonsList = item.addons.map((a) => a.name).join(", ");

  return (
    <div className="group relative bg-[#181818] border border-white/5 p-4 rounded-card flex flex-col space-y-3.5 transition-standard duration-300 hover:border-white/10 shadow-premium">
      <div className="flex items-center space-x-4">
        {/* Thumbnail Image */}
        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
          <SafeImage
            src={item.product.image}
            alt={item.product.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Product details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between space-x-2">
            <h4 className="font-heading text-sm font-bold text-white line-clamp-1">
              {item.product.name}
            </h4>
            <span className="text-sm font-black text-[#FFB000] shrink-0">
              ₹{item.totalPrice}
            </span>
          </div>

          {/* Addons List */}
          {addonsList && (
            <p className="text-[10px] text-gray-500 font-semibold mt-1">
              + {addonsList}
            </p>
          )}

          {/* Special Instructions Notes */}
          {item.notes && (
            <div className="flex items-center space-x-1 mt-1.5 text-[10px] text-gray-500 italic font-medium max-w-xs">
              <AlertCircle className="w-3 h-3 text-gray-600 mt-0.5 shrink-0" />
              <span className="line-clamp-1">{item.notes}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Row */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-1">
        {/* Quantity Controls */}
        <div className="flex items-center space-x-2.5 bg-[#202020] border border-white/5 px-2.5 py-1 rounded-btn">
          <button
            onClick={handleDecrement}
            className="text-gray-400 hover:text-white transition-standard p-1 cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-xs font-bold text-white w-4 text-center">{item.quantity}</span>
          <button
            onClick={handleIncrement}
            className="text-gray-400 hover:text-white transition-standard p-1 cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        {/* Delete Trigger */}
        <button
          onClick={handleRemove}
          className="text-gray-600 hover:text-red-500 hover:bg-red-500/10 p-2 rounded-full transition-standard cursor-pointer"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
export default CartItemRow;
