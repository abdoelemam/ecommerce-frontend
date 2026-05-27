"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ProductImage } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductImageGalleryProps {
  images: ProductImage[];
  productName: string;
}

export default function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset to first image when images array changes (e.g. color switch)
  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  // Fallback if no images are provided
  const validImages = images && images.length > 0
    ? images
    : [{ secure_url: "https://placehold.co/600x600/png", key: "placeholder" } as ProductImage];

  const activeImage = validImages[activeIndex] || validImages[0];

  return (
    <div className="flex flex-col gap-6">
      {/* Main Large Image Display */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-3xl bg-muted/30 border border-border/50 shadow-sm transition-all duration-300 hover:shadow-md">
        <Image
          src={activeImage.secure_url}
          alt={`${productName} - View ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
          className="object-contain p-4 transition-all duration-500 group-hover:scale-105"
        />
      </div>

      {/* Thumbnails Row (at bottom) */}
      {validImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
          {validImages.map((img, index) => (
            <button
              key={img.key || index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all snap-start",
                activeIndex === index
                  ? "border-primary shadow-sm scale-110"
                  : "border-transparent opacity-60 hover:opacity-100 hover:border-primary/40"
              )}
            >
              <Image
                src={img.secure_url}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
