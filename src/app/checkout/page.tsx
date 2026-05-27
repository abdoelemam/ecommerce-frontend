"use client";

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateOrder } from "@/hooks/queries/useOrders";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, Banknote, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import { CouponInput } from "@/components/cart/CouponInput";
import Image from "next/image";
import { useTranslation } from "@/i18n/LocaleProvider";
import { formatPrice } from "@/utils/formatPrice";

type ShippingForm = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
};

type PaymentMethod = "cash" | "card";

export default function CheckoutPage() {
  const { t, locale } = useTranslation();
  const { token, user } = useAuthStore();
  const router = useRouter();
  const { items, appliedCoupon } = useCartStore();
  const { mutate: createOrder, isPending: isLoading, isError: error } = useCreateOrder();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  // Redirect unauthenticated users or admins
  useEffect(() => {
    if (!token) {
      router.replace(`/login?redirect=/checkout`);
      return;
    }
    
    if (user?.role?.toLowerCase() === "admin") {
      router.replace("/admin");
    }
  }, [token, user, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingForm>();

  const onSubmit = (data: ShippingForm) => {
    if (items.length === 0) return;
    createOrder({ 
      shippingAddress: {
        phone: data.phone,
        street: data.address,
        city: data.city
      }, 
      paymentMethod 
    });
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const total = Math.max(0, subtotal + shipping - discountAmount); // Ensure total never goes negative

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 py-12">
      <div className="container mx-auto max-w-5xl px-4">
        <h1 className="text-4xl font-black tracking-tighter mb-2">{t('checkout.checkout')}</h1>
        <p className="text-muted-foreground mb-8">{t('checkout.completeOrder')}</p>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left Column: Form (3 cols) */}
          <div className="lg:col-span-3 space-y-6">

            {/* Shipping Details */}
            <section className="bg-card rounded-2xl p-8 shadow-lg border border-border/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">{t('checkout.shippingDetails')}</h2>
              </div>
              <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t('checkout.fullName')}</label>
                  <Input
                    placeholder="Mohamed Ahmed"
                    className="h-12 rounded-xl"
                    {...register("fullName", { required: true })}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive mt-1">{t('checkout.fullNameRequired')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t('checkout.phone')}</label>
                  <Input
                    placeholder="01012345678"
                    className="h-12 rounded-xl"
                    {...register("phone", { required: true, minLength: 10 })}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive mt-1">{t('checkout.phoneRequired')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t('checkout.addressStreet')}</label>
                  <Input
                    placeholder="123 Main St, Apt 4B"
                    className="h-12 rounded-xl"
                    {...register("address", { required: true, minLength: 3 })}
                  />
                  {errors.address && (
                    <p className="text-sm text-destructive mt-1">{t('checkout.addressRequired')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">{t('checkout.city')}</label>
                  <Input
                    placeholder="Mansoura"
                    className="h-12 rounded-xl"
                    {...register("city", { required: true, minLength: 2 })}
                  />
                  {errors.city && (
                    <p className="text-sm text-destructive mt-1">{t('checkout.cityRequired')}</p>
                  )}
                </div>
              </form>
            </section>

            {/* Payment Method */}
            <section className="bg-card rounded-2xl p-8 shadow-lg border border-border/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">{t('checkout.paymentMethod')}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cash")}
                  className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer
                    ${paymentMethod === "cash"
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                      : "border-border/50 bg-card hover:border-primary/30 hover:bg-primary/[0.02]"
                    }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors
                    ${paymentMethod === "cash" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                    <Banknote className="w-7 h-7" />
                  </div>
                  <span className="font-bold text-lg">{t('checkout.cod')}</span>
                  <span className="text-sm text-muted-foreground text-center">{t('checkout.codDesc')}</span>
                  {paymentMethod === "cash" && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">✓</div>
                  )}
                </button>

                {/* Card (Paymob) */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer
                    ${paymentMethod === "card"
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                      : "border-border/50 bg-card hover:border-primary/30 hover:bg-primary/[0.02]"
                    }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors
                    ${paymentMethod === "card" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                    <CreditCard className="w-7 h-7" />
                  </div>
                  <span className="font-bold text-lg">{t('checkout.card')}</span>
                  <span className="text-sm text-muted-foreground text-center">{t('checkout.cardDesc')}</span>
                  {paymentMethod === "card" && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">✓</div>
                  )}
                </button>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary (2 cols) */}
          <div className="lg:col-span-2">
            <section className="bg-card rounded-2xl p-8 shadow-lg border border-border/40 sticky top-8">
              <h2 className="text-2xl font-semibold mb-6">{t('checkout.orderSummary')}</h2>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                {items.map((item) => (
                   <div key={`${item.productId}-${item.variant?._id || "base"}`} className="flex gap-4 items-start pb-2 border-b border-border/30 last:border-0 last:pb-0">
                    <div className="w-12 h-12 rounded-lg bg-secondary/50 overflow-hidden shrink-0 border border-border/50 relative">
                       <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{t('checkout.qty', { count: item.quantity })}</p>
                    </div>
                    <span className="text-sm font-bold font-mono whitespace-nowrap mt-1">{formatPrice(item.price * item.quantity, locale)}</span>
                  </div>
                ))}
              </div>
              <hr className="border-border/30 my-4" />
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('checkout.subtotal')}</span>
                  <span className="font-mono">{formatPrice(subtotal, locale)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                    <span>{t('checkout.discount', { code: appliedCoupon.code })}</span>
                    <span className="font-mono">-{formatPrice(discountAmount, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('checkout.shipping')}</span>
                  <span className="font-mono">{formatPrice(shipping, locale)}</span>
                </div>
              </div>

              <div className="mb-6">
                <CouponInput />
              </div>

              <hr className="border-border/30 my-4" />
              <div className="flex justify-between text-xl font-black">
                <span>{t('checkout.total')}</span>
                <span className="font-mono text-primary">{formatPrice(total, locale)}</span>
              </div>

              <Button
                type="submit"
                form="checkout-form"
                className="w-full h-14 text-lg rounded-xl shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all mt-6"
                disabled={isLoading || items.length === 0}
              >
                {isLoading
                  ? t('checkout.processing')
                  : paymentMethod === "card"
                    ? t('checkout.payWithCard')
                    : t('checkout.placeOrderCOD')}
              </Button>

              {error && (
                <p className="text-sm text-destructive mt-3 text-center">
                  {(error as any)?.response?.data?.message || (error as any)?.message || t('checkout.somethingWrong')}
                </p>
              )}

              {paymentMethod === "card" && (
                <p className="text-xs text-muted-foreground text-center mt-3">
                  {t('checkout.paymobRedirect')}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
