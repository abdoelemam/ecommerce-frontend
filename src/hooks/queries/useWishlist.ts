import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { wishlistService } from '@/services/wishlistService';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

export const useWishlist = () => {
  const { token } = useAuthStore();
  
  // Actually authenticated relies on token existence. Wait, useAuthStore has token.
  // We'll rely on token to enable query to prevent 401s on initial load if logged out.
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: wishlistService.getWishlist,
    enabled: !!token,
  });
};

export const useToggleWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => wishlistService.toggleWishlist(productId),
    onSuccess: (data) => {
      // Invalidate the wishlist cache so it refetches immediately
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      
      if (data.action === 'added') {
        toast.success("Added to wishlist ❤️");
      } else {
        toast.info("Removed from wishlist 🤍");
      }
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update wishlist");
    }
  });
};

export const useClearWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: wishlistService.clearWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success("Wishlist cleared successfully");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to clear wishlist");
    }
  });
};
