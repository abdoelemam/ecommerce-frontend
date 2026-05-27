"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

interface ProductSliderProps {
  products: Product[];
  title?: string;
  isLoading?: boolean;
}

export function ProductSlider({ products, title, isLoading }: ProductSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  if (!isLoading && (!products || products.length === 0)) return null;

  return (
    <div className="space-y-6">
      {title && (
        <div className="flex items-center justify-between px-1">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">{title}</h3>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full border border-border/60 hover:bg-secondary transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full border border-border/60 hover:bg-secondary transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory px-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="min-w-[280px] snap-start">
              <ProductCardSkeleton />
            </div>
          ))
          : products.map((product) => (
            <div key={product._id} className="min-w-[280px] max-w-[320px] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
      </div>
    </div>
  );
}
