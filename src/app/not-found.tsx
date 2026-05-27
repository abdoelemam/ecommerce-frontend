import Link from "next/link";
import { Home, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden">
      {/* Inline keyframes for server component */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
        .animate-float-slow { animation: float 10s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-fade-in-up-delay-1 { animation: fade-in-up 0.8s ease-out 0.2s forwards; opacity: 0; }
        .animate-fade-in-up-delay-2 { animation: fade-in-up 0.8s ease-out 0.4s forwards; opacity: 0; }
        .animate-fade-in-up-delay-3 { animation: fade-in-up 0.8s ease-out 0.6s forwards; opacity: 0; }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* Decorative floating orbs */}
      <div
        className="animate-float absolute top-20 left-[10%] w-72 h-72 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, oklch(0.8 0.18 90 / 40%), transparent 70%)" }}
      />
      <div
        className="animate-float-reverse absolute bottom-20 right-[10%] w-96 h-96 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, oklch(0.8 0.18 90 / 30%), transparent 70%)" }}
      />
      <div
        className="animate-float-slow absolute top-1/3 right-[20%] w-48 h-48 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, oklch(0.8 0.18 90 / 50%), transparent 70%)" }}
      />

      {/* Small decorative dots */}
      <div className="animate-float absolute top-[15%] left-[25%] w-2 h-2 rounded-full bg-primary/30" />
      <div className="animate-float-reverse absolute top-[40%] right-[15%] w-3 h-3 rounded-full bg-primary/20" />
      <div className="animate-float-slow absolute bottom-[30%] left-[15%] w-2 h-2 rounded-full bg-primary/25" />
      <div className="animate-float absolute bottom-[20%] right-[30%] w-1.5 h-1.5 rounded-full bg-primary/35" />
      <div className="animate-float-reverse absolute top-[60%] left-[40%] w-2.5 h-2.5 rounded-full bg-primary/15" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(128,128,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* Glow behind 404 */}
        <div className="relative inline-block">
          <div
            className="animate-pulse-glow absolute inset-0 blur-3xl"
            style={{ background: "oklch(0.8 0.18 90 / 30%)" }}
          />
          <h1
            className="animate-fade-in-up relative text-[8rem] sm:text-[10rem] md:text-[12rem] font-black leading-none tracking-tighter animate-shimmer"
            style={{
              background: "linear-gradient(135deg, oklch(0.85 0.2 85), oklch(0.8 0.18 90), oklch(0.7 0.15 60), oklch(0.85 0.2 85))",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </h1>
        </div>

        <h2 className="animate-fade-in-up-delay-1 text-2xl sm:text-3xl md:text-4xl font-bold mt-4 mb-4 tracking-tight">
          Page not found
        </h2>

        <p className="animate-fade-in-up-delay-2 text-muted-foreground text-base sm:text-lg max-w-md mx-auto mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved to another location.
        </p>

        <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all hover:scale-105 hover:shadow-lg shadow-primary/25"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl border border-border bg-card text-foreground font-bold text-sm hover:bg-accent transition-all hover:scale-105"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
