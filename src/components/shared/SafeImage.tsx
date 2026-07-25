"use client";

import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { Loader2, ImageOff } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  className = "",
  fill,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isValidSrc, setIsValidSrc] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Validate the URL src whenever it changes
  useEffect(() => {
    setHasError(false);
    setIsLoading(true);

    if (!src) {
      setIsValidSrc(false);
      setIsLoading(false);
      return;
    }

    const srcStr = typeof src === "string" ? src : "";

    // If it's a relative local path or data URI, it is valid
    if (srcStr.startsWith("/") || srcStr.startsWith("data:")) {
      setIsValidSrc(true);
      return;
    }

    // Try parsing the absolute URL
    try {
      new URL(srcStr);
      setIsValidSrc(true);
    } catch (e) {
      // Invalid URL syntax
      setIsValidSrc(false);
      setIsLoading(false);
    }
  }, [src]);

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  // 1. If URL format is completely invalid or empty
  if (!isValidSrc) {
    return (
      <div className={`relative bg-[#202020] flex flex-col items-center justify-center text-center p-4 border border-[#2A2A2A] rounded-t-[24px] ${className}`}>
        <ImageOff className="w-8 h-8 text-gray-600 mb-1.5" />
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Invalid Image Link</span>
      </div>
    );
  }

  // 2. If load failed (404, DNS error, broken image)
  if (hasError) {
    return (
      <div className="relative w-full h-full min-h-[inherit] overflow-hidden">
        {/* Render the high quality online fallback image instead */}
        <Image
          src={fallbackSrc}
          alt={alt || "Product placeholder"}
          fill={fill}
          className={`object-cover ${className}`}
          sizes={props.sizes || "(max-width: 768px) 50vw, 33vw"}
          {...props}
        />
        {/* Subtle label indicating it's a fallback */}
        <div className="absolute top-2 left-2 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] text-gray-400 font-bold uppercase">
          Fallback Image
        </div>
      </div>
    );
  }

  // 3. Normal rendering using standard Next.js image
  return (
    <div className="relative w-full h-full min-h-[inherit] overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-[#181818] flex items-center justify-center z-10">
          <Loader2 className="w-5 h-5 text-[#FFB000] animate-spin" />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        className={`object-cover ${className}`}
        onError={handleError}
        onLoad={handleLoad}
        {...props}
      />
    </div>
  );
};

export default SafeImage;
