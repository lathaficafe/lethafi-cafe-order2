"use client";

import React from "react";
import { Search, Heart, ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  type: "search" | "favorites" | "cart" | "success";
  onActionClick?: () => void;
  actionText?: string;
  orderId?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type,
  onActionClick,
  actionText,
  orderId,
}) => {
  const configs = {
    search: {
      icon: Search,
      iconColor: "text-gray-500",
      title: "No Search Results",
      description: "We couldn't find any matches. Try looking for burgers, wraps, or hot beverages!",
      buttonStyle: "bg-white/5 border border-white/10 hover:bg-white/10 text-white",
    },
    favorites: {
      icon: Heart,
      iconColor: "text-[#FFB000]",
      title: "No Favorites Yet",
      description: "Add items to your favorites list by tapping the heart icon on any product card.",
      buttonStyle: "btn-glow-gradient text-black",
    },
    cart: {
      icon: ShoppingBag,
      iconColor: "text-[#FFB000]",
      title: "Your Cart is Empty",
      description: "You haven't added any items to your order yet. Explore our delicious menu!",
      buttonStyle: "btn-glow-gradient text-black",
    },
    success: {
      icon: CheckCircle,
      iconColor: "text-[#22C55E]",
      title: "Order Placed Successfully!",
      description: `Thank you for ordering from Lethafi Cafe. Your order ${
        orderId ? `#${orderId}` : ""
      } is being prepared with warm care. Estimated delivery: 20-30 mins.`,
      buttonStyle: "btn-glow-gradient text-black",
    },
  };

  const current = configs[type];
  const IconComponent = current.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center p-8 max-w-sm mx-auto space-y-6"
    >
      {/* Icon Wrapper */}
      <motion.div
        animate={
          type === "success"
            ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
            : { y: [0, -6, 0] }
        }
        transition={{
          repeat: Infinity,
          duration: type === "success" ? 1.5 : 3,
          ease: "easeInOut",
        }}
        className={`w-20 h-20 rounded-full bg-[#181818] border border-white/5 flex items-center justify-center ${current.iconColor} shadow-premium`}
      >
        <IconComponent className="w-9 h-9" />
      </motion.div>

      {/* Text Details */}
      <div className="space-y-2">
        <h3 className="font-heading text-xl font-bold text-white tracking-wide">
          {current.title}
        </h3>
        <p className="font-body text-xs text-gray-500 leading-relaxed">
          {current.description}
        </p>
      </div>

      {/* Optional action CTA */}
      {onActionClick && (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onActionClick}
          className={`w-full py-3.5 px-6 rounded-full text-xs font-bold tracking-wider uppercase transition-standard flex items-center justify-center space-x-2 cursor-pointer shadow-premium ${current.buttonStyle}`}
        >
          <span>{actionText || "Continue"}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </motion.div>
  );
};
export default EmptyState;
