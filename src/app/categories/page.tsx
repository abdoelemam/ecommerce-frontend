"use client";

import { useCategories } from "@/hooks/queries/useCategories";
import { Category } from "@/types/category";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { LayoutGrid, ChevronRight, Layers } from "lucide-react";

function CategoryCardSkeleton() {
  return (
    <div className="rounded-2xl bg-card border border-border/40 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-muted/50" />
      <div className="p-5">
        <div className="h-5 bg-muted/50 rounded-lg w-3/4" />
        <div className="h-4 bg-muted/30 rounded-lg w-1/2 mt-2" />
      </div>
    </div>
  );
}

function CategoryCard({ category, subcategoryCount }: { category: Category; subcategoryCount: number }) {
  const imageUrl = category.image?.secure_url || null;

  return (
    <Link
      href={`/products?categoryId=${category._id}`}
      className="group relative rounded-2xl bg-card border border-border/40 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="aspect-[4/3] relative bg-gradient-to-br from-primary/5 via-secondary/10 to-primary/10 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <LayoutGrid className="w-16 h-16 text-primary/20" />
          </div>
        )}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {category.name}
        </h3>
        <div className="flex items-center justify-between mt-2">
          {subcategoryCount > 0 ? (
            <span className="text-xs text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
              <Layers className="w-3 h-3" />
              {subcategoryCount} subcategories
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">Browse products</span>
          )}
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  );
}

export default function CategoriesPage() {
  const { data: categories, isLoading, isError } = useCategories();

  // Separate root categories and build subcategory count map
  const { rootCategories, subcategoryCountMap } = useMemo(() => {
    if (!categories) return { rootCategories: [], subcategoryCountMap: new Map<string, number>() };

    const countMap = new Map<string, number>();
    const roots: Category[] = [];

    for (const cat of categories) {
      const parentId = typeof cat.parentId === 'object' && cat.parentId !== null
        ? cat.parentId._id
        : cat.parentId;

      if (!parentId) {
        roots.push(cat);
      } else {
        countMap.set(parentId, (countMap.get(parentId) || 0) + 1);
      }
    }

    return { rootCategories: roots, subcategoryCountMap: countMap };
  }, [categories]);

  // Also get subcategories for display
  const subcategories = useMemo(() => {
    if (!categories) return [];
    return categories.filter((cat) => {
      const parentId = typeof cat.parentId === 'object' && cat.parentId !== null
        ? cat.parentId._id
        : cat.parentId;
      return !!parentId;
    });
  }, [categories]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 pb-20">
      {/* Hero */}
      <div className="relative w-full bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 py-16 px-4 border-b border-border/30 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="container mx-auto max-w-screen-xl text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
            <LayoutGrid className="w-4 h-4" />
            Explore
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Shop by <span className="text-primary">Category</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mt-3">
            Browse our curated collection of categories and find exactly what you&apos;re looking for
          </p>
        </div>
      </div>

      <main className="container mx-auto max-w-screen-xl px-4 mt-10">
        {/* Error */}
        {isError && (
          <div className="text-center py-20 bg-destructive/5 rounded-2xl border border-destructive/20 text-destructive">
            <h3 className="text-xl font-bold mb-2">Failed to load categories</h3>
            <p>Please try again later.</p>
          </div>
        )}

        {/* Root Categories */}
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-6">Main Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {isLoading &&
              Array.from({ length: 10 }).map((_, i) => <CategoryCardSkeleton key={i} />)
            }
            {!isLoading && rootCategories.map((cat) => (
              <CategoryCard
                key={cat._id}
                category={cat}
                subcategoryCount={subcategoryCountMap.get(cat._id) || 0}
              />
            ))}
          </div>
          {!isLoading && rootCategories.length === 0 && !isError && (
            <div className="text-center py-16 text-muted-foreground">
              <LayoutGrid className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No categories found</p>
            </div>
          )}
        </section>

        {/* Subcategories */}
        {subcategories.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight mb-6">All Subcategories</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {subcategories.map((cat) => {
                const parentName = typeof cat.parentId === 'object' && cat.parentId !== null
                  ? cat.parentId.name
                  : '';
                return (
                  <Link
                    key={cat._id}
                    href={`/products?categoryId=${cat._id}`}
                    className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-card border border-border/30 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center overflow-hidden">
                      {cat.image?.secure_url ? (
                        <Image src={cat.image.secure_url} alt={cat.name} width={56} height={56} className="object-cover rounded-2xl" />
                      ) : (
                        <LayoutGrid className="w-6 h-6 text-primary/40" />
                      )}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold group-hover:text-primary transition-colors line-clamp-1">{cat.name}</p>
                      {parentName && (
                        <p className="text-xs text-muted-foreground mt-0.5">in {parentName}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
