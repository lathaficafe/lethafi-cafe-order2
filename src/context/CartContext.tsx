"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem } from "../types/CartItem";
import { Product } from "../types/Product";
import { Addon } from "../types/Addon";
import { supabase } from "../utils/supabase";

interface CartContextType {
  cart: CartItem[];
  favorites: string[];
  addToCart: (product: Product, quantity: number, addons: Addon[], notes?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  subtotal: number;
  packagingFee: number;
  total: number;
  acceptingOrders: boolean;
  openingTime: string;
  closingTime: string;
  loadingStoreSettings: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [acceptingOrders, setAcceptingOrders] = useState<boolean>(true);
  const [openingTime, setOpeningTime] = useState<string>("2:00 PM");
  const [closingTime, setClosingTime] = useState<string>("2:00 AM");
  const [loadingStoreSettings, setLoadingStoreSettings] = useState<boolean>(true);

  // Load store settings and register realtime listener
  useEffect(() => {
    const fetchStoreSettings = async () => {
      try {
        const { data, error } = await supabase
          .from("store_settings")
          .select("accepting_orders, opening_time, closing_time")
          .eq("id", 1)
          .single();

        if (error) {
          throw error;
        }

        if (data) {
          setAcceptingOrders(data.accepting_orders);
          setOpeningTime(data.opening_time);
          setClosingTime(data.closing_time);
        }
      } catch (err) {
        console.error("Error loading store settings:", err);
      } finally {
        setLoadingStoreSettings(false);
      }
    };

    fetchStoreSettings();

    const channelStore = supabase
      .channel("store-settings-realtime")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "store_settings" },
        (payload) => {
          console.log("Realtime store settings update received:", payload.new);
          const updatedRow = payload.new;
          if (updatedRow.id === 1) {
            setAcceptingOrders(updatedRow.accepting_orders);
            setOpeningTime(updatedRow.opening_time);
            setClosingTime(updatedRow.closing_time);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channelStore);
    };
  }, []);

  // Safe mounting hook for Next.js hydration
  useEffect(() => {
    setIsMounted(true);
    try {
      const savedCart = localStorage.getItem("lethafi_cart");
      const savedFavorites = localStorage.getItem("lethafi_favorites");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch (e) {
      console.warn("localStorage is not accessible:", e);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem("lethafi_cart", JSON.stringify(cart));
    } catch (e) {
      console.warn("Failed to write to localStorage:", e);
    }
  }, [cart, isMounted]);

  // Save favorites to localStorage
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem("lethafi_favorites", JSON.stringify(favorites));
    } catch (e) {
      console.warn("Failed to write to localStorage:", e);
    }
  }, [favorites, isMounted]);

  // Add item to cart
  const addToCart = (product: Product, quantity: number, addons: Addon[], notes?: string) => {
    setCart((prevCart) => {
      // Create a unique cart item ID based on product ID and selected addons
      const selectedAddonIds = addons
        .filter((a) => a.selected)
        .map((a) => a.id)
        .sort()
        .join(",");
      const cartItemId = `${product.id}-${selectedAddonIds}-${notes || ""}`;

      // Check if item already exists in cart with identical customizations
      const existingItemIndex = prevCart.findIndex((item) => item.id === cartItemId);

      const addonPrice = addons.filter((a) => a.selected).reduce((sum, a) => sum + a.price, 0);
      const singleItemPrice = product.price + addonPrice;

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        const existingItem = updatedCart[existingItemIndex];
        const newQuantity = existingItem.quantity + quantity;
        updatedCart[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity,
          totalPrice: singleItemPrice * newQuantity,
        };
        return updatedCart;
      } else {
        const newItem: CartItem = {
          id: cartItemId,
          product,
          quantity,
          addons: addons.filter((a) => a.selected),
          notes,
          totalPrice: singleItemPrice * quantity,
        };
        return [...prevCart, newItem];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  // Update item quantity
  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id !== cartItemId) return item;
        const addonPrice = item.addons.reduce((sum, a) => sum + a.price, 0);
        const singleItemPrice = item.product.price + addonPrice;
        return {
          ...item,
          quantity,
          totalPrice: singleItemPrice * quantity,
        };
      })
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Toggle favorite
  const toggleFavorite = (productId: string) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId)
        ? prevFavorites.filter((id) => id !== productId)
        : [...prevFavorites, productId]
    );
  };

  // Check if favorite
  const isFavorite = (productId: string) => {
    return favorites.includes(productId);
  };

  // Calculate pricing totals
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const packagingFee = cart.reduce((sum, item) => sum + item.quantity * 5, 0);
  const total = subtotal + packagingFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleFavorite,
        isFavorite,
        subtotal,
        packagingFee,
        total,
        acceptingOrders,
        openingTime,
        closingTime,
        loadingStoreSettings,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
