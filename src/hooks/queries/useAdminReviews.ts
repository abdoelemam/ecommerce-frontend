import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { reviewService } from "@/services/reviewService";
import { toast } from "sonner";

export const useAdminReviews = (page = 1) => {
  return useQuery({
    queryKey: ["admin", "reviews", page],
    queryFn: () => reviewService.getAllReviewsAdmin(page),
  });
};

export const useDeleteReviewAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reviewId: string) => reviewService.deleteReviewAdmin(reviewId),
    onSuccess: () => {
      toast.success("Review deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "reviews"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete review");
    },
  });
};
