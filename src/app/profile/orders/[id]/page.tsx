"use client";

import { useOrderDetails, useCancelOrder } from "@/hooks/queries/useOrders";
import { OrderStatus } from "@/types/order";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowLeft, Printer, ShoppingBag, CreditCard, XCircle, Loader2, PackageX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";

const getStatusBadge = (status: string) => {
  const s = status?.toLowerCase();
  switch (s) {
    case 'pending':
      return <Badge className="bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 rounded-full px-4 py-1 font-bold">Pending</Badge>;
    case 'processing':
      return <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 rounded-full px-4 py-1 font-bold">Processing</Badge>;
    case 'shipped':
      return <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 rounded-full px-4 py-1 font-bold">Shipped</Badge>;
    case 'delivered':
      return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 rounded-full px-4 py-1 font-bold">Delivered</Badge>;
    case 'cancelled':
      return <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 rounded-full px-4 py-1 font-bold">Cancelled</Badge>;
    default:
      return <Badge variant="secondary" className="rounded-full px-4 py-1 font-bold">{status}</Badge>;
  }
};

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const { data: order, isLoading, isError } = useOrderDetails(orderId);
  const { mutate: cancelOrder, isPending: isCancelling } = useCancelOrder();

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-1/3 bg-secondary/50 rounded-lg mb-8" />
        <div className="h-[200px] bg-secondary/50 rounded-2xl w-full" />
        <div className="h-[400px] bg-secondary/50 rounded-2xl w-full" />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <PackageX className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Order Not Found</h3>
        <p className="text-muted-foreground mb-8">
          The order you are looking for does not exist or you do not have permission to view it.
        </p>
        <Button onClick={() => router.push('/profile/orders')} className="rounded-xl">
          Back to My Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl print:max-w-none print:m-0 print:p-0">
      
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 print:hidden">
        <Button variant="ghost" asChild className="pl-0 hover:bg-transparent hover:text-primary">
          <Link href="/profile/orders">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Orders
          </Link>
        </Button>
        <div className="flex items-center gap-2">
          {order.status === OrderStatus.pending && (
            <Button 
              variant="destructive" 
              onClick={() => {
                if(confirm("Are you sure you want to cancel this order?")) {
                  cancelOrder(order._id);
                }
              }}
              disabled={isCancelling}
              className="rounded-xl"
            >
              {isCancelling ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <XCircle className="w-4 h-4 mr-2" />}
              Cancel Order
            </Button>
          )}
          <Button variant="outline" onClick={handlePrint} className="rounded-xl hidden sm:flex">
            <Printer className="w-4 h-4 mr-2" /> Print Invoice
          </Button>
        </div>
      </div>

      <div className="bg-background print:bg-white print:text-black">
        {/* Top Details Card */}
        <Card className="border-border/50 shadow-sm bg-background/50 backdrop-blur-sm rounded-2xl overflow-hidden mb-6 print:shadow-none print:border-none print:rounded-none">
          <CardHeader className="bg-secondary/10 border-b border-border/50 py-6 print:bg-white print:border-black/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-2xl font-bold">Order #{order._id.slice(-8).toUpperCase()}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Placed on {new Date(order.createdAt).toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-sm text-muted-foreground mb-1">Current Status</p>
                {getStatusBadge(order.status)}
              </div>
            </div>
          </CardHeader>
          <CardContent className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Shipping Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary font-semibold border-b border-border/30 pb-2 print:border-black/10">
                  <MapPin className="w-5 h-5" /> Shipping Address
                </div>
                <div className="text-sm space-y-1 text-muted-foreground print:text-black">
                  <p className="font-medium text-foreground print:text-black">{order.shippingAddress.phone}</p>
                  <p>{order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.city}</p>
                </div>
              </div>

              {/* Payment Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary font-semibold border-b border-border/30 pb-2 print:border-black/10">
                  <CreditCard className="w-5 h-5" /> Payment Information
                </div>
                <div className="text-sm space-y-1 text-muted-foreground print:text-black">
                  <p>Method: <span className="font-medium text-foreground print:text-black capitalize">{order.paymentMethod}</span></p>
                  <p className="flex items-center gap-2">
                    Status: 
                    {order.isPaid ? (
                      <Badge variant="outline" className="border-green-500 text-green-500">Paid at {order.paidAt ? new Date(order.paidAt).toLocaleDateString() : 'N/A'}</Badge>
                    ) : (
                      <Badge variant="outline" className="border-yellow-500 text-yellow-500">Pending Payment</Badge>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Items Table */}
        <Card className="border-border/50 shadow-sm bg-background/50 backdrop-blur-sm rounded-2xl overflow-hidden print:shadow-none print:border-none print:rounded-none">
          <CardHeader className="bg-secondary/10 border-b border-border/50 py-4 print:bg-white print:border-black/20">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/5 text-muted-foreground border-b border-border/50 print:border-black/20">
                  <tr>
                    <th className="px-6 py-4 font-medium">Product</th>
                    <th className="px-6 py-4 font-medium text-center">Unit Price</th>
                    <th className="px-6 py-4 font-medium text-center">Qty</th>
                    <th className="px-6 py-4 font-medium text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 print:divide-black/10">
                  {order.items.map((item) => {
                    const product = item.productId;
                    const imageUrl = product?.images?.[0]?.secure_url || "https://placehold.co/100x100/png";
                    
                    return (
                      <tr key={item._id} className="hover:bg-secondary/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 rounded-md overflow-hidden bg-white shrink-0 border border-border">
                              <Image src={imageUrl} alt={product?.name || "Product"} fill className="object-cover" />
                            </div>
                            <Link href={`/products/${product?._id}`} className="font-semibold hover:text-primary hover:underline line-clamp-2">
                              {product?.name || "Deleted Product"}
                            </Link>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-muted-foreground print:text-black">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-center font-medium">
                          {item.quantity}
                        </td>
                        <td className="px-6 py-4 text-right font-bold">
                          ${item.finalPrice.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
          <CardFooter className="bg-secondary/5 border-t border-border/50 p-6 print:border-black/20 print:bg-white flex justify-end">
            <div className="w-full sm:w-1/2 lg:w-1/3 space-y-3">
              <div className="flex justify-between text-sm text-muted-foreground print:text-black">
                <span>Subtotal</span>
                <span>
                  ${(order.totalPrice - (order.discount || 0)).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground print:text-black">
                <span>Discount</span>
                <span className="text-red-500">-${(order.discount || 0).toFixed(2)}</span>
              </div>
              <Separator className="print:bg-black/20" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-primary print:text-black">${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </CardFooter>
        </Card>

      </div>
    </div>
  );
}
