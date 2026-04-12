import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';

export const orderService = {
  createOrder: async (orderData: any) => {
    const response = await axiosInstance.post(endpoints.orders.create, orderData);
    return response.data;
  },
};
