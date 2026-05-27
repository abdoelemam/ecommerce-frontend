"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useProductDetails, useRelatedProducts } from "@/hooks/queries/useProducts";
import { ProductDetailsSkeleton } from "@/components/products/ProductDetailsSkeleton";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import ProductVariants from "@/components/products/ProductVariants";
import { ProductReviews } from "@/components/products/ProductReviews";
import { ProductSlider } from "@/components/products/ProductSlider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, ArrowLeft, Heart, Droplets, Wind, Feather, AlertCircle, ShieldCheck, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ProductVariant, ProductImage } from "@/types/product";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

export default function ProductDetailsPage() {
  const { t, locale } = useTranslation();
  const { addItem, setIsOpen } = useCartStore();
  const { user } = useAuthStore();
  const isAdmin = user?.role?.toLowerCase() === "admin";
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const categoryIdInQuery = searchParams.get("categoryId") || undefined;
  const router = useRouter();

  // Parallel fetching
  const { data: product, isLoading: isLoadingProduct, isError: isProductError, error: productError } = useProductDetails(id);
  
  const effectiveCategoryId = categoryIdInQuery || (typeof product?.categoryId === 'object' ? (product.categoryId as any)._id : product?.categoryId);
  const { data: relatedProducts, isLoading: isLoadingRelated } = useRelatedProducts(effectiveCategoryId, id);

  const [activePrice, setActivePrice] = useState<number>(0);
  const [originalActivePrice, setOriginalActivePrice] = useState<number>(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [colorImages, setColorImages] = useState<ProductImage[]>([]);

  useEffect(() => {
    if (product) {
      setActivePrice(product.finalPrice);
      setOriginalActivePrice(product.price);
      setColorImages(product.images || []);
    }
  }, [product]);

  const handleColorImagesChange = useCallback((images: ProductImage[]) => {
    setColorImages(images);
  }, []);

  const handleVariantChange = (variant: ProductVariant | null, newFinalPrice: number) => {
    setSelectedVariant(variant);
    setActivePrice(newFinalPrice);
    const diff = variant?.priceDiff || 0;
    if (product) {
      setOriginalActivePrice(product.price + diff);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product._id,
      name: product.name,
      price: activePrice,
      image: product.images?.[0]?.secure_url || "https://placehold.co/600x400/png",
      quantity: 1,
      variant: selectedVariant || null,
    });
    setIsOpen(true);
  };

  if (isLoadingProduct) return <ProductDetailsSkeleton />;

  if (isProductError || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center py-20 bg-red-50 rounded-2xl border border-red-100 text-red-600 max-w-lg w-full">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h3 className="text-xl font-bold mb-2">{t('product.notFound')}</h3>
          <p className="mb-6 opacity-90">{(productError as any)?.message || t('product.notFoundDesc')}</p>
          <Button onClick={() => router.push('/products')} variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
            {t('product.browseAll')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      <div className="container mx-auto px-4 lg:px-8 py-6 max-w-screen-xl">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 mb-8 text-xs font-medium text-gray-500">
          <Link href="/" className="hover:text-gray-900 transition-colors">{t('breadcrumb.home')}</Link>
          <ChevronRight className="w-3 h-3 rtl:rotate-180" />
          <Link href="/products" className="hover:text-gray-900 transition-colors">{t('breadcrumb.products')}</Link>
          <ChevronRight className="w-3 h-3 rtl:rotate-180" />
          <span className="text-gray-900 truncate max-w-[200px]">{product.name}</span>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          
          {/* Left Column: Images */}
          <div className="w-full">
            <ProductImageGallery images={colorImages.length > 0 ? colorImages : (product.images || [])} productName={product.name} />
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col">
            
            {/* Badge */}
            {product.discount > 0 ? (
              <span className="bg-gray-100 text-gray-800 px-3 py-1 text-xs font-semibold rounded-full w-fit mb-4">
                {t('product.discount', { percent: product.discount })}
              </span>
            ) : (
              <span className="bg-gray-100 text-gray-800 px-3 py-1 text-xs font-semibold rounded-full w-fit mb-4">
                {t('product.newArrival')}
              </span>
            )}

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center text-[#D4AF37]">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current opacity-40" />
              </div>
              <span className="text-sm font-bold text-gray-900">{product.rateAvg ? product.rateAvg.toFixed(1) : "0.0"}</span>
              <span className="text-sm text-gray-500">({t('product.reviewsCount', { count: product.rateCount ?? 0 })})</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-bold text-gray-900">{formatPrice(activePrice, locale)}</span>
              {product.discount > 0 && (
                <span className="text-lg line-through text-gray-400">{formatPrice(originalActivePrice, locale)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed mb-8">
              {product.description || "Lightweight, water-resistant, and built for everyday adventure. This item keeps you comfortable in changing conditions while maintaining a premium aesthetic."}
            </p>

            {/* Variants Selectors */}
            <ProductVariants 
                variants={product.variants} 
                basePrice={product.price}
                discount={product.discount}
                fallbackImages={product.images || []}
                onVariantChange={handleVariantChange}
                onColorImagesChange={handleColorImagesChange}
            />

            {/* Actions */}
            <div className="mt-8 flex gap-3">
              {isAdmin ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center gap-4 w-full">
                  <ShieldCheck className="w-5 h-5 text-gray-500" />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{t('product.adminView')}</h4>
                    <p className="text-xs text-gray-500">{t('product.adminViewDesc')}</p>
                  </div>
                </div>
              ) : (
                <>
                  <Button 
                    className="flex-1 bg-[#556B2F] hover:bg-[#4a5e29] text-white h-12 rounded-lg text-sm font-semibold transition-all"
                    onClick={handleAddToCart}
                    disabled={!!((product.variants?.length || 0) > 0 && !selectedVariant) || !!(selectedVariant && selectedVariant.stock === 0)}
                  >
                    {(product.variants?.length || 0) > 0 && !selectedVariant 
                      ? t('product.selectSize') 
                      : (selectedVariant && selectedVariant.stock === 0 ? t('product.soldOut') : t('product.addToCart'))}
                  </Button>
                  <Button variant="outline" size="icon" className="h-12 w-12 rounded-lg border-gray-200 text-gray-600 hover:bg-gray-50">
                    <Heart className="w-5 h-5" />
                  </Button>
                </>
              )}
            </div>

            {/* Features list */}
            <div className="flex items-center gap-4 mt-6 flex-wrap">
              <div className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-100 bg-gray-50 text-xs font-medium text-gray-600">
                <Droplets className="w-3.5 h-3.5 text-gray-400" />
                {t('product.waterResistant')}
              </div>
              <div className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-100 bg-gray-50 text-xs font-medium text-gray-600">
                <Wind className="w-3.5 h-3.5 text-gray-400" />
                {t('product.breathableFabric')}
              </div>
              <div className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-100 bg-gray-50 text-xs font-medium text-gray-600">
                <Feather className="w-3.5 h-3.5 text-gray-400" />
                {t('product.lightweight')}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="grid grid-cols-2 gap-6 mt-10 p-5 rounded-xl border border-gray-100 bg-gray-50/50">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{t('product.delivery')}</h4>
                <p className="text-xs text-gray-600">{t('product.deliveryTime')}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{t('footer.freeShipping')}</h4>
                <p className="text-xs text-gray-600">{t('product.freeShippingOn')}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{t('product.easyReturns')}</h4>
                <p className="text-xs text-gray-600">{t('product.returnPolicy')}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20">
          <ProductReviews productId={id} />
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <ProductSlider 
            products={relatedProducts || []} 
            title={t('product.youMayAlsoLike')}
            isLoading={isLoadingRelated}
          />
        </div>
      </div>
    </div>
  );
}

