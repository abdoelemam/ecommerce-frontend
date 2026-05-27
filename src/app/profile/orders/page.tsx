"use client";

import { useMyOrders, useCancelOrder } from "@/hooks/queries/useOrders";
import { OrderStatus, IOrder } from "@/types/order";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, Clock, XCircle, ArrowRight, Loader2, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const getStatusBadge = (status: string) => {
  const s = status?.toLowerCase();
  switch (s) {
    case 'pending':
      return <Badge className="bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 rounded-full px-3 py-0.5">Pending</Badge>;
    case 'processing':
      return <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 rounded-full px-3 py-0.5">Processing</Badge>;
    case 'shipped':
      return <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 rounded-full px-3 py-0.5">Shipped</Badge>;
    case 'delivered':
      return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 rounded-full px-3 py-0.5">Delivered</Badge>;
    case 'cancelled':
      return <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 rounded-full px-3 py-0.5">Cancelled</Badge>;
    default:
      return <Badge variant="secondary" className="rounded-full px-3 py-0.5">{status}</Badge>;
  }
};

export default function MyOrdersPage() {
  const { data: orders, isLoading } = useMyOrders();
  const { mutate: cancelOrder, isPending: isCancelling } = useCancelOrder();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
          <Package className="w-6 h-6 text-primary" /> My Orders
        </h1>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-secondary/30 animate-pulse rounded-2xl w-full" />
        ))}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
          <Package className="w-12 h-12 text-muted-foreground/50" />
        </div>
        <h3 className="text-2xl font-bold mb-2">No orders found</h3>
        <p className="text-muted-foreground mb-8">
          You haven't placed any orders yet. Start shopping to see your history here!
        </p>
        <Button asChild size="lg" className="rounded-xl">
          <Link href="/products">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-2">
        <Package className="w-6 h-6 text-primary" /> My Orders
      </h1>
      <p className="text-muted-foreground mb-8">View and manage your order history.</p>

      {orders.map((order: IOrder) => (
        <Card key={order._id} className="border-border/50 shadow-sm bg-background/50 backdrop-blur-sm rounded-2xl overflow-hidden overflow-x-auto">
          {/* Order Header */}
          <CardHeader className="bg-secondary/10 border-b border-border/50 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Order ID</p>
              <p className="font-mono text-sm mt-1">#{order._id ? order._id.slice(-8).toUpperCase() : 'N/A'}</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="hidden sm:block">
                <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Date Placed</p>
                <p className="mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 
                  {order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }) : 'No Date'}
                </p>
              </div>
              <div className="hidden sm:block">
                <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider text-right">Total Amount</p>
                <p className="mt-1 font-bold text-right">${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}</p>
              </div>
            </div>
          </CardHeader>

          {/* Order Body / Items List */}
          <CardContent className="pt-6">
            <div className="flex justify-between items-start mb-6">
              <div>{getStatusBadge(order.status)}</div>
              
              {/* Payment Info */}
              <div className="text-right text-sm">
                <span className="text-muted-foreground mr-2">Payment:</span>
                <span className="font-medium capitalize">{order.paymentMethod}</span>
                {order.isPaid ? (
                  <Badge variant="outline" className="ml-2 border-green-500 text-green-500 text-[10px]">Paid</Badge>
                ) : (
                  <Badge variant="outline" className="ml-2 border-yellow-500 text-yellow-500 text-[10px]">Unpaid</Badge>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {order.items.map((item) => {
                const product = item.productId;
                if (!product) return null; // Null-check in case product was deleted entirely
                
                const imageUrl = product.images?.[0]?.secure_url || "https://placehold.co/100x100/png";
                
                return (
                  <div key={item._id} className="flex gap-4 items-center bg-secondary/10 p-3 rounded-xl border border-border/40">
                    <div className="relative w-16 h-16 shrink-0 bg-white rounded-md overflow-hidden ring-1 ring-border shadow-sm">
                      <Image src={imageUrl} alt={product.name || "Product"} fill className="object-cover" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${product._id}`} className="hover:underline font-semibold text-sm line-clamp-1 block">
                        {product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">
                        Qty: {item.quantity} × ${item.price}
                      </p>
                    </div>
                    
                    <div className="font-bold text-right pl-4">
                      ${item.finalPrice.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>

          {/* Order Footer - Shipping & Actions */}
          <CardFooter className="bg-secondary/5 border-t border-border/50 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-start gap-2 text-sm text-muted-foreground max-w-sm">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="line-clamp-2">
                Delivering to: {order.shippingAddress.street}, {order.shippingAddress.city} 
                <br /> {order.shippingAddress.phone}
              </span>
            </div>

            {/* Actions (View Details & Cancel) */}
            <div className="flex justify-end gap-2 shrink-0 w-full sm:w-auto">
              <Button asChild variant="outline" size="sm" className="rounded-lg shadow-sm w-full sm:w-auto hover:bg-secondary/20">
                <Link href={`/profile/orders/${order._id}`}>
                  View Details
                </Link>
              </Button>
              
              {order.status === OrderStatus.pending && (
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => {
                    if(confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
                      cancelOrder(order._id);
                    }
                  }}
                  disabled={isCancelling}
                  className="rounded-lg shadow-sm w-full sm:w-auto"
                >
                  {isCancelling ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <XCircle className="w-4 h-4 mr-2" />
                  )}
                  Cancel
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
