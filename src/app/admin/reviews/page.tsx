"use client";

import { useState } from "react";
import { useAdminReviews, useDeleteReviewAdmin } from "@/hooks/queries/useAdminReviews";
import { 
  MessageSquare, 
  Star, 
  Trash2, 
  User, 
  Package, 
  Clock,
  ExternalLink,
  ShieldAlert,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function AdminReviewsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useAdminReviews(page);
  const { mutate: deleteReview, isPending: isDeleting } = useDeleteReviewAdmin();

  if (isLoading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-12 w-64 bg-slate-200 rounded-2xl mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-48 bg-slate-100 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  const reviews = data?.data?.reviews || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Review Moderation</h1>
          </div>
          <p className="text-slate-500 font-medium">Monitor and manage product reviews across your store.</p>
        </div>
      </div>

      {/* Reviews Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <div key={review._id} className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden flex flex-col md:flex-row transition-all hover:border-primary/20">
            {/* Product Snapshot */}
            <div className="w-full md:w-48 bg-slate-50 p-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-md ring-4 ring-white mb-3 bg-white">
                {review.productId?.images?.[0]?.secure_url ? (
                  <Image 
                    src={review.productId.images[0].secure_url} 
                    alt={review.productId?.name || "Product"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-50">
                    <Package className="w-8 h-8 text-slate-200" />
                  </div>
                )}
              </div>
              {review.productId?._id ? (
                <Link 
                  href={`/products/${review.productId._id}`}
                  className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors flex items-center gap-1"
                >
                  View Product <ExternalLink className="w-2.5 h-2.5" />
                </Link>
              ) : (
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Product Unavailable</span>
              )}
            </div>

            {/* Review Content */}
            <div className="flex-1 p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold uppercase">
                    {(() => {
                      const u = review.userId as any;
                      if (!u) return <User className="w-5 h-5" />;
                      const userN = u.username && u.username !== "undefined" && u.username !== "undefined undefined" ? u.username[0] : "";
                      const f = u.fname && u.fname !== "undefined" ? u.fname[0] : "";
                      const name = u.name && u.name !== "undefined" && u.name !== "undefined undefined" ? u.name[0] : "";
                      return userN || f || name || <User className="w-5 h-5" />;
                    })()}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight">
                      {(() => {
                        const u = review.userId as any;
                        if (!u) return "Anonymous";
                        if (u.username && u.username !== "undefined" && u.username !== "undefined undefined") return u.username;
                        
                        const f = u.fname && u.fname !== "undefined" ? u.fname : "";
                        const l = u.lname && u.lname !== "undefined" ? u.lname : "";
                        const full = `${f} ${l}`.trim();
                        if (full && full !== "undefined undefined" && full !== "undefined") return full;
                        
                        if (u.name && u.name !== "undefined" && u.name !== "undefined undefined") return u.name;
                        return "Private User";
                      })()}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">{review.userId?.email || "No email provided"}</p>
                  </div>
                </div>

                <div className="flex items-center bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1" />
                  <span className="text-xs font-black text-amber-700">{review.rating || 0}</span>
                </div>
              </div>

              <div className="bg-slate-50/50 p-4 rounded-2xl italic text-slate-600 text-sm leading-relaxed border border-slate-100 relative">
                <span className="absolute -top-2 left-4 text-4xl text-slate-200 leading-none">"</span>
                {review.comment || "No comment provided."}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-widest">
                  <Clock className="w-3.5 h-3.5" />
                  {(() => {
                    try {
                      return review.createdAt ? new Date(review.createdAt).toLocaleDateString() : "Date unknown";
                    } catch (e) {
                      return "Invalid Date";
                    }
                  })()}
                </div>


                <AlertDialog>
                  <AlertDialogTrigger 
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "h-9 px-3 rounded-xl text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold text-xs gap-2 outline-none"
                    )}
                  >
                    <Trash2 className="w-4 h-4" /> Delete Review
                  </AlertDialogTrigger>
                  <AlertDialogContent className="rounded-3xl">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-2xl font-black">Confirm Deletion</AlertDialogTitle>
                      <AlertDialogDescription className="text-slate-500 font-medium">
                        This review will be permanently removed and the product's average rating will be recalculated.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2">
                      <AlertDialogCancel className="rounded-xl border-slate-200 font-bold">Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={() => deleteReview(review._id)}
                        className="rounded-xl bg-rose-600 hover:bg-rose-700 font-bold"
                      >
                        Delete Forever
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
        ))}

        {reviews.length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-400">No reviews found for moderation.</h3>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-8">
          <Button 
            variant="outline" 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="rounded-2xl border-slate-200 h-11 px-6 font-bold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Previous
          </Button>
          <div className="font-black text-slate-400 uppercase tracking-widest text-[10px]">
            Page {pagination.currentPage} / {pagination.totalPages}
          </div>
          <Button 
            variant="outline" 
            disabled={page === pagination.totalPages}
            onClick={() => setPage(p => p + 1)}
            className="rounded-2xl border-slate-200 h-11 px-6 font-bold"
          >
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
}
