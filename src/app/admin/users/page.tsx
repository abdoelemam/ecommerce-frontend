"use client";

import { useState } from "react";
import { useAdminUsers, useToggleBlockUser } from "@/hooks/queries/useAdminUsers";
import { 
  Users,
  User, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  UserX, 
  UserCheck, 
  Mail, 
  Calendar,
  MoreVertical,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function AdminUsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isLoading } = useAdminUsers(page, search);
  const { mutate: toggleBlock, isPending: isToggling } = useToggleBlockUser();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset to first page on search
  };

  if (isLoading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-12 w-64 bg-slate-200 rounded-2xl mb-8" />
        <div className="h-[400px] bg-slate-100 rounded-3xl" />
      </div>
    );
  }

  const users = data?.data?.users || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header & Stats Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">User Management</h1>
          </div>
          <p className="text-slate-500 font-medium">Manage and moderate your store's customer base.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search by name or email..." 
            value={search}
            onChange={handleSearch}
            className="pl-10 h-12 rounded-2xl border-slate-200 bg-white shadow-sm focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Users Table Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Customer</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Account Role</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Registration</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-bold text-slate-600 shadow-inner">
                        {user.fname?.[0] || ""}{user.lname?.[0] || ""}
                        {(!user.fname && !user.lname) && <User className="w-5 h-5 text-slate-400" />}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-primary transition-colors">
                          {user.fname || ""} {user.lname || ""}
                          {(!user.fname && !user.lname) && ((user as any).username || "Anonymous User")}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                          <Mail className="w-3 h-3" />
                          {user.email || "No email available"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <Badge variant="outline" className={`rounded-lg px-2.5 py-0.5 font-bold uppercase text-[9px] tracking-widest ${
                      user.role === 'admin' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-600 border-slate-100'
                    }`}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1.5">
                      {user.isBlocked ? (
                        <div className="flex items-center gap-1.5 text-rose-600 font-bold text-[10px] uppercase tracking-wider">
                          <ShieldAlert className="w-3.5 h-3.5" /> Blocked
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px] uppercase tracking-wider">
                          <ShieldCheck className="w-3.5 h-3.5" /> Active
                        </div>
                      )}
                      {!user.isVerified && (
                        <span className="text-[9px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md w-fit">Unverified</span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-300" />
                      {(() => {
                        try {
                          return new Date(user.createdAt).toLocaleDateString();
                        } catch (e) {
                          return "Invalid Date";
                        }
                      })()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger 
                        className={cn(
                          buttonVariants({ variant: "ghost" }),
                          "h-10 w-10 p-0 rounded-xl hover:bg-slate-100 transition-all outline-none"
                        )}
                      >
                        <MoreVertical className="w-4 h-4 text-slate-400" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 border-slate-100 shadow-xl">
                        <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 py-1.5">Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-slate-50" />
                        
                        {user.role !== 'admin' ? (
                          <DropdownMenuItem 
                            onClick={() => toggleBlock(user._id)}
                            disabled={isToggling}
                            className={`rounded-xl p-2.5 font-bold text-xs cursor-pointer ${
                              user.isBlocked ? 'text-emerald-600 hover:bg-emerald-50' : 'text-rose-600 hover:bg-rose-50'
                            }`}
                          >
                            {user.isBlocked ? (
                              <><UserCheck className="w-4 h-4 mr-2" /> Unblock Account</>
                            ) : (
                              <><UserX className="w-4 h-4 mr-2" /> Block Account</>
                            )}
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem disabled className="rounded-xl p-2.5 font-bold text-xs text-slate-300">
                            Admin (Protected)
                          </DropdownMenuItem>
                        )}
                        
                        <DropdownMenuItem className="rounded-xl p-2.5 font-bold text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                          View Transaction History
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        {pagination && pagination.totalPages > 1 && (
          <div className="px-8 py-5 border-t border-slate-50 flex items-center justify-between bg-slate-50/20">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Showing page {pagination.currentPage} of {pagination.totalPages}
            </p>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="rounded-xl border-slate-200 h-9 font-bold"
              >
                <ArrowLeft className="w-4 h-4 mr-1" /> Prev
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                disabled={page === pagination.totalPages}
                onClick={() => setPage(p => p + 1)}
                className="rounded-xl border-slate-200 h-9 font-bold"
              >
                Next <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
