"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CheckCircle, Package, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";

function OrderSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const orderId = searchParams.get("orderId") ?? "—";

  return (
    <div className="bg-card rounded-3xl p-12 shadow-2xl border border-border/40 text-center max-w-md w-full">
      {/* Success animation circle */}
      <div className="relative w-24 h-24 mx-auto mb-8">
        <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
        <div className="relative w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle className="w-14 h-14 text-primary" />
        </div>
      </div>

      <h1 className="text-3xl font-black tracking-tight mb-3">{t('orderSuccess.title')}</h1>
      <p className="text-muted-foreground mb-2">{t('orderSuccess.subtitle')}</p>

      <div className="bg-secondary/30 rounded-xl p-4 my-6 border border-border/30">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Package className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">{t('orderSuccess.orderNumber')}</span>
        </div>
        <p className="text-lg font-bold font-mono text-foreground break-all">{orderId}</p>
      </div>

      <div className="space-y-3 mt-8">
        <Button
          className="w-full h-12 rounded-xl shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all"
          onClick={() => router.push("/profile/orders")}
        >
          {t('orderSuccess.viewOrders')}
        </Button>
        <Button
          variant="outline"
          className="w-full h-12 rounded-xl border-border/60"
          asChild
        >
          <Link href="/products">{t('orderSuccess.continueShopping')}</Link>
        </Button>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4">
      <Suspense fallback={<div className="flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
        <OrderSuccessContent />
      </Suspense>
    </div>
  );
}
