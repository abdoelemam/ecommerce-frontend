"use client";

import { useCategories } from "@/hooks/queries/useCategories";
import { useBrands } from "@/hooks/queries/useBrands";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

// Example attractive placeholder images for categories
const PROMO_IMAGES = [
  "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop"
];

export function MegaMenu() {
  const { data: categories, isLoading: isCatsLoading } = useCategories();
  const { data: brands, isLoading: isBrandsLoading } = useBrands();
  
  const [activeRoot, setActiveRoot] = useState<string | null>(null);

  // Group Categories into Roots and Subcategories Map
  const { rootCategories, subcategoriesByParent } = useMemo(() => {
    if (!categories) return { rootCategories: [], subcategoriesByParent: new Map() };
    
    const roots: any[] = [];
    const subs = new Map<string, any[]>();

    categories.forEach(cat => {
      const parentId = typeof cat.parentId === 'object' && cat.parentId !== null
        ? cat.parentId._id
        : cat.parentId;
        
      if (!parentId) {
        roots.push(cat);
      } else {
        if (!subs.has(parentId)) subs.set(parentId, []);
        subs.get(parentId)?.push(cat);
      }
    });
    
    return { rootCategories: roots.slice(0, 8), subcategoriesByParent: subs }; // limit root categories for layout
  }, [categories]);

  // Extract top brands
  const topBrands = useMemo(() => {
    if (!brands) return [];
    return brands.slice(0, 8); // Top 8 brands
  }, [brands]);

  // Loading state placeholder bar
  if (isCatsLoading) {
    return (
      <div className="w-full h-10 border-b border-border/40 bg-background/90 flex items-center justify-center gap-4 animate-pulse">
        <div className="h-4 w-24 bg-muted/50 rounded" />
        <div className="h-4 w-24 bg-muted/50 rounded" />
        <div className="h-4 w-24 bg-muted/50 rounded" />
      </div>
    );
  }

  // If no root categories, don't show the bar
  if (!rootCategories || rootCategories.length === 0) return null;

  return (
    <div 
      className="w-full border-b border-border/40 bg-background/95 backdrop-blur z-40 supports-[backdrop-filter]:bg-background/80 relative"
      onMouseLeave={() => setActiveRoot(null)}
    >
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <ul className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          
          {/* Static ALL CATEGORIES Link */}
          <li className="flex-shrink-0 relative group">
            <Link 
              href="/categories"
              className="flex items-center h-12 px-3 text-sm font-bold text-primary transition-colors hover:bg-primary/5 rounded-t-sm"
              onMouseEnter={() => setActiveRoot(null)}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              All Categories
            </Link>
          </li>

          {/* Root Category Triggers */}
          {rootCategories.map((root, idx) => {
            const hasSubs = (subcategoriesByParent.get(root._id)?.length || 0) > 0;
            const promoImg = PROMO_IMAGES[idx % PROMO_IMAGES.length];

            return (
              <li 
                key={root._id}
                className="flex-shrink-0"
                onMouseEnter={() => setActiveRoot(root._id)}
              >
                <Link
                  href={`/products?categoryId=${root._id}`}
                  className={cn(
                    "flex items-center h-12 px-3 text-sm font-semibold transition-colors rounded-t-md hover:bg-secondary/50",
                    activeRoot === root._id ? "text-primary bg-secondary/50" : "text-muted-foreground"
                  )}
                >
                  {root.name}
                  {hasSubs && <ChevronDown className="w-3.5 h-3.5 ml-1.5 opacity-50" />}
                </Link>

                {/* Dropdown Panel - Only shown if hovered */}
                {activeRoot === root._id && (
                  <div className="absolute left-0 top-full w-full bg-background border-b border-border shadow-2xl origin-top animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="container mx-auto px-4 py-8 max-w-screen-2xl">
                      
                      <div className="flex flex-col lg:flex-row gap-8">
                        {/* Subcategories Grid Area */}
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-6 pb-2 border-b border-border/50">
                            <h3 className="font-bold text-lg text-foreground">{root.name}</h3>
                            <Link href={`/products?categoryId=${root._id}`} className="text-sm text-primary font-medium hover:underline flex items-center">
                              Shop All {root.name} <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                          </div>
                          
                          {/* Columns of subcategories */}
                          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-6">
                            {hasSubs ? subcategoriesByParent.get(root._id)?.map((sub: any) => (
                              <Link 
                                key={sub._id}
                                href={`/products?categoryId=${sub._id}`}
                                className="group flex items-center p-2 -mx-2 rounded-lg hover:bg-secondary/30 transition-colors"
                              >
                                {sub.image?.secure_url ? (
                                  <div className="w-10 h-10 rounded-md overflow-hidden bg-white shrink-0 mr-3 border border-border/50">
                                    <Image src={sub.image.secure_url} alt={sub.name} width={40} height={40} className="object-cover w-full h-full" />
                                  </div>
                                ) : (
                                  <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center shrink-0 mr-3 border border-border/50">
                                    <LayoutGrid className="w-4 h-4 text-muted-foreground" />
                                  </div>
                                )}
                                <span className="font-medium text-sm text-muted-foreground group-hover:text-primary transition-colors line-clamp-2">
                                  {sub.name}
                                </span>
                              </Link>
                            )) : (
                              <p className="text-sm text-muted-foreground italic col-span-full">No subcategories available yet.</p>
                            )}
                          </div>
                        </div>

                        {/* Promo Image Area */}
                        <div className="hidden lg:block w-[300px] shrink-0">
                          <Link href={`/products?categoryId=${root._id}`} className="block relative w-full aspect-[4/5] rounded-2xl overflow-hidden group">
                            <Image 
                              src={promoImg} 
                              alt={`${root.name} Promotion`}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6">
                              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                                Top Deals
                              </span>
                              <h4 className="text-white text-xl font-bold mb-2 leading-tight">Explore the latest in {root.name}</h4>
                              <span className="text-white/80 text-sm font-medium flex items-center">Shop Now <ChevronRight className="w-4 h-4 ml-1" /></span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Brands Strip at the bottom of dropdown */}
                      {topBrands?.length > 0 && (
                        <div className="mt-8 pt-6 border-t border-border/50">
                          <h4 className="text-xs uppercase font-bold text-muted-foreground mb-4 tracking-wider">Top Brands</h4>
                          <div className="flex flex-wrap gap-4">
                            {topBrands.map((brand: any) => (
                              <Link 
                                key={brand._id}
                                href={`/products?brandId=${brand._id}`}
                                className="h-12 w-[120px] relative bg-secondary/20 hover:bg-white border text-center border-border/50 rounded-lg flex items-center justify-center overflow-hidden transition-all hover:shadow-md hover:border-primary/30 group"
                              >
                                {brand.image?.secure_url ? (
                                  <Image 
                                    src={brand.image.secure_url} 
                                    alt={brand.name} 
                                    fill 
                                    className="object-contain p-2 mix-blend-multiply opacity-70 group-hover:opacity-100 transition-opacity" 
                                  />
                                ) : (
                                  <span className="text-xs font-bold text-muted-foreground group-hover:text-primary">{brand.name}</span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
