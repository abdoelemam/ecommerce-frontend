"use client";

import { useProducts } from "@/hooks/queries/useProducts";
import { useCategories } from "@/hooks/queries/useCategories";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/products/ProductCardSkeleton";
import { FilterSidebar } from "@/components/products/FilterSidebar";
import { ProductSort } from "@/components/products/ProductSort";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { LayoutGrid, SlidersHorizontal } from "lucide-react";
import Image from "next/image";

// Dummy category data for the top bubbles (Noon style)
const TOP_CATEGORIES = [
  { name: "Electronics", icon: "https://placehold.co/150x150/f5f5f5/666?text=Elec" },
  { name: "Mobiles", icon: "https://placehold.co/150x150/f5f5f5/666?text=Mob" },
  { name: "Men's Fashion", icon: "https://placehold.co/150x150/f5f5f5/666?text=Men" },
  { name: "Women's Fashion", icon: "https://placehold.co/150x150/f5f5f5/666?text=Women" },
  { name: "Home & Kitchen", icon: "https://placehold.co/150x150/f5f5f5/666?text=Home" },
  { name: "Beauty", icon: "https://placehold.co/150x150/f5f5f5/666?text=Beauty" },
  { name: "Baby & Toys", icon: "https://placehold.co/150x150/f5f5f5/666?text=Baby" },
  { name: "Sports", icon: "https://placehold.co/150x150/f5f5f5/666?text=Sports" },
  { name: "Automotive", icon: "https://placehold.co/150x150/f5f5f5/666?text=Auto" },
  { name: "Books", icon: "https://placehold.co/150x150/f5f5f5/666?text=Books" },
];

import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function ProductsPageContent() {
  const { data: products, isLoading: isProductsLoading, isError, error } = useProducts();
  const { data: categories } = useCategories();
  const searchParams = useSearchParams();

  // Filter & Sort State
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [sortBy, setSortBy] = useState<string>("newest");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    const catId = searchParams.get("categoryId");
    const brdId = searchParams.get("brandId");
    const search = searchParams.get("search");
    
    if (catId) setSelectedCategories([catId]);
    if (brdId) setSelectedBrands([brdId]);
    if (search) setSearchQuery(decodeURIComponent(search));
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p) => {
        const nameMatch = p.name ? String(p.name).toLowerCase().includes(query) : false;
        const descMatch = p.description ? String(p.description).toLowerCase().includes(query) : false;
        return nameMatch || descMatch;
      });
    }

    if (selectedCategories.length > 0) {
      // Find all descendant categories
      const getAllDescendantIds = (catIds: string[], allCats: any[]): string[] => {
        let result = [...catIds];
        let currentLevel = [...catIds];
        
        while (currentLevel.length > 0) {
          const children = allCats.filter(c => {
             const pId = typeof c.parentId === 'object' ? c.parentId?._id : c.parentId;
             return currentLevel.includes(pId);
          });
          const childIds = children.map(c => c._id);
          result = [...result, ...childIds];
          currentLevel = childIds;
        }
        return result;
      };

      const extendedCategoryIds = getAllDescendantIds(selectedCategories, categories || []);

      result = result.filter((p) => {
        const catId = typeof p.categoryId === "object" ? (p.categoryId as any)._id : p.categoryId;
        return extendedCategoryIds.includes(catId);
      });
    }

    if (selectedBrands.length > 0) {
      result = result.filter((p) => {
        const brandId = typeof p.brandId === "object" ? (p.brandId as any)._id : p.brandId;
        return selectedBrands.includes(brandId);
      });
    }

    result = result.filter(
      (p) => p.finalPrice >= priceRange[0] && p.finalPrice <= priceRange[1]
    );

    result.sort((a, b) => {
      if (sortBy === "price-low-high") return a.finalPrice - b.finalPrice;
      if (sortBy === "price-high-low") return b.finalPrice - a.finalPrice;
      if (sortBy === "rating") return b.rateAvg - a.rateAvg;
      if (sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return 0;
    });

    return result;
  }, [products, categories, selectedCategories, selectedBrands, priceRange, sortBy, searchQuery]);

  const handleCategoryChange = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleBrandChange = (id: string) => {
    setSelectedBrands((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 500000]);
    setSortBy("newest");
    setSearchQuery("");
  };

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-red-500 mb-2">Failed to load products</h2>
        <p className="text-gray-500">{(error as any)?.message || "Please check your connection and try again."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7FA] font-sans">
      
      {/* Category Bubbles Row (Noon Style) */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto max-w-screen-2xl px-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6 min-w-max">
            {(categories ? categories.filter(c => !c.parentId) : TOP_CATEGORIES).map((cat: any, idx) => {
              const isSelected = selectedCategories.includes(cat._id);
              return (
                <button 
                  key={cat._id || idx} 
                  onClick={() => cat._id && handleCategoryChange(cat._id)}
                  className="flex flex-col items-center gap-2 group w-20"
                >
                  <div className={`w-[72px] h-[72px] rounded-full overflow-hidden bg-gray-50 border transition-all flex items-center justify-center p-1.5 ${isSelected ? 'border-primary shadow-md' : 'border-gray-200 group-hover:border-primary group-hover:shadow-md'}`}>
                    <Image 
                      src={cat.image?.secure_url || cat.icon || "https://placehold.co/150x150/f5f5f5/666?text=Cat"} 
                      alt={cat.name} 
                      width={60} 
                      height={60} 
                      className="object-contain w-full h-full mix-blend-multiply" 
                    />
                  </div>
                  <span className={`text-[11px] font-bold text-center leading-tight line-clamp-2 transition-colors ${isSelected ? 'text-primary' : 'text-gray-700 group-hover:text-primary'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 max-w-screen-2xl">
        
        {/* Results Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          <div className="mb-4 sm:mb-0 flex items-center gap-2">
            <h1 className="text-lg font-bold text-gray-900">
              {filteredProducts.length} results
            </h1>
            {searchQuery && (
              <span className="text-sm text-gray-500">for "{searchQuery}"</span>
            )}
          </div>
          
          <div className="bg-white p-1 rounded-lg border border-gray-200 shadow-sm w-full sm:w-auto">
             <ProductSort
                totalItems={filteredProducts.length}
                sortBy={sortBy}
                onSortChange={setSortBy}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4">

          {/* Sidebar - Desktop Only */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0 bg-white p-5 rounded-lg border border-gray-200 self-start sticky top-24">
            <FilterSidebar
              products={products || []}
              allCategories={categories}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              priceRange={priceRange}
              onCategoryChange={handleCategoryChange}
              onBrandChange={handleBrandChange}
              onPriceChange={(val) => setPriceRange(val as [number, number])}
              onClearAll={handleClearAll}
            />
          </aside>

          {/* Main Content */}
          <section className="flex-1">

            {/* Mobile Filter Trigger */}
            <div className="lg:hidden mb-4">
              <Sheet>
                <SheetTrigger className="w-full">
                  <Button variant="outline" className="w-full bg-white border-gray-200 rounded-lg h-12 flex items-center justify-center gap-2 text-gray-700 font-bold pointer-events-none">
                    <SlidersHorizontal className="w-4 h-4" /> Filters & Categories
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[350px] p-0 rounded-r-2xl bg-white">
                  <div className="h-full overflow-y-auto p-6">
                    <FilterSidebar
                      products={products || []}
                      allCategories={categories}
                      selectedCategories={selectedCategories}
                      selectedBrands={selectedBrands}
                      priceRange={priceRange}
                      onCategoryChange={handleCategoryChange}
                      onBrandChange={handleBrandChange}
                      onPriceChange={(val) => setPriceRange(val as [number, number])}
                      onClearAll={handleClearAll}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Product Grid / List */}
            {isProductsLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className={cn(
                "grid",
                viewMode === 'grid'
                  ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
                  : "grid-cols-1 gap-4"
              )}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 bg-white rounded-lg border border-gray-200 text-center px-6">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <LayoutGrid className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">No products found</h3>
                <p className="text-gray-500 mb-6 max-w-sm text-sm">
                  We couldn't find any products matching your current filters. Try adjusting them to see more results.
                </p>
                <Button onClick={handleClearAll} className="rounded-lg px-8 bg-gray-900 hover:bg-gray-800 text-white font-bold h-12">
                  Reset Filters
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <ProductsPageContent />
    </Suspense>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

