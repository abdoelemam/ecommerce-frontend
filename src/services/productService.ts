import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';

export const productService = {
  getProducts: async () => {
    const response = await axiosInstance.get(endpoints.products.list);
    return response.data;
  },
  getProductById: async (id: string) => {
    const response = await axiosInstance.get(endpoints.products.details(id));
    return response.data;
  },
};
