"use client";

import { useWishlist, useClearWishlist } from "@/hooks/queries/useWishlist";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/products/ProductCardSkeleton";
import { Button } from "@/components/ui/button";
import { HeartCrack, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";

export default function WishlistPage() {
  const { t } = useTranslation();
  const { token } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !token) {
      router.push('/login');
    }
  }, [isMounted, token, router]);

  const { data: wishlist, isLoading } = useWishlist();
  const { mutate: clearWishlist, isPending: isClearing } = useClearWishlist();

  if (!isMounted || !token) {
    return null; // Don't render until hydration and auth check passes
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-screen-2xl min-h-[70vh]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-border/50 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            {t('wishlist.title')} <HeartCrack className="w-8 h-8 text-destructive hidden sm:block" />
          </h1>
          <p className="text-muted-foreground mt-2">
            {wishlist?.length === 1 
              ? t('wishlist.itemCountSingular', { count: wishlist?.length || 0 })
              : t('wishlist.itemCount', { count: wishlist?.length || 0 })}
          </p>
        </div>

        {wishlist && wishlist.length > 0 && (
          <Button 
            variant="destructive" 
            className="gap-2 sm:mb-0 mb-2 rounded-xl"
            onClick={() => clearWishlist()}
            disabled={isClearing}
          >
            <Trash2 className="w-4 h-4" />
            {t('wishlist.clearWishlist')}
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array(5).fill(0).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : wishlist && wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6 border border-border/50">
            <HeartCrack className="w-12 h-12 text-muted-foreground/50" />
          </div>
          <h3 className="text-2xl font-bold mb-2">{t('wishlist.empty')}</h3>
          <p className="text-muted-foreground mb-8">
            {t('wishlist.emptyDesc')}
          </p>
          <Button asChild size="lg" className="rounded-xl shadow-lg hover:-translate-y-1 transition-transform">
            <Link href="/products" className="gap-2">
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
              {t('cart.continueShopping')}
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
