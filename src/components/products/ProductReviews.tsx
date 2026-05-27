"use client";

import { useState } from "react";
import { useProductReviews, useAddReview, useUpdateReview, useDeleteReview } from "@/hooks/queries/useReviews";
import { useAuthStore } from "@/store/useAuthStore";
import { useProfile } from "@/hooks/queries/useProfile";
import { IReview } from "@/types/review";
import { Star, MessageSquare, Loader2, Send, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ProductReviews({ productId }: { productId: string }) {
  const { token } = useAuthStore();
  const { data: profile } = useProfile();
  
  const { data: reviews, isLoading } = useProductReviews(productId);
  const { mutate: addReview, isPending: isAdding } = useAddReview(productId);
  const { mutate: updateReview, isPending: isUpdating } = useUpdateReview(productId);
  const { mutate: deleteReview, isPending: isDeleting } = useDeleteReview(productId);

  // Form State
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 bg-secondary/50 rounded-lg"></div>
        <div className="h-32 bg-secondary/50 rounded-2xl w-full"></div>
      </div>
    );
  }

  // Check if current user has reviewed
  const userReview = token && profile && reviews 
    ? reviews.find((r: IReview) => r.userId?._id === profile._id) 
    : null;

  const isEditing = !!userReview;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    if (isEditing && userReview) {
      updateReview({ reviewId: userReview._id, payload: { rating, comment } }, {
        onSuccess: () => {
          setComment("");
          setRating(5);
        }
      });
    } else {
      addReview({ rating, comment }, {
        onSuccess: () => {
          setComment("");
          setRating(5);
        }
      });
    }
  };

  const handleEditClick = () => {
    if (userReview) {
      setRating(userReview.rating);
      setComment(userReview.comment);
      // scroll to form
      document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-border/50 pb-4">
        <MessageSquare className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <span className="bg-secondary text-secondary-foreground text-sm font-semibold px-2.5 py-0.5 rounded-full ml-2">
          {reviews?.length || 0}
        </span>
      </div>

      {/* Review List */}
      <div className="space-y-6">
        {!reviews || reviews.length === 0 ? (
          <div className="text-center py-10 bg-secondary/10 rounded-2xl border border-secondary/20">
            <Star className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review: IReview) => (
              <div key={review._id} className="bg-background border border-border/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                
                {/* Delete button if owner */}
                {profile && profile._id === review.userId?._id && (
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button onClick={handleEditClick} className="text-muted-foreground hover:text-primary transition-colors">
                      <Edit className="w-4 h-4 cursor-pointer" />
                    </button>
                    <button 
                      onClick={() => { if(confirm("Delete this review?")) deleteReview(review._id); }} 
                      disabled={isDeleting}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4 cursor-pointer" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-4 h-4 ${star <= review.rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`} 
                    />
                  ))}
                </div>
                
                <p className="text-foreground text-sm leading-relaxed mb-4 mt-2">
                  "{review.comment}"
                </p>
                
                <div className="flex justify-between items-center text-xs text-muted-foreground pt-4 border-t border-border/40">
                  <span className="font-semibold">{review.userId?.fname || "Anonymous"} {review.userId?.lname || ""}</span>
                  <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Write / Edit Review Form */}
      {token && profile && (
        <div id="review-form" className="bg-secondary/10 border border-border/50 p-6 sm:p-8 rounded-3xl mt-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            {isEditing ? <><Edit className="w-5 h-5 text-primary" /> Edit Your Review</> : <><Star className="w-5 h-5 text-primary" /> Write a Review</>}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            {/* Star Selection */}
            <div>
              <p className="text-sm font-medium mb-3">Overall Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(null)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`w-8 h-8 ${
                        star <= (hoveredStar !== null ? hoveredStar : rating) 
                          ? "fill-amber-400 text-amber-400" 
                          : "fill-muted text-muted/30"
                      } transition-colors`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <p className="text-sm font-medium mb-3">Your Comment</p>
              <Textarea 
                placeholder="What did you like or dislike? How did you use the product?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="resize-none min-h-[120px] bg-background border-border/50 focus:border-primary/50"
                required
              />
            </div>

            <Button 
              type="submit" 
              disabled={isAdding || isUpdating || !comment.trim()} 
              className="w-full sm:w-auto px-8 rounded-xl h-11"
            >
              {(isAdding || isUpdating) ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</>
              ) : (
                <><Send className="w-4 h-4 mr-2" /> {isEditing ? "Update Review" : "Submit Review"}</>
              )}
            </Button>
            {!isEditing && <p className="text-xs text-muted-foreground mt-4 italic">* Note: You can only review products you have actively purchased and received.</p>}
          </form>
        </div>
      )}

      {/* Prompt Login */}
      {!token && (
        <div className="bg-secondary/10 border border-border/50 p-6 rounded-2xl text-center">
          <p className="text-muted-foreground mb-4">You must be logged in to write a review.</p>
          <Button asChild variant="outline">
            <a href="/login">Login or Register</a>
          </Button>
        </div>
      )}
    </div>
  );
}
