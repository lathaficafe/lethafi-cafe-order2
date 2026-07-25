import type { Metadata, Viewport } from "next";
import { CartProvider } from "../context/CartContext";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Lethafi Cafe | Premium Fast Food & Beverages",
  description: "Experience the finest modern burgers, wraps, loaded fries, fresh juices, and signature mojitos at Lethafi Cafe. Premium taste with an atmospheric aesthetic.",
  keywords: "Lethafi Cafe, Burger House, Loaded Fries, Mojito Bar, Premium Fast Food, Bangalore cafe",
  authors: [{ name: "Lethafi Cafe" }],
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Lethafi Cafe",
  "image": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
  "priceRange": "$$",
  "telephone": "+919876543210",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1st Floor, City Center Mall, Near MG Road",
    "addressLocality": "Bangalore",
    "addressRegion": "KA",
    "postalCode": "560001",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "11:00",
      "closes": "23:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday"],
      "opens": "11:00",
      "closes": "00:00"
    }
  ],
  "servesCuisine": "Fast Food, Cafe, Burgers, Wraps, Loaded Fries, Beverages"
};

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "name": "Lethafi Cafe Menu",
  "mainEntityOfPage": "https://lethaficafe.com",
  "hasMenuSection": [
    {
      "@type": "MenuSection",
      "name": "Burgers",
      "description": "Gourmet toasted burgers with custom sauces."
    },
    {
      "@type": "MenuSection",
      "name": "Wraps",
      "description": "Flavorful grilled tortillas stuffed with dynamic fillings."
    },
    {
      "@type": "MenuSection",
      "name": "Loaded Fries",
      "description": "Crispy golden potato fries smothered in double cheeses."
    },
    {
      "@type": "MenuSection",
      "name": "Combos & Big Deals",
      "description": "Combined lunch/dinner packages and family bundles."
    },
    {
      "@type": "MenuSection",
      "name": "Beverages",
      "description": "Chilled mojitos, fresh juices, and warm comforting coffee."
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-[#0D0D0D]">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0D0D0D] text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
