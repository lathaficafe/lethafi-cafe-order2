"use client";

import React from "react";
import { Product } from "../../types/Product";
import { useCart } from "../../context/CartContext";
import { Heart, Star, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { SafeImage } from "../shared/SafeImage";
import { GlowEffect } from "../animations/GlowEffect";

interface ProductCardProps {
  product: Product;
  onCustomizeClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onCustomizeClick,
}) => {
  const { toggleFavorite, isFavorite, addToCart, acceptingOrders } = useCart();
  const favorited = isFavorite(product.id);

  // Determine if item has customizable options (Addons: Mayo Dip, Egg, Cheese)
  const isCustomizable = [
    "Burger",
    "Wraps",
    "Loaded Fries",
    "Sandwiches",
    "Club Sandwich",
    "Rolls",
    "Maggie",
    "Combos",
    "Big Deals",
  ].includes(product.category);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!acceptingOrders) {
      if (isCustomizable) {
        onCustomizeClick(product);
      }
      return;
    }
    if (product.availability === false) return;
    if (isCustomizable) {
      onCustomizeClick(product);
    } else {
      // Direct quick-add to cart with no default addons
      addToCart(product, 1, [
        { id: "addon-mayo", name: "Mayo Dip", price: 10, selected: false },
        { id: "addon-egg", name: "Egg", price: 10, selected: false },
        { id: "addon-cheese", name: "Cheese", price: 15, selected: false },
      ]);
    }
  };

  return (
    <GlowEffect className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        className="group relative bg-[#181818] border border-white/5 rounded-[24px] overflow-hidden shadow-premium transition-all duration-300 hover:border-[#FFB000]/20 flex flex-col h-full"
      >
        {/* Product Image Section (Occupies ~70% of card) */}
        <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden shrink-0">
          <SafeImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
          {/* Dark image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

          {/* Top Left: Small Bestseller Badge */}
          {product.bestSeller && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="px-2 py-0.5 bg-gradient-to-r from-[#FFB000] to-[#FF8C00] text-black text-[8px] font-black tracking-wide uppercase rounded-full shadow-[0_2px_6px_rgba(255,176,0,0.3)]">
                ★ POPULAR
              </span>
            </div>
          )}

          {/* Top Right: Favorite Heart Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-[#181818]/90 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-standard cursor-pointer shadow-premium hover:border-[#FFB000]/30"
            aria-label="Toggle Favorite"
          >
            <motion.div whileTap={{ scale: 1.3 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
              <Heart
                className={`w-3.5 h-3.5 transition-colors ${
                  favorited ? "text-red-500 fill-red-500 drop-shadow-[0_0_4px_rgba(239,68,68,0.5)]" : "text-gray-300"
                }`}
              />
            </motion.div>
          </button>

          {/* Bottom Overlays: Diet Indicator & Rating */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
            {/* Veg/Non-veg small badge */}
            <div className="flex items-center space-x-1 bg-[#181818]/90 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/5">
              <span
                className={`w-2.5 h-2.5 flex items-center justify-center border ${
                  product.veg ? "border-green-500" : "border-red-500"
                } p-0.5 rounded-[2px]`}
              >
                <span className={`w-1 h-1 rounded-full ${product.veg ? "bg-green-500" : "bg-red-500"}`} />
              </span>
            </div>

            {/* Compact Rating */}
            <div className="flex items-center space-x-0.5 bg-[#181818]/90 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/5">
              <Star className="w-2.5 h-2.5 text-[#FFB000] fill-[#FFB000]" />
              <span className="text-[9px] font-black text-white">4.8</span>
            </div>
          </div>
        </div>

        {/* Compact Bottom Section */}
        <div className="p-3.5 flex flex-col flex-1 justify-between bg-[#181818]">
          <h3 className="font-heading text-sm sm:text-base font-bold text-white group-hover:text-[#FFB000] transition-standard line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Price & Add Action Row */}
          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5">
            <span className="text-base sm:text-lg font-black text-[#FFB000]">₹{product.price}</span>

            {!acceptingOrders ? (
              isCustomizable ? (
                <button
                  onClick={handleAddClick}
                  className="px-4.5 py-1.5 bg-[#252525] border border-white/5 text-gray-300 hover:text-white text-xs font-bold rounded-full transition-all duration-300 cursor-pointer shadow-premium flex items-center space-x-1"
                >
                  <span>DETAILS</span>
                </button>
              ) : (
                <button
                  disabled
                  className="px-4.5 py-1.5 bg-[#252525] border border-white/5 text-gray-500 text-xs font-bold rounded-full cursor-not-allowed flex items-center space-x-1 select-none"
                >
                  <span>CLOSED</span>
                </button>
              )
            ) : product.availability !== false ? (
              <button
                onClick={handleAddClick}
                className="px-4.5 py-1.5 btn-glow-gradient text-black text-xs font-bold rounded-full transition-all duration-300 cursor-pointer shadow-premium flex items-center space-x-1"
              >
                <span>ADD</span>
                <Plus className="w-3 h-3 stroke-[3px]" />
              </button>
            ) : (
              <button
                disabled
                className="px-4.5 py-1.5 bg-[#252525] border border-white/5 text-gray-500 text-xs font-bold rounded-full cursor-not-allowed flex items-center space-x-1 select-none"
              >
                <span>OUT OF STOCK</span>
              </button>
            )}
          </div>
          
          {/* Subtle customizable helper note */}
          {isCustomizable && (
            <span className="text-[8px] font-bold text-gray-500 text-right mt-1 tracking-wider uppercase">
              Customizable
            </span>
          )}
        </div>
      </motion.div>
    </GlowEffect>
  );
};
export default ProductCard;
