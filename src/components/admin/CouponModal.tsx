"use client";

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Ticket, Calendar, Percent, Banknote, Users, Loader2 } from "lucide-react";
import { Coupon } from "@/services/couponService";

interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: Partial<Coupon>) => void;
  data?: Coupon | null;
  isLoading: boolean;
}

export function CouponModal({
  isOpen,
  onClose,
  onSubmit,
  data,
  isLoading
}: CouponModalProps) {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixedAmount">("percentage");
  const [minOrderAmount, setMinOrderAmount] = useState("");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [usageLimit, setUsageLimit] = useState("");

  useEffect(() => {
    if (data) {
      setCode(data.code || "");
      setDiscount(data.discount?.toString() || "");
      setDiscountType(data.discountType || "percentage");
      setMinOrderAmount(data.minOrderAmount?.toString() || "0");
      setMaxDiscount(data.maxDiscount?.toString() || "");
      setUsageLimit(data.usageLimit?.toString() || "100");
      
      // Format date for input: YYYY-MM-DD
      if (data.expiresAt) {
        const date = new Date(data.expiresAt);
        setExpiresAt(date.toISOString().split("T")[0]);
      }
    } else {
      setCode("");
      setDiscount("");
      setDiscountType("percentage");
      setMinOrderAmount("0");
      setMaxDiscount("");
      setUsageLimit("100");
      setExpiresAt("");
    }
  }, [data, isOpen]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Partial<Coupon> = {
      code,
      discount: parseFloat(discount),
      discountType,
      minOrderAmount: parseFloat(minOrderAmount),
      usageLimit: parseInt(usageLimit),
      expiresAt,
    };

    if (maxDiscount) {
      payload.maxDiscount = parseFloat(maxDiscount);
    }

    onSubmit(payload);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black tracking-tighter flex items-center gap-3">
            <Ticket className="w-8 h-8 text-primary" />
            {data ? "Edit Coupon" : "Create Coupon"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleFormSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
             {/* Code Field */}
             <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Coupon Code</Label>
                <Input
                   placeholder="E.G. SUMMER2024"
                   value={code}
                   onChange={(e) => setCode(e.target.value.toUpperCase())}
                   className="h-12 rounded-xl font-mono text-lg font-bold uppercase"
                   required
                />
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Type</Label>
                   <Select value={discountType} onValueChange={(v: any) => setDiscountType(v)}>
                      <SelectTrigger className="h-12 rounded-xl">
                         <span className={discountType ? "" : "text-muted-foreground"}>
                            {discountType === 'percentage' ? "Percentage (%)" : discountType === 'fixedAmount' ? "Fixed Amount ($)" : "Select Type"}
                         </span>
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="percentage">Percentage (%)</SelectItem>
                         <SelectItem value="fixedAmount">Fixed Amount ($)</SelectItem>
                      </SelectContent>
                   </Select>
                </div>
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Value</Label>
                   <div className="relative">
                      {discountType === 'percentage' ? (
                         <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      ) : (
                         <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      )}
                      <Input
                         type="number"
                         value={discount}
                         onChange={(e) => setDiscount(e.target.value)}
                         className="h-12 pl-10 rounded-xl"
                         required
                      />
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Min Order ($)</Label>
                   <Input
                      type="number"
                      value={minOrderAmount}
                      onChange={(e) => setMinOrderAmount(e.target.value)}
                      className="h-12 rounded-xl"
                   />
                </div>
                <div className="space-y-2">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Usage Limit</Label>
                   <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                         type="number"
                         value={usageLimit}
                         onChange={(e) => setUsageLimit(e.target.value)}
                         className="h-12 pl-10 rounded-xl"
                      />
                   </div>
                </div>
             </div>

             <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Expiration Date</Label>
                <div className="relative">
                   <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                   <Input
                      type="date"
                      value={expiresAt}
                      onChange={(e) => setExpiresAt(e.target.value)}
                      className="h-12 pl-10 rounded-xl"
                      required
                   />
                </div>
             </div>

             {discountType === 'percentage' && (
                <div className="space-y-2 animate-in fade-in duration-300">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Max Discount Cap ($)</Label>
                   <Input
                      type="number"
                      placeholder="e.g. 50 (Optional)"
                      value={maxDiscount}
                      onChange={(e) => setMaxDiscount(e.target.value)}
                      className="h-12 rounded-xl"
                   />
                </div>
             )}
          </div>

          <DialogFooter className="pt-4">
             <Button type="button" variant="ghost" onClick={onClose} className="rounded-xl h-12">Cancel</Button>
             <Button type="submit" disabled={isLoading} className="rounded-xl h-12 px-8 font-bold shadow-lg shadow-primary/20">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {data ? "Update Coupon" : "Create Coupon"}
             </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
