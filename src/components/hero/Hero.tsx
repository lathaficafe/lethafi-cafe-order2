"use client";

import React from "react";
import { Star, Clock, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onStartOrdering: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartOrdering }) => {
  return (
    <div className="relative h-[80vh] min-h-[550px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Premium Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0D0D0D]" />

      {/* Floating particles or warm light glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFB000]/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-500" />

      {/* Central Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl mx-4 p-8 sm:p-10 md:p-12 glass-card rounded-card text-center shadow-premium"
      >
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
        >
          Lethafi Cafe
        </motion.h1>

        {/* Info Badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-8 text-xs sm:text-sm font-semibold tracking-wide text-white/95"
        >
          <div className="flex items-center space-x-1.5 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <Star className="w-4 h-4 text-[#FFB000] fill-[#FFB000]" />
            <span>4.8 (3.2k)</span>
          </div>

          <div className="flex items-center space-x-1.5 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <Clock className="w-4 h-4 text-[#FFB000]" />
            <span>20–30 mins</span>
          </div>

          <div className="flex items-center space-x-1.5 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <ShoppingBag className="w-4 h-4 text-[#FFB000]" />
            <span>Packaging ₹5/item</span>
          </div>
        </motion.div>

        {/* Large CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartOrdering}
          className="w-full sm:w-auto px-10 py-4 btn-glow-gradient rounded-full flex items-center justify-center space-x-3 text-base font-bold shadow-premium cursor-pointer"
        >
          <span>Start Ordering</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
export default Hero;
