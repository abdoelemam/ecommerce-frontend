"use client";

import { useCartStore } from "@/store/useCartStore";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area"; // Needs installing maybe, or fallback to overflow-y-auto
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

export function CartDrawer() {
  const { t, locale } = useTranslation();
  const { isOpen, setIsOpen, items, updateQuantity, removeItem } = useCartStore();
  
  // Hydration fix for Zustand + LocalStorage
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Don't render until hydration to avoid layout shift matching localstorage
  if (!mounted) return null;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-border/50 shadow-2xl bg-background/95 backdrop-blur-xl">
        <SheetHeader className="p-6 border-b border-border/50 bg-secondary/20">
          <SheetTitle className="flex items-center gap-2 text-2xl font-black italic tracking-tighter text-foreground">
            <ShoppingCart className="w-6 h-6 text-primary" />
            YOUR CART
            <span className="ms-2 text-sm font-medium not-italic bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full">
              {totalItems}
            </span>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto w-full p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-70">
              <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mb-4 border border-border/50">
                <ShoppingCart className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-xl font-bold">{t('cart.emptyCart')}</p>
              <p className="text-sm text-muted-foreground max-w-[200px]">
                {t('cart.emptyCartDrawerDesc')}
              </p>
              <Button onClick={() => setIsOpen(false)} asChild className="mt-4 rounded-xl shadow-lg shadow-primary/20">
                <Link href="/products">{t('cart.startShopping')}</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variant?._id || 'base'}`} className="flex gap-4 group">
                  
                  {/* Item Image */}
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-muted flex-shrink-0 border border-border/50">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover transition-transform group-hover:scale-110" 
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <h4 className="font-bold text-base leading-tight line-clamp-1">{item.name}</h4>
                      {item.variant && (
                        <p className="text-xs text-muted-foreground mt-1 font-medium capitalize">
                          {item.variant.color && <span className="me-2">{t('product.color')}: {item.variant.color}</span>}
                          {item.variant.size && <span>{t('product.size')}: {item.variant.size}</span>}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-bold text-primary">{formatPrice(item.price, locale)}</span>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-secondary/50 px-2 py-1 rounded-lg border border-border/60">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variant?._id)}
                          className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variant?._id)}
                          className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeItem(item.productId, item.variant?._id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors self-start opacity-50 hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="p-6 bg-secondary/20 border-t border-border/50 flex flex-col gap-3">
            <div className="flex items-center justify-between font-bold text-lg mb-2">
              <span className="text-muted-foreground">{t('cart.subtotal')}</span>
              <span className="text-2xl">{formatPrice(totalPrice, locale)}</span>
            </div>
            
            <Button 
              asChild 
              className="w-full h-12 text-md rounded-xl shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all"
              onClick={() => setIsOpen(false)}
            >
              <Link href="/cart">
                {t('cart.viewFullCart')}
                <ArrowRight className="w-4 h-4 ms-2" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full h-12 text-md rounded-xl border-border/60 hover:bg-secondary/40"
              onClick={() => setIsOpen(false)}
            >
              {t('cart.continueShopping')}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
