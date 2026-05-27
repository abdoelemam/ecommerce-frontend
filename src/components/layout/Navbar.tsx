"use client";
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '@/services/categoryService';
import { useBrands } from '@/hooks/queries/useBrands';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { useWishlist } from '@/hooks/queries/useWishlist';
import { useCategories } from '@/hooks/queries/useCategories';
import { useMyOrders } from '@/hooks/queries/useOrders';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Search, Heart, User, ChevronDown, Package, Menu, Globe, Moon, Sun } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from '@/i18n/LocaleProvider';
import { useTheme } from 'next-themes';

export default function Navbar() {
  const { token, user, logout } = useAuthStore();
  const { items } = useCartStore();
  const { data: wishlist = [] } = useWishlist();
  const { data: orders = [] } = useMyOrders();
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();
  const { t, locale, setLocale, dir } = useTranslation();
  const { theme, setTheme } = useTheme();

  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const mainCategories = categories.filter((cat: any) => !cat.parentId);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-border flex flex-col font-sans">
      {/* Top Row */}
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 lg:px-8 mx-auto gap-4 md:gap-8">

        {/* Left: Logo */}
        <div className="flex items-center flex-shrink-0">
          {isMounted ? (
            <Link href={user?.role?.toLowerCase() === "admin" ? "/admin" : "/"} className="flex items-center space-x-2 group">
              <span className="font-black text-2xl tracking-[0.15em] text-foreground uppercase">
                {t('common.brand')}
              </span>
              {user?.role?.toLowerCase() === "admin" && (
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">{t('common.admin')}</span>
              )}
            </Link>
          ) : (
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-black text-2xl tracking-[0.15em] text-foreground uppercase">
                AURORA
              </span>
            </Link>
          )}
        </div>

        {/* Center: Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative">
          <input
            type="text"
            placeholder={t('common.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 ps-4 pe-12 rounded-full border border-border bg-background focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-sm"
          />
          <button type="submit" className="absolute end-3 top-0 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground/80 transition-colors">
            <Search className="w-[18px] h-[18px]" />
          </button>
        </form>

        {/* Right: Links & Icons */}
        <div className="flex items-center justify-end flex-shrink-0 gap-1 sm:gap-2">

          <div className="hidden lg:flex items-center gap-4 text-sm font-medium text-muted-foreground me-4 border-e border-border pe-4 h-6">
            <Link href="/about" className="hover:text-foreground flex items-center gap-1">
              {t('nav.about')} <ChevronDown className="w-3 h-3" />
            </Link>
            <Link href="/help" className="hover:text-foreground flex items-center gap-1">
              {t('nav.help')} <ChevronDown className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">

            {/* Dark Mode Toggle */}
            {isMounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="text-foreground/80 hover:bg-muted relative"
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-[20px] h-[20px]" />
                ) : (
                  <Moon className="w-[20px] h-[20px]" />
                )}
              </Button>
            )}

            {/* Language Toggle */}
            {isMounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
                className="text-foreground/80 hover:bg-muted relative"
                title={locale === 'en' ? 'العربية' : 'English'}
              >
                <Globe className="w-[20px] h-[20px]" />
                <span className="absolute -bottom-0.5 -end-0.5 text-[9px] font-black bg-primary text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center">
                  {locale === 'en' ? 'ع' : 'EN'}
                </span>
              </Button>
            )}

            {/* Wishlist Button */}
            {isMounted && token && user?.role?.toLowerCase() !== "admin" && (
              <Button variant="ghost" size="icon" className="relative text-foreground/80 hover:bg-muted hidden sm:flex" asChild>
                <Link href="/wishlist">
                  <Heart className={`w-[22px] h-[22px] ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                  {wishlist.length > 0 && (
                    <span className="absolute top-1.5 end-1.5 flex h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-background"></span>
                  )}
                </Link>
              </Button>
            )}

            {/* Orders Button */}
            {isMounted && token && user?.role?.toLowerCase() !== "admin" && (
              <Button variant="ghost" size="icon" className="relative text-foreground/80 hover:bg-muted hidden sm:flex" asChild>
                <Link href="/profile/orders">
                  <Package className="w-[22px] h-[22px]" />
                  {orders?.length > 0 && (
                    <span className="absolute top-1.5 end-1.5 flex h-2.5 w-2.5 rounded-full bg-blue-500 border-2 border-background"></span>
                  )}
                </Link>
              </Button>
            )}

            {/* Cart Button */}
            {isMounted && user?.role?.toLowerCase() !== "admin" && (
              <Button variant="ghost" size="icon" className="relative text-foreground/80 hover:bg-muted" asChild>
                <Link href="/cart">
                  <ShoppingCart className="w-[22px] h-[22px]" />
                  {cartItemCount > 0 && (
                    <span className="absolute top-0 end-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white border-2 border-background">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
              </Button>
            )}

            {/* User/Auth */}
            {isMounted && (
              token ? (
                <Button variant="ghost" size="icon" className="text-foreground/80 hover:bg-muted" asChild>
                  <Link href={user?.role?.toLowerCase() === "admin" ? "/admin" : "/profile"}>
                    <User className="w-[22px] h-[22px]" />
                  </Link>
                </Button>
              ) : (
                <Link href="/login" className="text-sm font-bold text-foreground/80 hover:text-foreground ms-2">
                  {t('common.login')}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="md:hidden px-4 pb-3 border-b border-border">
        <form onSubmit={handleSearch} className="flex w-full relative">
          <input
            type="text"
            placeholder={t('common.searchMobile')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 ps-4 pe-12 rounded-full border border-border bg-background focus:outline-none focus:border-primary/50 text-sm"
          />
          <button type="submit" className="absolute end-3 top-0 h-10 flex items-center justify-center text-muted-foreground">
            <Search className="w-[18px] h-[18px]" />
          </button>
        </form>
      </div>

      {/* Bottom Row - Category Navigation */}
      <div className="hidden md:block w-full border-b border-border bg-background relative">
        <div className="container max-w-screen-2xl items-center px-4 lg:px-8 mx-auto flex h-10">

          <div className="flex items-center w-full overflow-x-auto hide-scrollbar gap-6 text-[14px] font-bold text-muted-foreground h-full">

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-primary cursor-pointer border-e border-border pe-4 focus:outline-none hover:opacity-80 transition-opacity flex-shrink-0 h-full">
                <Menu className="w-4 h-4" />
                <span>{t('nav.allCategories')}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="start">
                {mainCategories.length > 0 ? (
                  mainCategories.map((cat: any) => (
                    <DropdownMenuItem key={cat._id} asChild>
                      <Link href={`/products?categoryId=${cat._id}`} className="cursor-pointer w-full font-medium">
                        {cat.name}
                      </Link>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <DropdownMenuItem disabled>{t('nav.noCategories')}</DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Dynamic Categories with Mega Menu */}
            {mainCategories.map((category: any) => (
              <CategoryNavItem key={category._id} category={category} brands={brands} allCategories={categories} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function CategoryNavItem({ category, brands, allCategories }: { category: any, brands: any[], allCategories: any[] }) {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useTranslation();

  // Find Level 2 categories (direct children of the main category)
  const subcategories = allCategories.filter(cat => {
    const pId = typeof cat.parentId === 'object' ? cat.parentId?._id : cat.parentId;
    return pId === category._id;
  });

  return (
    <div
      className="group flex-shrink-0 h-full flex items-center"
      onMouseEnter={() => setIsHovered(true)}
    >
      <Link
        href={`/products?categoryId=${category._id}`}
        className="h-full flex items-center text-foreground hover:text-primary transition-colors whitespace-nowrap border-b-[3px] border-transparent group-hover:border-primary pt-[3px]"
      >
        {category.name}
      </Link>

      {/* Mega Menu Container */}
      <div className="fixed left-0 right-0 w-full bg-background shadow-2xl border-t border-border z-[100] hidden group-hover:block transition-all duration-300" style={{ top: '104px' }}>
        <div className="container max-w-screen-2xl mx-auto p-8 flex flex-col gap-8">

          <div className="flex gap-8 justify-between">
            {/* Banner Image */}
            <div className="w-[280px] h-[320px] rounded-md overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center border border-border">
              {category.image?.secure_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={category.image.secure_url}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-muted-foreground font-bold text-xl">{category.name}</span>
              )}
            </div>

            {/* Subcategories & Sub-subcategories Columns */}
            <div className="flex-1 flex justify-start w-full">
              {subcategories.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-12 gap-y-10 w-full">
                  {subcategories.map((subcat: any) => {
                    // Find Level 3 categories (children of this subcategory)
                    const subSubcategories = allCategories.filter(cat => {
                      const pId = typeof cat.parentId === 'object' ? cat.parentId?._id : cat.parentId;
                      return pId === subcat._id;
                    });

                    return (
                      <div key={subcat._id} className="flex flex-col gap-3 min-w-[140px]">
                        <Link
                          href={`/products?categoryId=${subcat._id}`}
                          className="font-bold text-[15px] text-foreground mb-2 border-b border-border pb-2 hover:text-primary transition-colors"
                        >
                          {subcat.name}
                        </Link>
                        {subSubcategories.length > 0 ? (
                          subSubcategories.map((child: any) => (
                            <Link
                              key={child._id}
                              href={`/products?categoryId=${child._id}`}
                              className="text-[14px] text-muted-foreground hover:text-primary transition-colors font-medium"
                            >
                              {child.name}
                            </Link>
                          ))
                        ) : (
                          <Link
                            href={`/products?categoryId=${subcat._id}`}
                            className="text-xs text-muted-foreground hover:text-primary transition-colors"
                          >
                            {t('nav.showAll')}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex justify-start w-full h-full items-start">
                  <span className="text-muted-foreground text-sm">{t('nav.noSubcategories')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Brands */}
          {brands.length > 0 && (
            <div className="border-t border-border pt-6 mt-4">
              <div className="flex justify-start items-center mb-4">
                <h4 className="font-bold text-sm text-foreground">{t('nav.topBrands')}</h4>
              </div>
              <div className="flex gap-4 items-center justify-start overflow-x-auto hide-scrollbar">
                {brands.slice(0, 10).map((brand: any) => (
                  <Link key={brand._id} href={`/products?brand=${brand._id}`} className="h-14 px-6 flex items-center justify-center border border-border rounded bg-muted hover:bg-background hover:shadow-md transition-all min-w-[120px] text-xs font-black text-muted-foreground flex-shrink-0">
                    {brand.image?.secure_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={brand.image.secure_url} alt={brand.name} className="max-h-8 max-w-[100px] object-contain mix-blend-multiply" />
                    ) : (
                      brand.name
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
