import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services/userService";
import { toast } from "sonner";

export const useAdminUsers = (page = 1, search = "") => {
  return useQuery({
    queryKey: ["admin", "users", page, search],
    queryFn: () => userService.getAllUsers(page, search),
  });
};

export const useToggleBlockUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => userService.toggleBlockStatus(userId),
    onSuccess: (data) => {
      toast.success(data.message || "User status updated");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update user status");
    },
  });
};
