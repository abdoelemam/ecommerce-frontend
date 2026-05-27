"use client";

import { useState } from "react";
import { useAdminCoupons, useAdminCouponMutations } from "@/hooks/queries/useAdminCoupons";
import { CouponModal } from "@/components/admin/CouponModal";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Search, 
  Ticket, 
  Clock, 
  CheckCircle2, 
  XCircle,
  TrendingDown,
  CalendarDays
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Coupon } from "@/services/couponService";
import { format } from "date-fns";

export default function AdminCouponsPage() {
  const { data: coupons, isLoading } = useAdminCoupons();
  const { createCoupon, updateCoupon, deleteCoupon } = useAdminCouponMutations();

  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter coupons
  const filteredCoupons = coupons?.filter(c => 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleOpenAdd = () => {
    setEditingCoupon(null);
    setModalOpen(true);
  };

  const handleEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setModalOpen(true);
  };

  const handleSubmit = (payload: Partial<Coupon>) => {
    if (editingCoupon) {
      updateCoupon.mutate(
        { id: editingCoupon._id, payload },
        { onSuccess: () => setModalOpen(false) }
      );
    } else {
      createCoupon.mutate(payload, { onSuccess: () => setModalOpen(false) });
    }
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteCoupon.mutate(deletingId, { onSuccess: () => setDeletingId(null) });
    }
  };

  const isExpired = (expiryDate: string) => {
    return new Date(expiryDate) < new Date();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic">Coupons</h1>
          <p className="text-muted-foreground mt-1">Create and manage discount coupons for your store.</p>
        </div>
        
        <Button onClick={handleOpenAdd} className="rounded-2xl h-14 px-8 font-black text-lg shadow-xl shadow-primary/20 bg-primary hover:scale-105 transition-transform">
          <Plus className="w-5 h-5 mr-3" />
          Create Coupon
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-[2rem] border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Codes</p>
            <p className="text-3xl font-black">{coupons?.length || 0}</p>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Active</p>
            <p className="text-3xl font-black text-emerald-500">
               {coupons?.filter(c => !isExpired(c.expiresAt)).length || 0}
            </p>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Redemptions</p>
            <p className="text-3xl font-black text-primary">
               {coupons?.reduce((sum, c) => sum + c.usedCount, 0) || 0}
            </p>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Expired</p>
            <p className="text-3xl font-black text-rose-500">
               {coupons?.filter(c => isExpired(c.expiresAt)).length || 0}
            </p>
         </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-border/50 shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search coupons by code..." 
            className="pl-11 h-12 bg-secondary/20 border-none rounded-2xl focus-visible:ring-primary font-bold"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-[2rem] border border-border/60 shadow-xl overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-border">
              <tr>
                <th className="px-8 py-5">Coupon Code</th>
                <th className="px-8 py-5">Discount</th>
                <th className="px-8 py-5">Expiration</th>
                <th className="px-8 py-5">Usage</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-medium">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-4">
                       <Ticket className="w-12 h-12 text-primary/20 animate-pulse" />
                       <p className="font-bold text-slate-400 uppercase tracking-widest">Loading Coupons...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredCoupons.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <p className="text-xl font-bold">No active campaigns</p>
                    <p className="text-muted-foreground mt-1">Create your first coupon to get started.</p>
                  </td>
                </tr>
              ) : (
                filteredCoupons.map(coupon => {
                  const expired = isExpired(coupon.expiresAt);
                  
                  return (
                    <tr key={coupon._id} className="hover:bg-slate-50/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-inner ${expired ? 'bg-slate-100 text-slate-400' : 'bg-primary/10 text-primary animate-in zoom-in duration-500'}`}>
                            <Ticket className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-black text-lg tracking-tighter text-foreground italic">{coupon.code}</p>
                            <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${expired ? 'text-rose-500' : 'text-emerald-500'}`}>
                               {expired ? <XCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                               {expired ? 'Expired' : 'Active'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                           <span className="text-xl font-black text-foreground">
                              {coupon.discountType === 'percentage' ? `${coupon.discount}%` : `$${coupon.discount}`}
                              <span className="text-xs text-muted-foreground font-bold ml-1 ml-1 lowercase">Off</span>
                           </span>
                           <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 mt-0.5">
                              <TrendingDown className="w-3 h-3" /> Min Order: ${coupon.minOrderAmount}
                           </span>
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1">
                           <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                              <CalendarDays className="w-4 h-4 text-muted-foreground" />
                              {format(new Date(coupon.expiresAt), "MMM dd, yyyy")}
                           </div>
                           <div className="flex items-center gap-2">
                              {expired ? (
                                <span className="text-[10px] font-black uppercase tracking-widest text-rose-500 bg-rose-50 px-2 py-0.5 rounded">Expired</span>
                              ) : (
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
                                   <Clock className="w-3 h-3" /> Valid
                                </span>
                              )}
                           </div>
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1 w-full max-w-[120px]">
                           <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1">
                              <span>Redemption</span>
                              <span>{Math.round((coupon.usedCount / coupon.usageLimit) * 100)}%</span>
                           </div>
                           <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                 className={`h-full transition-all duration-1000 ${expired ? 'bg-slate-300' : 'bg-primary'}`}
                                 style={{ width: `${Math.min(100, (coupon.usedCount / coupon.usageLimit) * 100)}%` }}
                              />
                           </div>
                           <p className="text-[10px] text-muted-foreground font-bold mt-1">
                              {coupon.usedCount} of {coupon.usageLimit} uses
                           </p>
                        </div>
                      </td>

                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => handleEdit(coupon)}
                            className="h-10 w-10 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => setDeletingId(coupon._id)}
                            className="h-10 w-10 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CouponModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        data={editingCoupon}
        isLoading={createCoupon.isPending || updateCoupon.isPending}
      />

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent className="rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">Delete Coupon?</AlertDialogTitle>
            <AlertDialogDescription className="font-bold">
              Removing this coupon will immediately invalidate it for all customers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6">
            <AlertDialogCancel className="rounded-2xl h-12 font-bold">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="rounded-2xl h-12 font-black bg-rose-500 hover:bg-rose-600"
            >
              {deleteCoupon.isPending ? "Deleting..." : "Delete Coupon"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
