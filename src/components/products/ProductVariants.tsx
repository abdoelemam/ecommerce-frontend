"use client";

import { useState, useEffect, useCallback } from "react";
import { ProductVariant, ProductImage } from "@/types/product";
import { cn } from "@/lib/utils";
import { Ruler } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface ProductVariantsProps {
  variants?: ProductVariant[];
  basePrice: number;
  discount: number;
  fallbackImages: ProductImage[];
  onVariantChange: (variant: ProductVariant | null, finalPrice: number) => void;
  onColorImagesChange: (images: ProductImage[]) => void;
}

// Helper to map color names to hex values for the swatches
const getColorHex = (colorName: string) => {
  const map: Record<string, string> = {
    "olive green": "#556B2F",
    "navy": "#1a2530",
    "black": "#111111",
    "cream": "#f3eee8",
    "white": "#ffffff",
    "gray": "#808080",
    "red": "#8b0000",
    "blue": "#00008b",
  };
  return map[colorName.toLowerCase()] || colorName; // Fallback to CSS color name if not in map
};

export default function ProductVariants({ variants, basePrice, discount, fallbackImages, onVariantChange, onColorImagesChange }: ProductVariantsProps) {
  const colors = Array.from(
    new Set(
      variants?.map(v => v.color)
        .filter(c => c && c.toLowerCase() !== "n/a" && c.toLowerCase() !== "null")
    )
  ) as string[];

  const sizes = Array.from(
    new Set(
      variants?.map(v => v.size)
        .filter(s => s && s.toLowerCase() !== "n/a" && s.toLowerCase() !== "null")
    )
  ) as string[];

  const [selectedColor, setSelectedColor] = useState<string | null>(colors.length > 0 ? colors[0] : null);
  const [selectedSize, setSelectedSize] = useState<string | null>(sizes.length > 0 ? sizes[0] : null);

  const getColorImages = useCallback((color: string): ProductImage[] => {
    const variant = variants?.find(
      v => v.color === color && v.images && v.images.length > 0
    );
    return variant?.images || fallbackImages;
  }, [variants, fallbackImages]);

  useEffect(() => {
    if (selectedColor) {
      const images = getColorImages(selectedColor);
      onColorImagesChange(images);
    } else {
      onColorImagesChange(fallbackImages);
    }
  }, [selectedColor]); 

  useEffect(() => {
    let matchedVariant: ProductVariant | null = null;

    if (variants && variants.length > 0) {
        matchedVariant = variants.find(v => 
            (selectedColor ? v.color === selectedColor : true) && 
            (selectedSize ? v.size === selectedSize : true)
        ) || null;

        if (!matchedVariant && !selectedColor && !selectedSize) {
          matchedVariant = variants[0];
        }
    }

    const priceDiff = matchedVariant?.priceDiff || 0;
    const currentBasePrice = basePrice + priceDiff;
    const currentFinalPrice = currentBasePrice - (currentBasePrice * (discount / 100));

    onVariantChange(matchedVariant, currentFinalPrice);
  }, [selectedColor, selectedSize, variants, basePrice, discount, onVariantChange]);

  if (colors.length === 0 && sizes.length === 0) return null;

  return (
    <div className="space-y-6">
      
      {/* Colors Selection */}
      {colors.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-gray-900">Color:</h4>
            <span className="text-sm text-gray-600 capitalize">{selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => {
              const isSelected = selectedColor === color;
              const bgHex = getColorHex(color);
              const variantImages = getColorImages(color);
              const colorThumbnail = variantImages && variantImages.length > 0 ? variantImages[0].secure_url : null;
              
              return (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "relative w-14 h-14 rounded-full overflow-hidden transition-all flex items-center justify-center p-[2px]",
                    isSelected ? "ring-2 ring-primary ring-offset-2" : "ring-1 ring-gray-200 hover:ring-primary/50"
                  )}
                  title={color}
                  aria-label={`Select color ${color}`}
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    {colorThumbnail ? (
                      <Image 
                        src={colorThumbnail} 
                        alt={color} 
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span 
                        className="block w-full h-full shadow-inner"
                        style={{ backgroundColor: bgHex }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes Selection */}
      {sizes.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-gray-900">Size</h4>
            <Link href="#" className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors">
              <Ruler className="w-3.5 h-3.5" />
              Size Guide
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "min-w-[50px] h-11 px-3 rounded-lg border text-sm font-bold transition-colors",
                    isSelected
                      ? "bg-[#556B2F] text-white border-[#556B2F]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-gray-900"
                  )}
                >
                  {size.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}

