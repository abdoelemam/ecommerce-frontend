"use client";

import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

export default function CartPage() {
  const { t, locale } = useTranslation();
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 15 : 0; // standard mock shipping
  const totalPrice = subtotal + shipping;

  return (
    <div className="min-h-screen bg-secondary/5 pb-20">
      {/* Header section */}
      <div className="bg-background border-b border-border/40 py-10">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter flex items-center gap-3">
            <ShoppingCart className="w-8 h-8 text-primary" />
            {t('cart.cartTitle')}
          </h1>
          <p className="text-muted-foreground mt-2 font-medium">
            {t('cart.itemsInCart', { count: totalItems })}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-screen-xl">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-background rounded-3xl border border-border/50 text-center px-6 shadow-sm">
            <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-12 h-12 text-muted-foreground opacity-50" />
            </div>
            <h2 className="text-2xl font-bold mb-3">{t('cart.emptyCart')}</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              {t('cart.emptyCartDesc')}
            </p>
            <Button asChild size="lg" className="rounded-xl px-8 shadow-lg shadow-primary/20">
              <Link href="/products">{t('cart.viewProducts')}</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Left side: Cart Items */}
            <div className="w-full lg:flex-1 space-y-4">
              <div className="bg-background rounded-3xl border border-border/50 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6 border-b border-border/40 pb-4">
                  <h2 className="text-xl font-bold">{t('cart.cartItems')}</h2>
                  <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                    {t('cart.clearCart')}
                  </Button>
                </div>

                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variant?._id || 'base'}`} className="flex flex-col sm:flex-row gap-6 p-4 bg-secondary/10 rounded-2xl border border-border/40 transition-all hover:bg-secondary/20">
                      
                      {/* Image */}
                      <Link href={`/products/${item.productId}`} className="relative w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                        <Image 
                          src={item.image} 
                          alt={item.name} 
                          fill 
                          className="object-cover" 
                        />
                      </Link>

                      {/* Details */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <Link href={`/products/${item.productId}`} className="font-bold text-lg hover:text-primary transition-colors line-clamp-1">
                              {item.name}
                            </Link>
                            {item.variant && (
                              <div className="flex gap-3 text-sm text-muted-foreground mt-1.5 font-medium capitalize">
                                {item.variant.color && <span className="bg-secondary px-2.5 py-0.5 rounded-md">{t('product.color')}: {item.variant.color}</span>}
                                {item.variant.size && <span className="bg-secondary px-2.5 py-0.5 rounded-md">{t('product.size')}: {item.variant.size}</span>}
                              </div>
                            )}
                          </div>
                          <span className="font-bold text-xl">{formatPrice(item.price * item.quantity, locale)}</span>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                           {/* Quantity Controls */}
                           <div className="flex items-center gap-1 bg-background px-1.5 py-1.5 rounded-xl border border-border/60 shadow-sm">
                            <button 
                              onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variant?._id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 text-foreground"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-bold w-10 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variant?._id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors text-foreground"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {/* Remove */}
                          <button 
                            onClick={() => removeItem(item.productId, item.variant?._id)}
                            className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" /> {t('cart.remove')}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Order Summary */}
            <div className="w-full lg:w-[400px] flex-shrink-0 sticky top-24">
              <div className="bg-background rounded-3xl border border-border/50 p-8 shadow-sm">
                <h2 className="text-xl font-bold mb-6">{t('cart.orderSummary')}</h2>
                
                <div className="space-y-4 text-sm font-medium border-b border-border/40 pb-6 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('cart.subtotalItems', { count: totalItems })}</span>
                    <span>{formatPrice(subtotal, locale)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('cart.shippingEstimate')}</span>
                    <span>{formatPrice(shipping, locale)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('cart.tax')}</span>
                    <span>{t('cart.taxNote')}</span>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                  <span className="text-lg font-bold">{t('cart.total')}</span>
                  <span className="text-3xl font-black text-primary">{formatPrice(totalPrice, locale)}</span>
                </div>

                <div className="space-y-3">
                  <Button
                    asChild
                    size="lg"
                    className="w-full h-14 text-lg rounded-xl shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all"
                  >
                    <Link href="/checkout">{t('cart.checkout')}</Link>
                  </Button>
                  <Button variant="outline" asChild size="lg" className="w-full h-14 rounded-xl border-border/60 hover:bg-secondary/40">
                    <Link href="/products">
                      <ArrowLeft className="w-4 h-4 me-2 rtl:rotate-180" /> {t('cart.continueShopping')}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
