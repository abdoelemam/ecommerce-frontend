"use client";

import { useAdminOrders } from "@/hooks/queries/useOrders";
import { useProducts } from "@/hooks/queries/useProducts";
import { useCategories } from "@/hooks/queries/useCategories";
import { useBrands } from "@/hooks/queries/useBrands";
import { 
  ShoppingBag, 
  Package, 
  Layers, 
  Ticket, 
  DollarSign,
  TrendingUp,
  Activity,
  Clock
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboardPage() {
  const { data: orders = [], isLoading: oLoading } = useAdminOrders();
  const { data: products = [], isLoading: pLoading } = useProducts();
  const { data: categories = [], isLoading: cLoading } = useCategories();
  const { data: brands = [], isLoading: bLoading } = useBrands();

  // Metrics Logic
  const totalRevenue = orders?.reduce((acc: number, order: any) => acc + (order.totalPrice || 0), 0) || 0;
  const totalOrders = orders?.length || 0;
  
  // Recent orders (latest 5)
  const recentOrders = [...(orders || [])]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const stats = [
    { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Total Orders", value: totalOrders, icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Active Products", value: products?.length || 0, icon: Package, color: "text-purple-500", bg: "bg-purple-50" },
    { label: "Taxonomy", value: (categories?.length || 0) + (brands?.length || 0), icon: Layers, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <Badge variant="outline" className="mb-2 border-primary/20 text-primary bg-primary/5 uppercase tracking-widest text-[10px] font-black">
              System Insight
           </Badge>
           <h1 className="text-4xl font-black tracking-tighter text-foreground italic uppercase">Command Center</h1>
           <p className="text-muted-foreground mt-1">Real-time intelligence and store performance metrics.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground bg-white p-2 rounded-xl border border-border/50">
           <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
           Last Synchronized: {format(new Date(), "HH:mm:ss")}
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-xl shadow-slate-200/40 rounded-3xl overflow-hidden group hover:-translate-y-1 transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
              <div className={`${stat.bg} ${stat.color} p-2 rounded-xl group-hover:rotate-12 transition-transform`}>
                <stat.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black tracking-tighter">{oLoading || pLoading ? "..." : stat.value}</div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium mt-2 italic">
                 Live data
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Recent Activity Feed */}
        <Card className="lg:col-span-8 border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
             <div className="space-y-1">
                <CardTitle className="text-2xl font-black tracking-tighter italic uppercase flex items-center gap-2">
                   <TrendingUp className="w-5 h-5 text-primary" />
                   Recent Pulses
                </CardTitle>
                <p className="text-xs text-muted-foreground font-medium tracking-wide">Latest transactions captured across the network</p>
             </div>
             <Link href="/admin/orders" className="text-xs font-black text-primary uppercase tracking-widest hover:underline">
                View All Activity
             </Link>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-border/40">
                {oLoading ? (
                  Array(5).fill(0).map((_, i) => (
                    <div key={i} className="p-6 animate-pulse flex justify-between items-center">
                       <div className="flex gap-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-2xl" />
                          <div className="space-y-2">
                             <div className="w-32 h-4 bg-slate-100 rounded" />
                             <div className="w-24 h-3 bg-slate-100 rounded" />
                          </div>
                       </div>
                       <div className="w-16 h-6 bg-slate-100 rounded" />
                    </div>
                  ))
                ) : recentOrders.length === 0 ? (
                  <div className="p-12 text-center text-muted-foreground italic font-medium">No order data available yet.</div>
                ) : (
                  recentOrders.map((order: any) => (
                    <div key={order._id} className="p-6 hover:bg-slate-50/50 transition-colors flex items-center justify-between">
                       <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary border border-border/50 relative overflow-hidden group">
                             <ShoppingBag className="w-6 h-6 transition-transform group-hover:scale-110" />
                             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div>
                             <p className="font-black text-foreground">{order.user?.name || "Private Agent"}</p>
                             <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1 font-medium">
                                <span className="uppercase font-bold tracking-widest text-[9px] bg-slate-100 px-1.5 py-0.5 rounded">ID: {order._id.slice(-8)}</span>
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {format(new Date(order.createdAt), "hh:mm a")}</span>
                             </p>
                          </div>
                       </div>
                       <div className="text-right space-y-1.5">
                          <p className="font-black text-lg tracking-tighter">${order.totalPrice?.toFixed(2)}</p>
                          <Badge className={`rounded-lg uppercase text-[9px] font-black tracking-widest border-none ${
                             order.status === 'delivered' ? 'bg-emerald-500 text-white' : 
                             order.status === 'pending' ? 'bg-amber-500 text-white' : 
                             'bg-blue-500 text-white'
                          }`}>
                            {order.status}
                          </Badge>
                       </div>
                    </div>
                  ))
                )}
             </div>
          </CardContent>
        </Card>

        {/* Global Distribution */}
        <Card className="lg:col-span-4 border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem] bg-white">
           <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black italic uppercase">Status Matrix</CardTitle>
           </CardHeader>
           <CardContent className="p-8 pt-4">
              <div className="space-y-8">
                 {[
                   { label: "Delivered", count: orders.filter((o: any) => o.status === 'delivered').length, color: "bg-emerald-500", pulse: "border-emerald-200" },
                   { label: "In Progress", count: orders.filter((o: any) => o.status === 'pending' || o.status === 'processing').length, color: "bg-amber-500", pulse: "border-amber-200" },
                   { label: "Cancelled", count: orders.filter((o: any) => o.status === 'cancelled').length, color: "bg-rose-500", pulse: "border-rose-200" },
                 ].map((item, idx) => {
                   const percentage = Math.round((item.count / (orders.length || 1)) * 100);
                   return (
                    <div key={idx} className="space-y-3">
                       <div className="flex justify-between items-end">
                          <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${item.color} shadow-lg`} />
                             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.label}</span>
                          </div>
                          <span className="font-black text-lg tracking-tighter">{percentage}%</span>
                       </div>
                       <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                          <div 
                             className={`h-full ${item.color} transition-all duration-1000 ease-out shadow-sm`} 
                             style={{ width: `${percentage}%` }}
                          />
                       </div>
                    </div>
                   );
                 })}

                 <div className="mt-12 pt-8 border-t border-dashed border-border/60">
                     <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden group select-none">
                        <div className="relative z-10">
                           <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Delivery Rate</p>
                           <p className="text-2xl font-black tracking-tighter italic">
                             {orders.length > 0 
                               ? `${Math.round((orders.filter((o: any) => o.status === 'delivered').length / orders.length) * 100)}%`
                               : '—'
                             } Fulfilled
                           </p>
                        </div>
                        <Activity className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 group-hover:scale-110 transition-transform duration-700" />
                     </div>
                  </div>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
