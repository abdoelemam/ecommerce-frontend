"use client";

import { useProducts } from "@/hooks/queries/useProducts";
import { useCategories } from "@/hooks/queries/useCategories";
import { useBrands } from "@/hooks/queries/useBrands";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/products/ProductCardSkeleton";
import { Product } from "@/types/product";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  HeadphonesIcon, 
  CreditCard,
  Flame,
  LayoutGrid,
  Send,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

export default function Home() {
  const { t, locale } = useTranslation();
  const { data: products, isLoading: isLoadingProducts } = useProducts();

  const { data: categories, isLoading: isLoadingCategories } = useCategories();
  const { data: brands, isLoading: isLoadingBrands } = useBrands();

  // Derive specialized product lists
  const hotDeals = products?.filter(p => p.discount > 0).slice(0, 5) || [];
  const featuredProducts = products?.filter(p => p.discount === 0).slice(0, 10) || [];
  
  // Extract top domains
  const topCategories = categories?.slice(0, 6) || [];
  const topBrands = brands?.slice(0, 8) || [];

  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { 
      id: 1, 
      image: "/banner1.png",
      title: t('home.slide1Title'),
      subtitle: t('home.slide1Subtitle'),
      buttonText: t('home.slide1Button')
    },
    { 
      id: 2, 
      image: "/banner2.png",
      title: t('home.slide2Title'),
      subtitle: t('home.slide2Subtitle'),
      buttonText: t('home.slide2Button')
    },
    { 
      id: 3, 
      image: "/banner3.png",
      title: t('home.slide3Title'),
      subtitle: t('home.slide3Subtitle'),
      buttonText: t('home.slide3Button')
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* 1. HERO SLIDER SECTION */}
      <section className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] xl:h-[650px] overflow-hidden group">
        <div 
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="w-full h-full flex-shrink-0 relative bg-black/40">
              <Image 
                src={slide.image} 
                alt={`Banner ${slide.id}`} 
                fill 
                className="object-cover -z-10 mix-blend-overlay" 
                priority={slide.id === 1}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-gradient-to-t from-black/60 via-transparent to-black/20">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 drop-shadow-xl tracking-tight max-w-4xl">{slide.title}</h2>
                <p className="text-lg md:text-2xl text-white/90 mb-8 drop-shadow-lg max-w-2xl font-medium">{slide.subtitle}</p>
                <Button size="lg" className="h-12 md:h-14 px-8 md:px-10 text-lg rounded-xl font-bold hover:scale-105 transition-all shadow-2xl" asChild>
                  <Link href="/products">{slide.buttonText}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute start-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all z-10 text-gray-800 focus:outline-none"
        >
          <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute end-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all z-10 text-gray-800 focus:outline-none"
        >
          <ChevronRight className="w-6 h-6 rtl:rotate-180" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${currentSlide === idx ? 'bg-primary w-8' : 'bg-white/60 hover:bg-white w-2'}`}
            />
          ))}
        </div>
      </section>

      {/* 2. TRUST BADGES */}
      <section className="relative z-20 mt-8 mb-12 container mx-auto max-w-screen-xl px-4">
        <div className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
             <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
               <Truck className="w-6 h-6" />
             </div>
             <h4 className="font-bold">{t('home.freeShipping')}</h4>
             <p className="text-xs text-muted-foreground mt-1">{t('home.freeShippingDesc')}</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
             <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
               <ShieldCheck className="w-6 h-6" />
             </div>
             <h4 className="font-bold">{t('home.securePayment')}</h4>
             <p className="text-xs text-muted-foreground mt-1">{t('home.securePaymentDesc')}</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
             <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
               <CreditCard className="w-6 h-6" />
             </div>
             <h4 className="font-bold">{t('home.moneyReturns')}</h4>
             <p className="text-xs text-muted-foreground mt-1">{t('home.moneyReturnsDesc')}</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
             <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
               <HeadphonesIcon className="w-6 h-6" />
             </div>
             <h4 className="font-bold">{t('home.support247')}</h4>
             <p className="text-xs text-muted-foreground mt-1">{t('home.support247Desc')}</p>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY BRANDS */}
      {topBrands.length > 0 && (
        <section className="container mx-auto max-w-screen-xl px-4 mt-24">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-10 text-gray-900">
            {t('home.shopByBrands')}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-8 md:gap-12">
            {topBrands.map((brand: any) => (
              <Link href={`/products?brand=${brand._id}`} key={brand._id} className="relative w-24 h-10 md:w-32 md:h-12 grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100 flex-shrink-0">
                {brand.image?.secure_url ? (
                  <Image src={brand.image.secure_url} alt={brand.name} fill className="object-contain mix-blend-multiply" />
                ) : (
                  <span className="font-bold text-xl md:text-2xl text-center w-full block uppercase">{brand.name}</span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. TODAY'S DEALS OF THE DAY */}
      {hotDeals.length > 0 && (
        <section className="container mx-auto max-w-screen-xl px-4 mt-24">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900">
                {t('home.todaysDeals')}
              </h2>
            </div>
            <Link href="/products?discount=true" className="text-xs font-black uppercase tracking-wider text-gray-900 hover:text-primary transition-colors">
              {t('common.viewAll')}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {hotDeals.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 5. SHOP FROM TOP CATEGORIES */}
      <section className="container mx-auto max-w-screen-xl px-4 mt-24">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900">
            {t('home.shopFromTopCategories')} <span className="text-[#FBBF24]">{t('home.topCategories')}</span>
          </h2>
          <Link href="/categories" className="text-xs font-black uppercase tracking-wider text-gray-900 hover:text-[#FBBF24] transition-colors">
            {t('common.viewAll')}
          </Link>
        </div>

        <div className="flex items-start justify-between overflow-x-auto hide-scrollbar gap-6 pb-4">
          {isLoadingCategories ? (
             Array.from({ length: 7 }).map((_, i) => (
               <div key={i} className="flex flex-col items-center gap-3">
                 <div className="w-24 h-24 md:w-[120px] md:h-[120px] rounded-full bg-gray-200 animate-pulse" />
                 <div className="w-16 h-3 bg-gray-200 animate-pulse rounded" />
               </div>
             ))
          ) : (
             topCategories.map(cat => (
               <Link 
                 href={`/products?categoryId=${cat._id}`} 
                 key={cat._id}
                 className="group flex flex-col items-center gap-4 min-w-[100px] md:min-w-[120px]"
               >
                 <div className="w-24 h-24 md:w-[120px] md:h-[120px] relative rounded-full border-2 border-transparent group-hover:border-[#FBBF24] bg-white shadow-[0_0_15px_rgba(0,0,0,0.05)] transition-all flex items-center justify-center overflow-hidden p-2">
                    <div className="w-full h-full relative rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                      {cat.image?.secure_url ? (
                        <Image src={cat.image.secure_url} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <LayoutGrid className="w-8 h-8 text-gray-300" />
                      )}
                    </div>
                 </div>
                 <h3 className="font-bold text-xs md:text-sm text-center text-gray-800 capitalize">{cat.name}</h3>
               </Link>
             ))
          )}
        </div>
      </section>

      {/* 6. FEATURED PRODUCTS */}
      <section className="container mx-auto max-w-screen-xl px-4 mt-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-gray-900">
            {t('home.featuredProducts')}
          </h2>
          <Link href="/products" className="text-xs font-black uppercase tracking-wider text-gray-900 hover:text-primary transition-colors">
            {t('common.viewAll')}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {isLoadingProducts ? (
             Array.from({ length: 10 }).map((_, i) => <ProductCardSkeleton key={i} />)
          ) : (
             featuredProducts.slice(0, 10).map(product => (
               <ProductCard key={product._id} product={product} />
             ))
          )}
        </div>
      </section>



    </div>
  );
}
