import React from "react";

/**
 * Formats a number as Indian Rupee (INR) currency.
 */
export const formatPrice = (price: number): string => {
  return `₹${price}`;
};

/**
 * Highlights matches of a query string inside a target text by wrapping them in a styled span.
 */
export const highlightText = (text: string, query: string): React.ReactNode => {
  if (!query || !query.trim()) {
    return text;
  }

  const regex = new RegExp(`(${query.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    regex.test(part) ? (
      <span key={index} className="bg-[#FFB000]/30 text-[#FFB000] font-bold rounded-sm px-0.5">
        {part}
      </span>
    ) : (
      part
    )
  );
};
