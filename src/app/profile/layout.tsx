"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { User, Package, Heart, LogOut } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const sidebarNavItems = [
  {
    title: "Account Overview",
    href: "/profile",
    icon: User,
  },
  {
    title: "My Orders",
    href: "/profile/orders",
    icon: Package,
  },
  {
    title: "My Wishlist",
    href: "/wishlist", // Directing to the global wishlist page we built earlier
    icon: Heart,
  },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, token } = useAuthStore();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !token) {
      router.push("/login");
    }
  }, [isMounted, token, router]);

  if (!isMounted || !token) return null;

  return (
    <div className="container mx-auto px-4 py-10 md:py-16 max-w-screen-xl min-h-[80vh]">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 lg:w-72 shrink-0">
          <div className="sticky top-24 bg-background/80 backdrop-blur-md border border-border/50 rounded-2xl p-4 shadow-sm">
            <div className="mb-6 px-4 py-2 border-b border-border/50">
              <h2 className="text-xl font-bold text-foreground">My Account</h2>
              <p className="text-sm text-muted-foreground mt-1">Manage your settings</p>
            </div>
            
            <nav className="flex flex-col gap-1">
              {sidebarNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    pathname === item.href
                      ? "bg-primary/10 text-primary font-semibold hover:bg-primary/15"
                      : "hover:bg-secondary/50 text-muted-foreground hover:text-foreground",
                    "justify-start h-12 px-4 rounded-xl transition-all"
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.title}
                </Link>
              ))}
              
              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "justify-start h-12 px-4 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive w-full mt-4 transition-all"
                )}
              >
                <LogOut className="mr-3 h-5 w-5" />
                Logout
              </button>
            </nav>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </div>
    </div>
  );
}
