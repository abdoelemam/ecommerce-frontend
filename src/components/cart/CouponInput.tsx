import { useState } from "react";
import { useApplyCoupon, useRemoveCoupon } from "@/hooks/queries/useCoupons";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, TicketPercent, X } from "lucide-react";

export function CouponInput() {
  const { appliedCoupon } = useCartStore();
  const { mutate: applyCoupon, isPending: isApplying } = useApplyCoupon();
  const { mutate: removeCoupon, isPending: isRemoving } = useRemoveCoupon();
  const [code, setCode] = useState("");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    applyCoupon(code);
  };

  const handleRemove = () => {
    removeCoupon();
    setCode("");
  };

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-600">
            <TicketPercent className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Coupon Applied!</p>
            <p className="text-xs text-muted-foreground">Code: <span className="font-bold uppercase">{appliedCoupon.code}</span></p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleRemove} 
          disabled={isRemoving}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        >
          {isRemoving ? <Loader2 className="w-4 h-4 animate-spin" /> : <X className="w-5 h-5" />}
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border/40 p-5 rounded-2xl shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <TicketPercent className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Have a coupon code?</h3>
      </div>
      <form onSubmit={handleApply} className="flex gap-2">
        <Input 
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter code here" 
          className="uppercase tracking-wider placeholder:normal-case font-medium"
        />
        <Button type="submit" disabled={!code.trim() || isApplying} className="shrink-0">
          {isApplying ? <Loader2 className="w-4 h-4 animate-spin" /> : "Apply"}
        </Button>
      </form>
    </div>
  );
}
