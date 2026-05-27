"use client";

import { useState } from "react";
import { useAdminOrders, useUpdateOrderStatus } from "@/hooks/queries/useOrders";
import { format } from "date-fns";
import { 
  Search, 
  Eye, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowUpRight,
  Filter,
  MoreHorizontal,
  ChevronRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { toast } from "sonner";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const getCustomerName = (u: any, orderId: string) => {
  if (!u) return "Client #" + (orderId ? orderId.slice(-4) : 'xxxx');
  if (u.username && u.username !== "undefined" && u.username !== "undefined undefined") return u.username;
  const f = u.fname && u.fname !== "undefined" ? u.fname : "";
  const l = u.lname && u.lname !== "undefined" ? u.lname : "";
  const full = `${f} ${l}`.trim();
  if (full && full !== "undefined undefined" && full !== "undefined") return full;
  if (u.name && u.name !== "undefined" && u.name !== "undefined undefined") return u.name;
  return "Client #" + (orderId ? orderId.slice(-4) : 'xxxx');
};

const getCustomerInitial = (u: any) => {
  if (!u) return "UA";
  const userN = u.username && u.username !== "undefined" && u.username !== "undefined undefined" ? u.username[0] : "";
  const f = u.fname && u.fname !== "undefined" ? u.fname[0] : "";
  const name = u.name && u.name !== "undefined" && u.name !== "undefined undefined" ? u.name[0] : "";
  return (userN || f || name || "U").toUpperCase();
};

export default function AdminOrdersPage() {
  const router = useRouter();
  const { data: orders, isLoading } = useAdminOrders();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateOrderStatus();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Filter orders by ID or status
  const filteredOrders = orders?.filter(order => 
    order._id?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    order.status?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    const toastId = toast.loading(`Updating order to ${newStatus}...`);
    updateStatus(
      { orderId, status: newStatus },
      { 
        onSettled: () => {
          setUpdatingId(null);
          toast.dismiss(toastId);
        } 
      }
    );
  };

  const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <Badge variant="outline" className="mb-2 border-primary/20 text-primary bg-primary/5 uppercase tracking-widest text-[10px] font-black">
              Supply Chain Control
           </Badge>
           <h1 className="text-4xl font-black tracking-tighter text-foreground italic uppercase">Order Manifests</h1>
           <p className="text-muted-foreground mt-1">Review, authorize, and track global order lifecycle.</p>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="bg-white p-2 rounded-2xl border shadow-sm flex items-center gap-4 px-4 h-14">
              <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black">U{i}</div>
                 ))}
              </div>
              <div className="h-6 w-px bg-border" />
              <div className="text-xs font-bold text-muted-foreground">
                 <span className="text-foreground">{orders?.length || 0}</span> Total Shipments
              </div>
           </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-border/50 shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search manifests by ID or status code..." 
            className="pl-11 h-12 bg-secondary/20 border-none rounded-2xl focus-visible:ring-primary font-bold"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
           <Button variant="ghost" className="rounded-xl gap-2 font-bold h-12 border border-border/50">
              <Filter className="w-4 h-4" /> Logistics Filters
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-xl overflow-hidden">
        <div className="overflow-x-auto min-h-[500px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-border">
              <tr>
                <th className="px-8 py-5">Order Context</th>
                <th className="px-8 py-5">Customer Node</th>
                <th className="px-8 py-5">Settlement</th>
                <th className="px-8 py-5">Financial Value</th>
                <th className="px-8 py-5">State Control</th>
                <th className="px-8 py-5 text-right">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-4">
                       <Clock className="w-12 h-12 text-primary/20 animate-spin" />
                       <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Syncing with Mainframe...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                       <ShoppingBag className="w-10 h-10 text-muted-foreground/30 mb-2" />
                       <p className="text-xl font-bold italic">No manifests detected</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr 
                    key={order._id} 
                    className="hover:bg-slate-50/30 transition-colors group cursor-pointer"
                    onClick={() => router.push(`/admin/orders/${order._id}`)}
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <ShoppingBag className="w-5 h-5" />
                         </div>
                         <div>
                            <div className="font-black text-xs uppercase tracking-tighter text-foreground bg-slate-100 px-2 py-0.5 rounded w-fit">ID: {order._id ? order._id.slice(-8) : 'N/A'}</div>
                            <div className="text-[10px] text-muted-foreground font-bold mt-1 flex items-center gap-1 uppercase tracking-widest">
                               <Clock className="w-3 h-3" /> 
                               {(() => {
                                 try {
                                   return order.createdAt ? format(new Date(order.createdAt), "MMM dd, HH:mm") : 'No Date';
                                 } catch (e) {
                                   return 'Date Error';
                                 }
                               })()}
                            </div>
                         </div>
                      </div>
                    </td>
                    
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-[10px]">
                            { getCustomerInitial((order as any).userId) }
                         </div>
                         <div>
                            <div className="font-black text-sm text-foreground truncate max-w-[120px]">{getCustomerName((order as any).userId, order._id || '')}</div>
                            <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{order.paymentMethod === 'card' ? 'Registered User' : 'Cash on Delivery'}</div>
                         </div>
                      </div>
                    </td>

                    <td className="px-8 py-6">
                       <div className="flex flex-col gap-1">
                          <Badge className={`w-fit rounded-lg text-[9px] font-black uppercase tracking-widest border-none ${order.paymentMethod === 'card' ? 'bg-blue-500 text-white' : 'bg-slate-500 text-white'}`}>
                             {order.paymentMethod || 'Unknown'}
                          </Badge>
                         {order.isPaid ? (
                            <span className="text-[9px] text-emerald-500 font-black uppercase flex items-center gap-1">
                               <CheckCircle2 className="w-3 h-3" /> Secured
                            </span>
                         ) : (
                            <span className="text-[9px] text-amber-500 font-black uppercase flex items-center gap-1">
                               <Clock className="w-3 h-3" /> Unsettled
                            </span>
                         )}
                      </div>
                    </td>

                    <td className="px-8 py-6">
                       <div className="flex flex-col">
                          <div className="font-black text-lg tracking-tighter text-foreground">${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}</div>
                          <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{(order.items?.length || 0)} Units Manifested</div>
                       </div>
                     </td>

                     <td className="px-8 py-6">
                         <div onClick={(e) => e.stopPropagation()}>
                           <DropdownMenu>
                              <DropdownMenuTrigger 
                                 className={cn(
                                    buttonVariants({ variant: "outline", size: "sm" }),
                                    `h-10 px-4 rounded-xl border font-black text-[10px] uppercase tracking-widest transition-all gap-2 flex items-center justify-center outline-none ${
                                       order.status?.toLowerCase() === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100' :
                                       order.status?.toLowerCase() === 'processing' ? 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100' :
                                       order.status?.toLowerCase() === 'shipped' ? 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100' :
                                       order.status?.toLowerCase() === 'delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                       order.status?.toLowerCase() === 'cancelled' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                       'bg-slate-50 border-slate-100 hover:bg-slate-100'
                                    }`
                                 )}
                              >
                                 {isUpdating && updatingId === order._id ? (
                                    <Clock className="w-3 h-3 animate-spin" />
                                 ) : (
                                    <>
                                       {order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : 'Unknown'}
                                       <ChevronRight className="w-3 h-3 rotate-90" />
                                    </>
                                 )}
                              </DropdownMenuTrigger>
                             <DropdownMenuContent className="rounded-2xl w-48 p-2" align="end">
                                <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400 p-2">Change State</DropdownMenuLabel>
                                {statuses.map(s => (
                                   <DropdownMenuItem 
                                      key={s} 
                                      onClick={() => {
                                         if (order._id) {
                                            handleStatusChange(order._id, s);
                                         }
                                      }}
                                      className={`rounded-xl p-2.5 font-bold uppercase text-[10px] tracking-widest cursor-pointer ${order.status?.toLowerCase() === s.toLowerCase() ? 'bg-primary/10 text-primary' : ''}`}
                                   >
                                      {s.charAt(0).toUpperCase() + s.slice(1)}
                                   </DropdownMenuItem>
                                ))}
                             </DropdownMenuContent>
                          </DropdownMenu>
                         </div>
                     </td>

                    <td className="px-8 py-6 text-right">
                       <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary hover:text-white transition-all shadow-hover shadow-primary/20" asChild>
                          <Link href={`/admin/orders/${order._id}`} onClick={(e) => e.stopPropagation()}>
                             <ArrowUpRight className="w-5 h-5" />
                          </Link>
                       </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
