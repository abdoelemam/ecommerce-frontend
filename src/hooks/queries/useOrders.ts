import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '@/services/orderService';
import { cartSyncService } from '@/services/cartSyncService';
import { couponService } from '@/services/couponService';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { toast } from 'sonner';

// Hook to fetch user's orders
export const useMyOrders = () => {
  const { token } = useAuthStore();

  return useQuery({
    queryKey: ['my-orders'],
    queryFn: orderService.getMyOrders,
    enabled: !!token, 
    staleTime: 2 * 60 * 1000, // 2 minutes caching
  });
};

// Hook to fetch a single order details
export const useOrderDetails = (orderId: string) => {
  const { token } = useAuthStore();

  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrderById(orderId),
    enabled: !!token && !!orderId,
    staleTime: 2 * 60 * 1000,
  });
};

// Hook to cancel an order
export const useCancelOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId: string) => orderService.cancelOrder(orderId),
    onSuccess: () => {
      // Refresh the orders list dynamically
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      toast.success("Order cancelled successfully");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to cancel order");
    }
  });
};

// Hook to create an order
export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  const { clearCart, items, appliedCoupon } = useCartStore();

  return useMutation({
    mutationFn: async (data: { shippingAddress: any, paymentMethod: string }) => {
      // 1. Sync Cart natively mirroring purely local state into DB natively
      await cartSyncService.syncCartBeforeCheckout(items);

      // 2. Safely re-attach coupon to DB cart natively (since cart Sync resets it)
      if (appliedCoupon) {
        await couponService.applyCoupon(appliedCoupon.code);
      }

      // 3. Dispatch specific Order creation natively
      return await orderService.createOrder(data);
    },
    onSuccess: (data) => {
      if(data.data?.url) { 
        // Paymob iframe specific URL
        window.location.href = data.data.url;
      } else {
        // Cash on delivery or native success
        clearCart();
        queryClient.invalidateQueries({ queryKey: ['my-orders'] });
        window.location.href = `/order-success`;
      }
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to place your order. Please check items stock.");
    }
  });
};

// ========== Admin Hooks ==========

// Fetch all orders globally
export const useAdminOrders = () => {
  const { token, user } = useAuthStore();
  const isAdmin = user?.role === 'admin';

  return useQuery({
    queryKey: ['admin-orders'],
    queryFn: orderService.getAllOrdersAdmin,
    enabled: !!token && isAdmin,
  });
};

// Update order status explicitly
export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: string, status: string }) => 
      orderService.updateOrderStatusAdmin(orderId, status),
    onSuccess: (_, variables) => {
      // Refresh both the global list and the specific order details
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', variables.orderId] });
      toast.success("Order status updated perfectly");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update order status");
    }
  });
};
