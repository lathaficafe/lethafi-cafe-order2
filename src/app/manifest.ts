import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lethafi Cafe | Premium Fast Food",
    short_name: "Lethafi Cafe",
    description: "Modern, premium cafe ordering platform for burgers, wraps, loaded fries, and beverages.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D0D0D",
    theme_color: "#FFB000",
    icons: [
      {
        src: "/icon.png", // Fallback path
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-large.png", // Fallback path
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
