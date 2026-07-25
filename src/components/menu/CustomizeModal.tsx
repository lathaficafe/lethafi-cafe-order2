"use client";

import React, { useState, useEffect } from "react";
import { Product } from "../../types/Product";
import { Addon } from "../../types/Addon";
import { useCart } from "../../context/CartContext";
import { X, Plus, Minus, Check, MessageSquare, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SafeImage } from "../shared/SafeImage";

interface CustomizeModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  product,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { addToCart, acceptingOrders } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [addons, setAddons] = useState<Addon[]>([
    { id: "addon-mayo", name: "Mayo Dip", price: 10, selected: false },
    { id: "addon-egg", name: "Egg", price: 10, selected: false },
    { id: "addon-cheese", name: "Cheese", price: 15, selected: false },
  ]);

  // Reset local state when modal opens with a new product
  useEffect(() => {
    if (product) {
      setQuantity(1);
      setNotes("");
      setAddons([
        { id: "addon-mayo", name: "Mayo Dip", price: 10, selected: false },
        { id: "addon-egg", name: "Egg", price: 10, selected: false },
        { id: "addon-cheese", name: "Cheese", price: 15, selected: false },
      ]);
    }
  }, [product, isOpen]);

  if (!product) return null;

  const handleAddonToggle = (id: string) => {
    setAddons((prev) =>
      prev.map((addon) =>
        addon.id === id ? { ...addon, selected: !addon.selected } : addon
      )
    );
  };

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  // Calculate pricing
  const basePrice = product.price;
  const addonsTotal = addons.filter((a) => a.selected).reduce((sum, a) => sum + a.price, 0);
  const singleItemPrice = basePrice + addonsTotal;
  const totalPrice = singleItemPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, addons, notes.trim());
    onSuccess(`${quantity}x ${product.name} added to cart!`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="relative z-10 w-full sm:max-w-xl bg-[#181818] border-t sm:border border-white/5 rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] sm:max-h-[85vh]"
          >
            {/* Header / Image section */}
            <div className="relative h-60 w-full shrink-0">
              <SafeImage
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
              {/* Fade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/25 to-black/35" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#181818]/90 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white transition-standard cursor-pointer shadow-premium"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Category tag */}
              <span className="absolute bottom-4 left-6 px-3 py-1 bg-[#FFB000]/20 text-[#FFB000] border border-[#FFB000]/30 text-xs font-bold uppercase rounded-btn">
                {product.category}
              </span>
            </div>

            {/* Scrollable Form Body */}
            <div className="px-6 py-4 overflow-y-auto space-y-6">
              {/* Title & Desc */}
              <div className="space-y-2">
                <h2 className="font-heading text-2xl font-bold text-white leading-tight">
                  Customize {product.name}
                </h2>
                <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-semibold mt-1">
                  <Clock className="w-3.5 h-3.5 text-[#FFB000]" />
                  <span>Prep time: {product.prepTime}</span>
                </div>
                <p className="font-body text-xs text-gray-400 leading-relaxed mt-2.5">
                  {product.description}
                </p>
              </div>

              {/* Addons Selection */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Select Add-ons
                </h3>
                <div className="space-y-2.5">
                  {addons.map((addon) => (
                    <button
                      key={addon.id}
                      onClick={() => handleAddonToggle(addon.id)}
                      className={`w-full p-4 rounded-[24px] border flex items-center justify-between transition-standard text-left cursor-pointer ${
                        addon.selected
                          ? "bg-[#FFB000]/5 border-[#FFB000]/40"
                          : "bg-white/2 border-white/5 hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-standard ${
                            addon.selected
                              ? "bg-[#FFB000] border-transparent"
                              : "border-gray-500"
                          }`}
                        >
                          {addon.selected && <Check className="w-3.5 h-3.5 text-black stroke-[3px]" />}
                        </div>
                        <span className="text-sm font-semibold text-white">{addon.name}</span>
                      </div>
                      <span className="text-sm font-bold text-[#FFB000]">+₹{addon.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Instructions Notes */}
              <div className="space-y-3">
                <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-gray-400">
                  <MessageSquare className="w-4 h-4 text-gray-500" />
                  <span>Special Instructions</span>
                </div>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Make it spicy, no onions, extra mayonnaise..."
                  className="w-full bg-[#202020] border border-white/5 rounded-full px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB000]/40 focus:ring-1 focus:ring-[#FFB000]/40 transition-standard"
                />
              </div>
            </div>

            {/* Bottom Actions footer */}
            <div className="p-6 bg-[#131313] border-t border-white/5 flex items-center justify-between shrink-0">
              {/* Quantity selectors */}
              <div className="flex items-center space-x-3 bg-[#181818] border border-white/5 p-1 rounded-full shadow-inner">
                <button
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#252525] text-gray-400 hover:text-white transition-standard disabled:opacity-40 disabled:hover:text-gray-400 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-bold text-white w-5 text-center">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#252525] text-gray-400 hover:text-white transition-standard cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Price & Add to Cart button */}
              <div className="flex items-center space-x-4">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Total</span>
                  <span className="text-xl font-black text-[#FFB000]">₹{totalPrice}</span>
                </div>
                {!acceptingOrders ? (
                  <button
                    disabled
                    className="px-8 py-3.5 bg-[#252525] border border-white/5 text-gray-500 rounded-full text-sm font-bold cursor-not-allowed select-none"
                  >
                    CLOSED
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="px-8 py-3.5 btn-glow-gradient rounded-full text-sm font-bold shadow-premium cursor-pointer"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default CustomizeModal;
