import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { couponService, Coupon } from '@/services/couponService';
import { toast } from 'sonner';

export const useAdminCoupons = () => {
  return useQuery({
    queryKey: ['admin', 'coupons'],
    queryFn: () => couponService.getAllCoupons(),
  });
};

export const useAdminCouponMutations = () => {
  const queryClient = useQueryClient();

  const createCoupon = useMutation({
    mutationFn: (payload: Partial<Coupon>) => couponService.createCoupon(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create coupon');
    },
  });

  const updateCoupon = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Coupon> }) =>
      couponService.updateCoupon(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update coupon');
    },
  });

  const deleteCoupon = useMutation({
    mutationFn: (id: string) => couponService.deleteCoupon(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete coupon');
    },
  });

  return { createCoupon, updateCoupon, deleteCoupon };
};
