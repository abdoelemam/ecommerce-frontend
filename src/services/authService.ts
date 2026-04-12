import axiosInstance from '../api/axios';
import { endpoints } from '../api/endpoints';

export const authService = {
  login: async (credentials: any) => {
    const response = await axiosInstance.post(endpoints.auth.login, credentials);
    return response.data;
  },
  register: async (userData: any) => {
    const response = await axiosInstance.post(endpoints.auth.register, userData);
    return response.data;
  },
};
