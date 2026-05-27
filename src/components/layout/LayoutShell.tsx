"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import BackToTop from "./BackToTop";

/**
 * LayoutShell — Client wrapper that conditionally renders the store Navbar
 * and padding. Admin routes (/admin/*) get NO navbar and NO store padding,
 * since the admin layout has its own sidebar + chrome.
 */
export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  const isAuth = pathname.startsWith("/login") || 
                 pathname.startsWith("/register") || 
                 pathname.startsWith("/forgot-password") || 
                 pathname.startsWith("/verifyemail");

  if (isAdmin || isAuth) {
    // Admin and Auth routes: render children directly
    return <>{children}</>;
  }

  // Store routes: render full store chrome (Navbar + padded content + CartDrawer)
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">{children}</main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </div>
  );
}
