import { useMutation } from '@tanstack/react-query';
import { cartSyncService } from '@/services/cartSyncService';
import { couponService } from '@/services/couponService';
import { useCartStore } from '@/store/useCartStore';
import { toast } from 'sonner';

export const useApplyCoupon = () => {
  const { items, setAppliedCoupon } = useCartStore();

  return useMutation({
    mutationFn: async (code: string) => {
      // 1. Sync the cart so the backend has an exact matching payload Native DB Cart
      await cartSyncService.syncCartBeforeCheckout(items);
      
      // 2. Safely apply the coupon utilizing strict backend validation limits securely
      return await couponService.applyCoupon(code);
    },
    onSuccess: (data) => {
      setAppliedCoupon({ code: data.couponCode, discountAmount: data.discount });
      toast.success(`Bonus! You saved $${data.discount.toFixed(2)}`);
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Invalid or expired coupon");
    }
  });
};

export const useRemoveCoupon = () => {
  const { setAppliedCoupon } = useCartStore();

  return useMutation({
    mutationFn: async () => {
      await couponService.removeCoupon();
    },
    onSuccess: () => {
      setAppliedCoupon(null);
      toast.info("Coupon removed successfully");
    },
    onError: () => {
      // If it fails on the backend, we still clear it locally so user isn't stuck natively.
      setAppliedCoupon(null); 
    }
  });
};
