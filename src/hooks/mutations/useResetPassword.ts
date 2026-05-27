import { useMutation } from '@tanstack/react-query';
import { authService } from '@/services/authService';
import { toast } from 'sonner';

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (data: { email: string; otp: string; newPassword: string }) => authService.resetPassword(data),
    onSuccess: (data) => {
      toast.success(data.message || 'Password reset successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to reset password';
      toast.error(message);
    },
  });
};
