"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, X, Sparkles } from "lucide-react";
import { Product } from "../../types/Product";
import { menuProducts } from "../../data/menuData";
import { highlightText } from "../../utils/format";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSuggestionClick: (productName: string) => void;
  products?: Product[];
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSuggestionClick,
  products,
}) => {
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update suggestions in real-time
  useEffect(() => {
    const trimmed = value.trim();
    if (trimmed.length > 1) {
      const itemsList = products || menuProducts;
      const filtered = itemsList
        .filter((product) => {
          const matchName = product.name.toLowerCase().includes(trimmed.toLowerCase());
          const matchCat = product.category.toLowerCase().includes(trimmed.toLowerCase());
          const matchDesc = product.description.toLowerCase().includes(trimmed.toLowerCase());
          
          // Search by tags (implicit tags like category, diet, best seller, and custom product tags)
          const implicitTags = [
            product.category.toLowerCase(),
            product.veg ? "veg" : "non-veg",
            product.bestSeller ? "best seller" : "",
            product.chefSpecial ? "chef special" : "",
            product.newArrival ? "new" : "",
            ...(product.tags || []).map((t) => t.toLowerCase()),
          ];
          const matchTag = implicitTags.some((tag) => tag.includes(trimmed.toLowerCase()));

          return matchName || matchCat || matchDesc || matchTag;
        })
        .slice(0, 5); // Display top 5 suggestions
      setSuggestions(filtered);
      setShowDropdown(true);
      setFocusedIndex(-1); // Reset key navigation focus
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  }, [value, products]);

  // Handle keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (focusedIndex >= 0 && focusedIndex < suggestions.length) {
        onSuggestionClick(suggestions[focusedIndex].name);
        setShowDropdown(false);
      } else if (suggestions.length > 0) {
        // Default to first suggestion if none focused
        onSuggestionClick(suggestions[0].name);
        setShowDropdown(false);
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  const handleClear = () => {
    onChange("");
    setSuggestions([]);
    setShowDropdown(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto px-4 z-30">
      <div className="relative group">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (value.trim().length > 1) setShowDropdown(true);
          }}
          placeholder="Search menu (burgers, wraps, drinks)..."
          className="w-full bg-[#181818] text-white placeholder-gray-500 pl-14 pr-12 py-4 text-sm font-medium border border-white/5 rounded-input focus:outline-none focus:border-[#FFB000]/40 focus:ring-1 focus:ring-[#FFB000]/40 focus:bg-[#181818] transition-standard shadow-premium"
          aria-label="Search Menu"
        />
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#FFB000] transition-standard" />
        
        {value && (
          <button
            onClick={handleClear}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white transition-standard cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute left-4 right-4 mt-2 bg-[#181818]/95 backdrop-blur-md border border-white/5 rounded-card overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-50"
        >
          <div className="py-2">
            <div className="px-4 py-1.5 text-xs text-gray-500 uppercase tracking-wider font-semibold border-b border-white/5 mb-1 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB000]" />
              <span>Suggested Matches</span>
            </div>
            {suggestions.map((product, idx) => (
              <button
                key={product.id}
                onClick={() => {
                  onSuggestionClick(product.name);
                  setShowDropdown(false);
                }}
                className={`w-full text-left px-5 py-3 flex items-center justify-between text-sm transition-standard border-b border-white/5 last:border-0 cursor-pointer ${
                  focusedIndex === idx
                    ? "bg-[#FFB000]/10 border-l-4 border-l-[#FFB000]"
                    : "hover:bg-[#FFB000]/5"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-white">
                    {highlightText(product.name, value)}
                  </span>
                  <span className="text-xs text-gray-500">
                    in {highlightText(product.category, value)}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#FFB000]">₹{product.price}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default SearchBar;
