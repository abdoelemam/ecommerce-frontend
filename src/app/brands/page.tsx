"use client";

import { useBrands } from "@/hooks/queries/useBrands";
import Image from "next/image";
import Link from "next/link";
import { Award } from "lucide-react";

function BrandCardSkeleton() {
  return (
    <div className="rounded-2xl bg-card border border-border/40 overflow-hidden animate-pulse">
      <div className="aspect-square bg-muted/50" />
      <div className="p-4">
        <div className="h-4 bg-muted/50 rounded-lg w-2/3 mx-auto" />
      </div>
    </div>
  );
}

export default function BrandsPage() {
  const { data: brands, isLoading, isError } = useBrands();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 pb-20">
      {/* Hero */}
      <div className="relative w-full bg-gradient-to-r from-secondary/10 via-primary/5 to-secondary/10 py-16 px-4 border-b border-border/30 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23000\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="container mx-auto max-w-screen-xl text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
            <Award className="w-4 h-4" />
            Top Brands
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Shop by <span className="text-primary">Brand</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mt-3">
            Discover products from the brands you love and trust
          </p>
        </div>
      </div>

      <main className="container mx-auto max-w-screen-xl px-4 mt-10">
        {/* Error */}
        {isError && (
          <div className="text-center py-20 bg-destructive/5 rounded-2xl border border-destructive/20 text-destructive">
            <h3 className="text-xl font-bold mb-2">Failed to load brands</h3>
            <p>Please try again later.</p>
          </div>
        )}

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {isLoading &&
            Array.from({ length: 12 }).map((_, i) => <BrandCardSkeleton key={i} />)
          }
          {!isLoading && brands?.map((brand) => (
            <Link
              key={brand._id}
              href={`/products?brandId=${brand._id}`}
              className="group rounded-2xl bg-card border border-border/40 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Brand Logo */}
              <div className="aspect-square relative bg-white flex items-center justify-center p-6 overflow-hidden">
                <Image
                  src={brand.image.secure_url}
                  alt={brand.name}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Brand Name */}
              <div className="p-4 text-center border-t border-border/20">
                <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {brand.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {!isLoading && brands?.length === 0 && !isError && (
          <div className="text-center py-16 text-muted-foreground">
            <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No brands found</p>
          </div>
        )}
      </main>
    </div>
  );
}
