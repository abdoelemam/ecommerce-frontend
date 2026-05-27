"use client";

import { useOrderDetails, useUpdateOrderStatus } from "@/hooks/queries/useOrders";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  CreditCard,
  ExternalLink,
  Loader2,
  Trash2,
  AlertTriangle,
  ReceiptText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { OrderStatus } from "@/types/order";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

const getCustomerName = (u: any, orderId: string) => {
  if (!u) return "Client #" + (orderId ? orderId.slice(-4) : 'xxxx');
  if (typeof u === 'string') return "Client #" + u.slice(-6);
  if (u.username && u.username !== "undefined" && u.username !== "undefined undefined") return u.username;
  const f = u.fname && u.fname !== "undefined" ? u.fname : "";
  const l = u.lname && u.lname !== "undefined" ? u.lname : "";
  const full = `${f} ${l}`.trim();
  if (full && full !== "undefined undefined" && full !== "undefined") return full;
  if (u.name && u.name !== "undefined" && u.name !== "undefined undefined") return u.name;
  return "Client #" + (u._id ? u._id.slice(-6) : (orderId ? orderId.slice(-4) : 'xxxx'));
};

const getCustomerInitial = (u: any) => {
  if (!u) return "UA";
  if (typeof u === 'string') return "U";
  const userN = u.username && u.username !== "undefined" && u.username !== "undefined undefined" ? u.username[0] : "";
  const f = u.fname && u.fname !== "undefined" ? u.fname[0] : "";
  const name = u.name && u.name !== "undefined" && u.name !== "undefined undefined" ? u.name[0] : "";
  return (userN || f || name || "U").toUpperCase();
};

export default function AdminOrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: order, isLoading } = useOrderDetails(id as string);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateOrderStatus();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-muted-foreground font-bold animate-pulse uppercase tracking-widest text-xs">Accessing Order Archive...</p>
      </div>
    );
  }

  if (!order) {
    return (
       <div className="text-center py-20">
          <h2 className="text-2xl font-black italic">Order Not Found</h2>
          <Button variant="link" onClick={() => router.back()}>Return to Command Center</Button>
       </div>
    );
  }

  const handleStatusChange = (newStatus: string | null) => {
    if (newStatus) updateStatus({ orderId: order._id, status: newStatus });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.back()}
            className="rounded-full hover:bg-white hover:shadow-lg transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
               <h1 className="text-4xl font-black italic tracking-tighter uppercase">Order Details</h1>
               <Badge className="rounded-full bg-slate-900 text-slate-100 text-[10px] font-black tracking-widest px-3">#{order._id ? order._id.slice(-8) : 'N/A'}</Badge>
            </div>
            <p className="text-muted-foreground font-medium mt-1">Transaction recorded on {order.createdAt ? format(new Date(order.createdAt), "MMMM dd, yyyy 'at' hh:mm a") : 'No Date'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border shadow-sm">
           <div className="px-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Operational State</p>
              <Select defaultValue={order.status?.toLowerCase()} onValueChange={handleStatusChange} disabled={isUpdating}>
                <SelectTrigger className="w-[180px] h-10 rounded-xl border-none bg-slate-50 font-bold focus:ring-0 capitalize">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                    <SelectItem value="pending" className="font-bold">Pending Approval</SelectItem>
                    <SelectItem value="processing" className="font-bold">Processing Order</SelectItem>
                    <SelectItem value="shipped" className="font-bold">In Transit (Shipped)</SelectItem>
                    <SelectItem value="delivered" className="font-bold">Delivered & Finalized</SelectItem>
                    <SelectItem value="cancelled" className="font-bold text-rose-500">Cancelled / Voided</SelectItem>
                </SelectContent>
              </Select>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Line Items & Finance */}
        <div className="lg:col-span-2 space-y-8">
           <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 pb-4">
                 <CardTitle className="text-xl font-black italic uppercase flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" /> Manifested Items
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                 <div className="divide-y divide-border">
                    {order.items.map((item, idx) => (
                       <div key={idx} className="p-8 flex items-center justify-between hover:bg-slate-50/30 transition-colors">
                          <div className="flex items-center gap-6">
                             <div className="w-24 h-24 rounded-3xl bg-secondary/50 relative overflow-hidden border group">
                                {item.productId?.images?.[0] ? (
                                   <Image src={item.productId.images[0].secure_url} alt={item.productId.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                ) : (
                                   <div className="w-full h-full flex items-center justify-center text-slate-300">No Image</div>
                                )}
                             </div>
                             <div>
                                <Link 
                                  href={`/products/${item.productId?._id}`} 
                                  target="_blank"
                                  className="font-black text-lg tracking-tight hover:text-primary transition-colors flex items-center gap-2"
                                >
                                   {item.productId?.name || "Original Product Deleted"}
                                   <ExternalLink className="w-3 h-3 opacity-30" />
                                </Link>
                                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">
                                   Variant ID: {item.variantId ? item.variantId.slice(-6) : "N/A"} • Qty: {item.quantity}
                                </p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="font-black text-xl tracking-tighter">${item.finalPrice ? item.finalPrice.toFixed(2) : '0.00'}</p>
                             <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-none">Unit Cost</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </CardContent>
           </Card>

           {/* Financial Ledger */}
           <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem] bg-slate-900 text-white overflow-hidden">
              <CardContent className="p-10 space-y-6">
                 <div className="flex items-center gap-2 text-primary">
                    <ReceiptText className="w-6 h-6" />
                    <h3 className="text-xl font-black italic uppercase tracking-tighter">Financial Settlement</h3>
                 </div>
                 
                 <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-slate-400 font-bold">
                       <span>Gross Merchandise Value</span>
                       <span className="text-white">${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                       <span className="text-emerald-400 flex items-center gap-2">Strategic Discount {order.couponId && <Badge className="bg-emerald-500 text-[9px] font-black">COUPON</Badge>}</span>
                       <span className="text-emerald-400">-${(order.discount || 0).toFixed(2)}</span>
                    </div>
                    <div className="pt-6 mt-4 border-t border-white/20 flex justify-between items-end">
                       <div>
                          <p className="text-xs font-black uppercase tracking-widest text-slate-500">Net Receivable Amount</p>
                          <p className="text-4xl font-black tracking-tighter italic text-primary mt-1">
                             ${(order.priceAfterDiscount || order.totalPrice || 0).toFixed(2)}
                          </p>
                       </div>
                       <Badge className={`rounded-xl px-4 py-1 font-black ${order.isPaid ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                          {order.isPaid ? 'PAYMENT VERIFIED' : 'OUTSTANDING BALANCE'}
                       </Badge>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>

        {/* Right Column: Information Nodes */}
        <div className="space-y-8">
           {/* Logistics Node */}
           <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem]">
              <CardHeader className="p-8 pb-4">
                 <CardTitle className="text-lg font-black italic uppercase flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" /> Delivery Logistics
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-6">
                 <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Shipping Terminal</p>
                       <p className="font-bold text-sm leading-relaxed">
                          {order.shippingAddress.street},<br />
                          {order.shippingAddress.city}
                       </p>
                    </div>
                 </div>

                 <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border">
                    <Clock className="w-5 h-5 text-muted-foreground mt-1" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Status Timeline</p>
                       <div className="space-y-3 mt-2">
                          <div className="flex items-center gap-3">
                             <div className="w-2 h-2 rounded-full bg-emerald-500" />
                             <span className="text-xs font-bold">Created {order.createdAt ? format(new Date(order.createdAt), "dd MMM") : 'N/A'}</span>
                          </div>
                          {order.status === 'delivered' && (
                             <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span className="text-xs font-bold">Delivered {order.deliveredAt ? format(new Date(order.deliveredAt), "dd MMM") : 'Recently'}</span>
                             </div>
                          )}
                       </div>
                    </div>
                 </div>
              </CardContent>
           </Card>

           {/* Client Interaction Node */}
           <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem]">
              <CardHeader className="p-8 pb-4">
                 <CardTitle className="text-lg font-black italic uppercase flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Agent Information
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-4">
                 <div className="p-4 rounded-2xl border bg-slate-50 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-black text-primary shadow-sm">
                       { getCustomerInitial(order.userId) }
                    </div>
                    <div>
                       <p className="text-xs font-black uppercase tracking-widest text-muted-foreground leading-none">Internal Identity</p>
                       <p className="font-bold mt-1 text-sm">{ getCustomerName(order.userId, order._id || '') }</p>
                    </div>
                 </div>

                 <div className="p-4 rounded-2xl border bg-slate-50 flex items-center gap-4">
                    <Phone className="w-5 h-5 text-slate-400" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Contact Secure</p>
                       <p className="font-bold text-sm tracking-widest">{order.shippingAddress.phone}</p>
                    </div>
                 </div>

                 <div className="p-4 rounded-2xl border bg-slate-50 flex items-center gap-4">
                    <CreditCard className="w-5 h-5 text-slate-400" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Settlement Channel</p>
                       <p className="font-black text-sm uppercase italic tracking-tighter">{order.paymentMethod}</p>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
