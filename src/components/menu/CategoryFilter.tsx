"use client";

import React from "react";
import { menuCategories } from "../../data/menuData";
import { Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  selectedDiet: "all" | "veg" | "non-veg";
  onSelectDiet: (diet: "all" | "veg" | "non-veg") => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedDiet,
  onSelectDiet,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 select-none">
      {/* Category Horizontal Scroller */}
      <div className="flex overflow-x-auto space-x-3 pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth z-10">
        {/* Featured Popular Pill */}
        <button
          onClick={() => onSelectCategory("popular")}
          className="relative flex items-center space-x-1.5 px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-standard cursor-pointer shadow-premium shrink-0 border border-white/5 hover:border-[#FFB000]/30 overflow-hidden"
        >
          {selectedCategory === "popular" && (
            <motion.span
              layoutId="activeCategoryBg"
              className="absolute inset-0 bg-gradient-to-r from-[#FFB000] to-[#FF8C00] z-0"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className={`relative z-10 flex items-center space-x-1.5 ${
            selectedCategory === "popular" ? "text-black" : "text-gray-300 hover:text-white"
          }`}>
            <Sparkles className={`w-4 h-4 ${selectedCategory === "popular" ? "text-black fill-black" : "text-[#FFB000]"}`} />
            <span>Popular Right Now</span>
          </span>
        </button>

        {/* Regular categories dynamically generated from menu */}
        {menuCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="relative px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-standard cursor-pointer shadow-premium shrink-0 border border-white/5 hover:border-[#FFB000]/30 overflow-hidden"
          >
            {selectedCategory === category.id && (
              <motion.span
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-gradient-to-r from-[#FFB000] to-[#FF8C00] z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${
              selectedCategory === category.id ? "text-black" : "text-gray-300 hover:text-white"
            }`}>
              {category.name}
            </span>
          </button>
        ))}
      </div>

      {/* Diet Filters (All / Veg / Non-Veg) */}
      <div className="flex items-center justify-center space-x-3 pt-2">
        {(["all", "veg", "non-veg"] as const).map((diet) => (
          <button
            key={diet}
            onClick={() => onSelectDiet(diet)}
            className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-standard cursor-pointer border ${
              selectedDiet === diet
                ? "bg-[#FFB000]/15 text-[#FFB000] border-[#FFB000]/40 shadow-[0_0_15px_rgba(255,176,0,0.15)]"
                : "bg-[#181818] text-gray-500 border-white/5 hover:text-gray-300"
            }`}
          >
            {selectedDiet === diet && <Check className="w-3.5 h-3.5" />}
            <span>
              {diet === "all" ? "All Items" : diet === "veg" ? "Pure Veg 🌱" : "Non-Veg 🍗"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
export default CategoryFilter;
