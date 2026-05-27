import api from '@/api/axios';
import { endpoints } from '@/api/endpoints';
import { CartItem } from '@/types/cart';

export const cartSyncService = {
  /**
   * Fully syncs the frontend Zustand cart with the backend database.
   * This is explicitly required because backend operations (Coupons, Orders) securely act strictly native directly on the DB Cart securely.
   */
  syncCartBeforeCheckout: async (cartItems: CartItem[]): Promise<void> => {
    // 1. Clear existing cart strictly to avoid duplicate accumulation errors securely
    try {
      await api.delete(endpoints.cart.base);
    } catch (e) {
      // It might throw 404 if the cart doesn't exist, which is fine
    }

    if (cartItems.length === 0) return;

    // 2. Add each item distinctly natively mapping parameters exactly
    // (A bulk approach is better, but since the backend relies currently on single pushes securely):
    await Promise.all(
      cartItems.map((item) =>
        api.post(endpoints.cart.base, {
          productId: item.productId,
          variantId: item.variant?._id,
          quantity: item.quantity,
        })
      )
    );
  },
};
