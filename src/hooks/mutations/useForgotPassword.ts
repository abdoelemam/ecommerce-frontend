import { useMutation } from '@tanstack/react-query';
import { authService } from '@/services/authService';
import { toast } from 'sonner';

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (data: { email: string }) => authService.forgotPassword(data),
    onSuccess: (data) => {
      toast.success(data.message || 'OTP sent successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to send reset code';
      toast.error(message);
    },
  });
};
