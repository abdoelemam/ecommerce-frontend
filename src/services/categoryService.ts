import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';
import { Category } from '../types/category';

export const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    const response = await axiosInstance.get(endpoints.categories.list);
    return response.data?.data?.categories || response.data?.data || [];
  },

  getCategoryById: async (id: string): Promise<Category> => {
    const response = await axiosInstance.get(endpoints.categories.details(id));
    return response.data?.data?.category || response.data?.data || response.data;
  },

  getSubcategories: async (parentId: string): Promise<Category[]> => {
    const response = await axiosInstance.get(endpoints.categories.subcategories(parentId));
    return response.data?.data?.subcategories || response.data?.data || [];
  },

  // Admin Methods
  createCategory: async (formData: FormData): Promise<Category> => {
    const response = await axiosInstance.post(endpoints.categories.list, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data?.data?.category || response.data?.data;
  },

  updateCategory: async (id: string, formData: FormData): Promise<Category> => {
    const response = await axiosInstance.put(endpoints.categories.details(id), formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data?.data?.category || response.data?.data;
  },

  deleteCategory: async (id: string): Promise<void> => {
    await axiosInstance.delete(endpoints.categories.details(id));
  },
};
