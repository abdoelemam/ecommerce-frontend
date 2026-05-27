import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';
import { ProductsResponse, Product } from '../types/product';

export const productService = {
  /**
   * Fetch all products from the backend
   */
  /**
   * Fetch products with optional filtering and sorting
   */
  getProducts: async (params?: { 
    categoryId?: string; 
    brandId?: string; 
    minPrice?: number; 
    maxPrice?: number; 
    sort?: string;
    search?: string;
  }): Promise<Product[]> => {
    const response = await axiosInstance.get<any>(endpoints.products.list, { params });
    const data = response.data;

    // Standard patterns: [items], { data: [items] }, { data: { products: [items] } }
    if (Array.isArray(data)) return data;
    if (data?.data) {
      if (Array.isArray(data.data)) return data.data;
      if (Array.isArray(data.data.products)) return data.data.products;
    }
    return [];
  },

  /**
   * Fetch a single product by its ID
   */
  getProductById: async (id: string): Promise<Product> => {
    const response = await axiosInstance.get<any>(endpoints.products.details(id));
    const data = response.data;
    
    // Support: { data: { product: ... } }, { data: ... }, or direct response
    return data?.data?.product || data?.data || data;
  },

  /**
   * Fetch related products by category ID
   */
  getRelatedProducts: async (categoryId?: string): Promise<Product[]> => {
    if (!categoryId) return [];
    return productService.getProducts({ categoryId });
  },

  // Admin Methods
  createProduct: async (formData: FormData): Promise<Product> => {
    const response = await axiosInstance.post(endpoints.products.list, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data.data?.product || response.data.data;
  },

  updateProduct: async (id: string, formData: FormData): Promise<Product> => {
    const response = await axiosInstance.put(endpoints.products.details(id), formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data.data?.product || response.data.data;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await axiosInstance.delete(endpoints.products.details(id));
  },
};
