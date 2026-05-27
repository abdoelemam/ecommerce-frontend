import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Star, Heart, Loader2, Plus } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useWishlist, useToggleWishlist } from "@/hooks/queries/useWishlist";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const sizeClass = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  // If rating rounds up (>= 0.75), count as full star
  const adjustedFullStars = rating - fullStars >= 0.75 ? fullStars + 1 : fullStars;
  const adjustedEmptyStars = 5 - adjustedFullStars - (hasHalfStar && rating - Math.floor(rating) < 0.75 ? 1 : 0);

  return (
    <div className="flex items-center text-[#D4AF37]">
      {Array.from({ length: adjustedFullStars }, (_, i) => (
        <Star key={`full-${i}`} className={`${sizeClass} fill-current`} />
      ))}
      {hasHalfStar && rating - Math.floor(rating) < 0.75 && (
        <span className="relative">
          <Star className={`${sizeClass} text-[#D4AF37] opacity-40`} />
          <span className="absolute inset-0 overflow-hidden w-1/2">
            <Star className={`${sizeClass} fill-current text-[#D4AF37]`} />
          </span>
        </span>
      )}
      {Array.from({ length: Math.max(0, adjustedEmptyStars) }, (_, i) => (
        <Star key={`empty-${i}`} className={`${sizeClass} opacity-40`} />
      ))}
    </div>
  );
}

export { StarRating };

export function ProductCard({ product }: { product: Product }) {
  const { addItem, setIsOpen } = useCartStore();
  const { token, user } = useAuthStore();
  const isAdmin = user?.role?.toLowerCase() === "admin";
  const router = useRouter();
  const { t, locale } = useTranslation();
  
  const { data: wishlist = [] } = useWishlist();
  const { mutate: toggleWishlist, isPending: isToggling } = useToggleWishlist();

  const isFavorited = wishlist.some((p) => p._id === product._id);

  // Use the first image if available, else a placeholder
  const imageUrl = product.images && product.images.length > 0
    ? product.images[0].secure_url
    : "https://placehold.co/600x400/png";

  const categoryId = typeof product.categoryId === 'object' 
    ? (product.categoryId as any)._id 
    : product.categoryId;

  const hasMultipleVariants = product.variants && product.variants.length > 1;
  const rating = product.rateAvg || 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If product has multiple variants, redirect to product page for selection
    if (hasMultipleVariants) {
      router.push(`/products/${product._id}?categoryId=${categoryId}`);
      return;
    }

    addItem({
      productId: product._id,
      name: product.name,
      price: product.finalPrice || product.price,
      image: imageUrl,
      quantity: 1,
      variant: product.variants?.[0] || null, 
    });
    setIsOpen(true);
  };

  return (
    <div className="group flex flex-col relative w-full transition-all duration-300 p-3 rounded-2xl border-2 border-transparent hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 bg-transparent hover:bg-white">
      
      {/* Image Section */}
      <Link href={`/products/${product._id}?categoryId=${categoryId}`} className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F5F5F5] mb-4">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 start-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            {product.discount}% {t('common.off')}
          </div>
        )}
      </Link>

      {/* Wishlist Heart Button */}
      {!isAdmin && (
        <Button
          variant="ghost"
          size="icon"
          disabled={isToggling}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!token) {
              router.push('/login');
              return;
            }
            toggleWishlist(product._id);
          }}
          className="absolute top-3 end-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:scale-105 transition-all text-gray-500 hover:text-gray-900 z-10"
        >
          {isToggling ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500 hover:text-red-600' : ''}`} />
          )}
        </Button>
      )}

      {/* Content Section */}
      <div className="flex justify-between items-end px-1">
        <div className="flex flex-col gap-1.5 flex-1 pe-4">
          <Link href={`/products/${product._id}?categoryId=${categoryId}`}>
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 hover:underline">
              {product.name}
            </h3>
          </Link>
          
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            {rating > 0 ? (
              <>
                <StarRating rating={rating} />
                <span>{rating.toFixed(1)}</span>
              </>
            ) : (
              <span className="text-gray-400 italic">{t('product.noRating')}</span>
            )}
          </div>
          
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-sm font-bold text-gray-900">{formatPrice(product.finalPrice, locale)}</span>
            {product.discount > 0 && (
              <span className="text-xs line-through text-gray-400">{formatPrice(product.price, locale)}</span>
            )}
          </div>
        </div>

        {/* Add to Cart / View Details */}
        <div className="flex-shrink-0">
          {isAdmin ? (
            <Button variant="outline" size="sm" className="rounded-lg text-xs" asChild>
              <Link href={`/products/${product._id}?categoryId=${categoryId}`}>{t('product.viewDetails')}</Link>
            </Button>
          ) : (
            <Button 
              size="icon"
              variant="outline"
              className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              onClick={handleAddToCart}
            >
              <Plus className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
