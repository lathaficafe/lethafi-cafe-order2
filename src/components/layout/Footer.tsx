"use client";

import React from "react";
import { Clock, MapPin, Phone, Instagram, MessageSquare, ArrowUp, Navigation } from "lucide-react";

interface FooterProps {
  onNavigate: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo & Intro */}
          <div className="space-y-4">
            <div className="flex flex-col items-start cursor-pointer" onClick={() => onNavigate("hero")}>
              <span className="font-heading text-2xl tracking-wider text-white font-bold leading-none">
                LETHAFI
              </span>
              <span className="font-body text-xs tracking-[0.3em] text-[#FFB000] font-semibold leading-none mt-1">
                CAFE
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
              Savor premium fast food crafted with fresh ingredients, signature marinades, and an atmospheric premium cafe feel.
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://instagram.com/lethaficafe"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#181818] border border-white/5 flex items-center justify-center text-gray-400 hover:text-[#FFB000] hover:border-[#FFB000]/30 transition-standard shadow-premium"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#181818] border border-white/5 flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500/30 transition-standard shadow-premium"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-white tracking-wide flex items-center space-x-2">
              <Clock className="w-5 h-5 text-[#FFB000]" />
              <span>Opening Hours</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Monday - Friday</span>
                <span className="text-white font-medium">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Saturday - Sunday</span>
                <span className="text-white font-medium">11:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">Kitchen Closes</span>
                <span className="text-gray-400 font-medium">30 mins before closing</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-white tracking-wide flex items-center space-x-2">
              <Phone className="w-5 h-5 text-[#FFB000]" />
              <span>Contact Us</span>
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-gray-500 mt-1 shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919876543210" className="text-white hover:text-[#FFB000] transition-standard">
                    +91 98765 43210
                  </a>
                  <a href="tel:+919876543211" className="text-gray-500 hover:text-[#FFB000] transition-standard text-xs">
                    +91 98765 43211
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gray-500 mt-1 shrink-0" />
                <span className="leading-relaxed">
                  Lethafi Cafe, 1st Floor, City Center Mall, Near MG Road, Bangalore, KA - 560001
                </span>
              </li>
            </ul>
          </div>

          {/* Location & Navigation */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-white tracking-wide flex items-center space-x-2">
              <Navigation className="w-5 h-5 text-[#FFB000]" />
              <span>Find Us</span>
            </h3>
            <div className="rounded-card overflow-hidden bg-[#181818] border border-white/5 p-4 flex flex-col items-start space-y-3">
              <span className="text-xs leading-normal">
                Easily locate our physical store for dine-in or take-out orders.
              </span>
              <a
                href="https://maps.google.com/?q=Lethafi+Cafe+Bangalore"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-full bg-[#252525] hover:bg-[#FFB000]/10 hover:text-[#FFB000] border border-white/5 flex items-center justify-center space-x-2 text-sm font-semibold text-white transition-standard cursor-pointer shadow-premium"
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Lethafi Cafe. All rights reserved. Let&apos;s thafi bout it!</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <button onClick={handleScrollTop} className="flex items-center space-x-1.5 text-gray-500 hover:text-[#FFB000] transition-standard cursor-pointer">
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
