import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authService.login,

    onSuccess: (data) => {
      const { accessToken, refreshToken, user } = data.data;
      if (accessToken && refreshToken) {
        setAuth(accessToken, refreshToken, user);
      }
    },
  });
};
