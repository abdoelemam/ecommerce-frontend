import { useQuery } from '@tanstack/react-query';
import { productService } from '../../services/productService';

/**
 * Custom React Query hook to fetch and cache all products
 */
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productService.getProducts(),
    staleTime: 5 * 60 * 1000, // Products will stay fresh for 5 minutes
  });
};

/**
 * Custom React Query hook to fetch and cache a single product by ID
 */
export const useProductDetails = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Custom React Query hook to fetch related products by category
 */
export const useRelatedProducts = (categoryId?: string, currentProductId?: string) => {
  return useQuery({
    queryKey: ['products', 'related', categoryId],
    queryFn: async () => {
        const products = await productService.getRelatedProducts(categoryId);
        // Filter out the current product if it exists in the list
        return currentProductId 
            ? products.filter(p => p._id !== currentProductId) 
            : products;
    },
    enabled: !!categoryId,
    staleTime: 5 * 60 * 1000,
  });
};
