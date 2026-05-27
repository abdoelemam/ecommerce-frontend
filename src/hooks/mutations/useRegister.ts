import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';

export const useRegister = () => {
  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {

    },
  });
};


export const useVerifyEmail = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authService.verifyEmail,

    onSuccess: (data) => {
      const { accessToken, refreshToken, user } = data.data || {};
      if (accessToken && refreshToken) {
        setAuth(accessToken, refreshToken, user);
      }
    },
  });
};

export const useResendCode = () => {
  return useMutation({
    mutationFn: (email: string) => authService.resendCode({ email }),
    onSuccess: () => {
    },
  });
};