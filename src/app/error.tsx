"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.6 0.2 25)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.8 0.18 90)" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(128,128,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-lg mx-auto">
        {/* Animated error icon */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: "oklch(0.6 0.2 25 / 30%)" }}
          />
          <div className="relative w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-destructive animate-pulse" />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
          Something went wrong
        </h1>

        <p className="text-muted-foreground text-sm sm:text-base mb-3 leading-relaxed">
          An unexpected error occurred while processing your request.
        </p>

        {error.message && (
          <div className="mb-8 px-4 py-3 rounded-xl bg-card border border-border">
            <p className="text-xs text-muted-foreground font-mono break-all">
              {error.message}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all hover:scale-105 hover:shadow-lg shadow-primary/25 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl border border-border bg-card text-foreground font-bold text-sm hover:bg-accent transition-all hover:scale-105"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
