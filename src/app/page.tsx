"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { menuProducts } from "../data/menuData";
import { Product } from "../types/Product";
import { ErrorBoundary } from "../components/shared/ErrorBoundary";
import { EmptyState } from "../components/shared/EmptyState";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/hero/Hero";
import SearchBar from "../components/menu/SearchBar";
import CategoryFilter from "../components/menu/CategoryFilter";
import ProductCard from "../components/menu/ProductCard";
import CustomizeModal from "../components/menu/CustomizeModal";
import CartSidebar from "../components/cart/CartSidebar";
import CheckoutModal from "../components/checkout/CheckoutModal";
import { ToastContainer, ToastItem } from "../components/ui/toast";
import { WifiOff, ShoppingBag, ArrowRight, Heart, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../utils/supabase";

const mapDbProductToFrontend = (dbRow: any): Product => {
  const staticProduct = menuProducts[dbRow.id - 1];
  return {
    ...staticProduct,
    id: dbRow.id.toString(),
    name: dbRow.name,
    price: dbRow.price,
    category: dbRow.category,
    description: dbRow.description || "",
    image: dbRow.image,
    veg: dbRow.veg ?? true,
    availability: dbRow.availability ?? true
  };
};

export default function Home() {
  // UI & Menu States
  const [products, setProducts] = useState<Product[]>(menuProducts);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDiet, setSelectedDiet] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("hero");

  // Dialog & Sidebar toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customizeProduct, setCustomizeProduct] = useState<Product | null>(null);

  // System states
  const [isOnline, setIsOnline] = useState(true);
  const [splashLoading, setSplashLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const { cart, favorites, total, isFavorite, acceptingOrders, openingTime, closingTime, loadingStoreSettings } = useCart();
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Monitor network status and fake initial loading
  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => {
      setIsOnline(true);
      addToast("Connection restored. Back online!", "success");
    };
    const handleOffline = () => {
      setIsOnline(false);
      addToast("You are currently offline. Please check your network.", "warning");
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Initial Splash Screen and Skeleton loading timers
    const splashTimer = setTimeout(() => setSplashLoading(false), 1500);
    const skeletonTimer = setTimeout(() => setIsLoading(false), 2200);

    // Fetch products from Supabase and listen to Realtime changes
    const fetchProductsFromDb = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("id", { ascending: true });

        if (error) throw error;

        if (data) {
          const mapped = data.map(mapDbProductToFrontend);
          setProducts(mapped);
        }
      } catch (err) {
        console.error("Failed to fetch products from Supabase:", err);
      }
    };

    fetchProductsFromDb();

    const channel = supabase
      .channel("products-realtime")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "products" },
        (payload) => {
          console.log("Realtime product update received:", payload.new);
          const updatedDbRow = payload.new;
          setProducts((prev) =>
            prev.map((prod) => {
              if (prod.id === updatedDbRow.id.toString()) {
                return {
                  ...prod,
                  availability: updatedDbRow.availability ?? true
                };
              }
              return prod;
            })
          );
        }
      )
      .subscribe();

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearTimeout(splashTimer);
      clearTimeout(skeletonTimer);
      supabase.removeChannel(channel);
    };
  }, []);

  // Update active navigation section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      const sections = ["hero", "menu", "big-deals", "combos", "beverages"];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToast = (message: string, type: "success" | "warning" | "info" = "success") => {
    const newToast: ToastItem = {
      id: Math.random().toString(),
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // Filter products for the "Browse Menu" section
  const filteredProducts = products.filter((product) => {
    // Category filter
    if (selectedCategory === "popular") {
      if (!product.bestSeller) return false;
    } else if (selectedCategory !== "all" && product.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    // Diet tags filter
    if (selectedDiet === "veg" && !product.veg) return false;
    if (selectedDiet === "non-veg" && product.veg) return false;

    // Search query filter
    if (searchQuery.trim()) {
      const trimmed = searchQuery.trim().toLowerCase();
      const matchName = product.name.toLowerCase().includes(trimmed);
      const matchCat = product.category.toLowerCase().includes(trimmed);
      const matchDesc = product.description.toLowerCase().includes(trimmed);
      
      const implicitTags = [
        product.category.toLowerCase(),
        product.veg ? "veg" : "non-veg",
        product.bestSeller ? "best seller" : "",
        product.chefSpecial ? "chef special" : "",
        product.newArrival ? "new" : "",
        ...(product.tags || []).map((t) => t.toLowerCase()),
      ];
      const matchTag = implicitTags.some((tag) => tag.includes(trimmed));

      if (!matchName && !matchCat && !matchDesc && !matchTag) return false;
    }

    return true;
  });

  // Extract separate fixed menu blocks
  // Get exactly one best seller from 4 distinct key categories: Burger, Wraps, Loaded Fries, Mojitos
  const popularCategories = ["Burger", "Wraps", "Loaded Fries", "Mojitos"];
  const popularProducts = popularCategories.map(cat => 
    products.find(p => p.category === cat && p.bestSeller) || 
    products.find(p => p.category === cat)
  ).filter((p): p is Product => !!p);
  const bigDealsProducts = products.filter((p) => p.category === "Big Deals");
  const combosProducts = products.filter((p) => p.category === "Combos");
  const beveragesProducts = products.filter((p) =>
    ["Mojitos", "Fresh Juices", "Hot Beverages"].includes(p.category)
  );

  return (
    <ErrorBoundary>
      {/* 1. Initial Splash Logo Loading Screen */}
      <AnimatePresence>
        {splashLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#0D0D0D] flex flex-col items-center justify-center select-none"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-center space-y-4"
            >
              <div className="flex flex-col items-center">
                <span className="font-heading text-4xl sm:text-5xl tracking-widest text-white font-bold leading-none animate-pulse">
                  LETHAFI
                </span>
                <span className="font-body text-xs tracking-[0.4em] text-[#FFB000] font-semibold leading-none mt-2">
                  CAFE
                </span>
              </div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFB000] to-[#FF8C00] mx-auto rounded-full mt-4 animate-bounce" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative bg-[#0D0D0D] text-white min-h-screen flex flex-col">
        {/* Offline Alert Banner */}
        <AnimatePresence>
          {!isOnline && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-900/90 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold text-center flex items-center justify-center space-x-2 fixed top-0 left-0 right-0 z-50 border-b border-red-500/20"
            >
              <WifiOff className="w-4 h-4 text-red-400 animate-pulse" />
              <span>Offline Mode: Orders will be placed once your internet connection is restored.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Toast Alerts */}
        <ToastContainer toasts={toasts} onClose={removeToast} />

        {/* Sticky Header Navbar */}
        <Navbar
          onCartToggle={() => setIsCartOpen(true)}
          onFavoritesToggle={() => setIsFavoritesOpen(true)}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {!acceptingOrders && !loadingStoreSettings && (
          <div className="w-full max-w-5xl mx-auto px-4 mt-24 -mb-16 animate-fade-in relative z-20">
            <div className="p-6 rounded-[24px] bg-[#141414]/95 border border-red-500/20 shadow-premium flex flex-col items-center text-center space-y-2">
              <span className="px-3 py-1 bg-red-500/10 text-red-500 text-[10px] font-black tracking-widest uppercase rounded-full">
                ● Cafe Closed
              </span>
              <h3 className="text-lg font-bold text-white tracking-wide">
                We're currently closed
              </h3>
              <p className="text-xs text-gray-400 font-medium">
                We're accepting orders daily from {openingTime} to {closingTime}.
              </p>
              <p className="text-[10px] text-gray-500 italic">
                We look forward to serving you soon.
              </p>
            </div>
          </div>
        )}

        {/* Home Sections Container */}
        <main className="flex-1 w-full pt-20">
          {/* Section 1: Hero */}
          <section id="hero">
            <Hero onStartOrdering={() => handleNavigate("menu")} />
          </section>

          {/* Section 2: Search */}
          <div className="py-12 bg-gradient-to-b from-black/20 to-[#0D0D0D]">
            <SearchBar
              value={searchQuery}
              products={products}
              onChange={(val) => {
                setSearchQuery(val);
                if (val.trim()) {
                  handleNavigate("menu");
                }
              }}
              onSuggestionClick={(name) => {
                setSearchQuery(name);
                handleNavigate("menu");
              }}
            />
          </div>

          {/* Section 3: Categories & Filters */}
          <div className="relative py-4 bg-[#0D0D0D] border-y border-white/5 z-10">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                handleNavigate("menu");
              }}
              selectedDiet={selectedDiet}
              onSelectDiet={setSelectedDiet}
            />
          </div>

          {/* Skeletons loader screen */}
          {isLoading ? (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-96 rounded-card shimmer-bg border border-white/5" />
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
              {/* Section 4: Popular Right Now */}
              {selectedCategory === "all" && !searchQuery && (
                <section id="popular" className="space-y-8 scroll-mt-24">
                  <div className="flex flex-col space-y-2">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide">
                      🔥 Popular Right Now
                    </h2>
                    <p className="font-body text-xs text-gray-500">Our highest rated, top selling fast food selections.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {popularProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onCustomizeClick={setCustomizeProduct}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Section 5: Browse Menu Section */}
              <section id="menu" className="space-y-8 scroll-mt-24">
                <div className="flex flex-col space-y-2">
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide">
                    {selectedCategory === "all" ? "🍔 Browse Entire Menu" : `Browse ${selectedCategory}`}
                  </h2>
                  <p className="font-body text-xs text-gray-500">Pick from our custom chef recipes and drinks catalog.</p>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onCustomizeClick={setCustomizeProduct}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-20 border border-dashed border-white/5 rounded-card">
                    <EmptyState
                      type="search"
                      onActionClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                        setSelectedDiet("all");
                      }}
                      actionText="Reset Filters"
                    />
                  </div>
                )}
              </section>

              {/* Section 6: Big Deals Section */}
              {selectedCategory === "all" && !searchQuery && (
                <section id="big-deals" className="space-y-8 scroll-mt-24">
                  <div className="flex flex-col space-y-2">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide text-white">
                      🎉 Big Deals &amp; Bundles
                    </h2>
                    <p className="font-body text-xs text-gray-500">Ultimate family meal combos and party packs for large cravings.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {bigDealsProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onCustomizeClick={setCustomizeProduct}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Section 7: Combos Section */}
              {selectedCategory === "all" && !searchQuery && (
                <section id="combos" className="space-y-8 scroll-mt-24">
                  <div className="flex flex-col space-y-2">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide text-white">
                      🍱 Combined Combos
                    </h2>
                    <p className="font-body text-xs text-gray-500">Delicious items coupled with drinks and fries at a special budget.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {combosProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onCustomizeClick={setCustomizeProduct}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Section 8: Beverages Section */}
              {selectedCategory === "all" && !searchQuery && (
                <section id="beverages" className="space-y-8 scroll-mt-24">
                  <div className="flex flex-col space-y-2">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide text-white">
                      🍹 Refreshing Beverages
                    </h2>
                    <p className="font-body text-xs text-gray-500">Handcrafted Mojitos, squeezed fresh juices, and warm comforting coffee.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {beveragesProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onCustomizeClick={setCustomizeProduct}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>

        {/* Section 9: Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Customization Bottom Sheet / Modal */}
        <CustomizeModal
          product={customizeProduct}
          isOpen={!!customizeProduct}
          onClose={() => setCustomizeProduct(null)}
          onSuccess={(msg) => addToast(msg, "success")}
        />

        {/* Right Drawer Slide Cart Panel */}
        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckoutClick={() => {
            if (!acceptingOrders) return;
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />

        {/* Favorites Drawer Sidebar */}
        <AnimatePresence>
          {isFavoritesOpen && (
            <div className="fixed inset-0 z-50 overflow-hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFavoritesOpen(false)}
                className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              />
              <div className="absolute inset-y-0 right-0 max-w-full flex">
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="w-screen max-w-md bg-[#0D0D0D] border-l border-white/5 shadow-2xl flex flex-col h-full"
                >
                  <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between shrink-0 bg-[#0A0A0A]">
                    <div className="flex items-center space-x-2.5">
                      <Heart className="w-5 h-5 text-[#FFB000] fill-[#FFB000]" />
                      <h2 className="font-heading text-lg font-bold text-white tracking-wide">
                        Your Favorites
                      </h2>
                    </div>
                    <button
                      onClick={() => setIsFavoritesOpen(false)}
                      className="p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-standard cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                    {favorites.length > 0 ? (
                      products
                        .filter((p) => isFavorite(p.id))
                        .map((product) => (
                          <div key={product.id} className="border-b border-white/5 pb-4 last:border-0">
                            <ProductCard
                              product={product}
                              onCustomizeClick={(p) => {
                                setIsFavoritesOpen(false);
                                setCustomizeProduct(p);
                              }}
                            />
                          </div>
                        ))
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <EmptyState type="favorites" onActionClick={() => setIsFavoritesOpen(false)} actionText="Close list" />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* Checkout Modal Layer */}
        <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />

        {/* Sticky mobile quick checkout bar */}
        <AnimatePresence>
          {cartItemCount > 0 && !isCartOpen && !isCheckoutOpen && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="md:hidden fixed bottom-6 left-4 right-4 z-30 pointer-events-auto"
            >
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full p-4 bg-gradient-to-r from-[#FFB000] to-[#FF8C00] text-black font-bold flex items-center justify-between shadow-[0_10px_30px_rgba(255,176,0,0.3)] rounded-full cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-[#FFB000] w-6 h-6 flex items-center justify-center text-xs font-black rounded-full">
                    {cartItemCount}
                  </span>
                  <span>View Order</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-lg font-black mr-1">₹{total}</span>
                  <ArrowRight className="w-4 h-4 stroke-[3px]" />
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ErrorBoundary>
  );
}
