"use client";

import React from "react";
import { useCart } from "../../context/CartContext";
import { CartItemRow } from "./CartItemRow";
import { EmptyState } from "../shared/EmptyState";
import { X, ShoppingBag, CreditCard, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckoutClick: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  onCheckoutClick,
}) => {
  const { cart, subtotal, packagingFee, total, acceptingOrders } = useCart();

  // Scroll locking when sidebar is active
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-[#0D0D0D] border-l border-white/5 shadow-2xl flex flex-col h-full"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between shrink-0 bg-[#0A0A0A]">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-[#FFB000]/10 border border-[#FFB000]/20 text-[#FFB000]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-white tracking-wide">
                    Your Order
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-standard cursor-pointer"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable list content */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => <CartItemRow key={item.id} item={item} />)
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <EmptyState type="cart" onActionClick={onClose} actionText="Browse Menu" />
                  </div>
                )}
              </div>

              {/* Footer Section */}
              {cart.length > 0 && (
                <div className="bg-[#0A0A0A] border-t border-white/5 p-6 space-y-5 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.6)]">
                  {/* Prices breakdown */}
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="text-white font-medium">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Packaging Charges</span>
                      <span className="text-white font-medium">₹{packagingFee}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white pt-2.5 border-t border-white/5">
                      <span>Grand Total</span>
                      <span className="text-[#FFB000] text-lg font-black">₹{total}</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="space-y-3">
                    {!acceptingOrders ? (
                      <button
                        disabled
                        className="w-full py-4 bg-[#252525] border border-white/5 text-gray-500 rounded-full flex items-center justify-center space-x-2 text-sm font-bold shadow-premium cursor-not-allowed select-none"
                      >
                        <CreditCard className="w-4 h-4 text-gray-500" />
                        <span>Ordering Suspended (Cafe Closed)</span>
                      </button>
                    ) : (
                      <button
                        onClick={onCheckoutClick}
                        className="w-full py-4 btn-glow-gradient rounded-full flex items-center justify-center space-x-2 text-sm font-bold shadow-premium cursor-pointer"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Proceed to Checkout</span>
                      </button>
                    )}
                    <button
                      onClick={onClose}
                      className="w-full py-3.5 bg-white/2 hover:bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-full text-xs font-semibold tracking-wide flex items-center justify-center space-x-1.5 transition-standard cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Continue Shopping</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default CartSidebar;
