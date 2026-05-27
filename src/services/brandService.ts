import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';
import { Brand } from '../types/brand';

export const brandService = {
  getBrands: async (): Promise<Brand[]> => {
    const response = await axiosInstance.get(endpoints.brands.list);
    return response.data?.data?.brands || response.data?.data || [];
  },

  // Admin Methods
  createBrand: async (formData: FormData): Promise<Brand> => {
    const response = await axiosInstance.post(endpoints.brands.list, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data?.data?.brand || response.data?.data;
  },

  updateBrand: async (id: string, formData: FormData): Promise<Brand> => {
    const response = await axiosInstance.put(endpoints.brands.details(id), formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data?.data?.brand || response.data?.data;
  },

  deleteBrand: async (id: string): Promise<void> => {
    await axiosInstance.delete(endpoints.brands.details(id));
  },
};
