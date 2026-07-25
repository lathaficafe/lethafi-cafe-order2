"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { ShoppingBag, Heart, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onCartToggle: () => void;
  onFavoritesToggle: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onCartToggle,
  onFavoritesToggle,
  activeSection,
  onNavigate,
}) => {
  const { cart, favorites } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cart item count calculation
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "menu", label: "Menu" },
    { id: "big-deals", label: "Big Deals" },
    { id: "combos", label: "Combos" },
    { id: "beverages", label: "Beverages" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-standard duration-300 ${
        isScrolled
          ? "bg-[#0D0D0D]/80 backdrop-blur-md py-4 border-b border-white/5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div
            onClick={() => onNavigate("hero")}
            className="cursor-pointer group flex flex-col items-start"
          >
            <span className="font-heading text-2xl tracking-wider text-white font-bold leading-none">
              LETHAFI
            </span>
            <span className="font-body text-xs tracking-[0.3em] text-[#FFB000] font-semibold leading-none mt-1 group-hover:text-[#FF8C00] transition-standard">
              CAFE
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative font-body text-sm font-medium tracking-wide transition-standard py-1 cursor-pointer ${
                  activeSection === link.id
                    ? "text-[#FFB000]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FFB000] to-[#FF8C00] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Favorites Icon */}
            <button
              onClick={onFavoritesToggle}
              className="relative p-2 text-gray-400 hover:text-[#FFB000] hover:scale-105 transition-standard cursor-pointer"
              aria-label="Favorites"
            >
              <Heart className="w-6 h-6" />
              {favorites.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF8C00] text-[9px] font-bold text-white"
                >
                  {favorites.length}
                </motion.span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={onCartToggle}
              className="relative p-2.5 rounded-full bg-[#181818] border border-white/5 text-[#FFB000] hover:text-white hover:bg-[#FFB000]/10 hover:border-[#FFB000]/30 transition-standard cursor-pointer shadow-premium"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <motion.span
                  key={cartItemCount}
                  initial={{ scale: 0.6, y: -4 }}
                  animate={{ scale: 1, y: 0 }}
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#FFB000] to-[#FF8C00] text-[10px] font-bold text-black border-2 border-[#0D0D0D]"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white transition-standard cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D0D0D] border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left font-body text-base font-medium py-2 px-3 rounded-xl transition-standard ${
                    activeSection === link.id
                      ? "text-[#FFB000] bg-[#181818]"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
export default Navbar;
