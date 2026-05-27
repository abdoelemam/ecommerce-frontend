export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <style>{`
        @keyframes spin-loader {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-text {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes scale-pulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.5); opacity: 0; }
        }
        .loader-spin {
          animation: spin-loader 1s linear infinite;
        }
        .loader-pulse-text {
          animation: pulse-text 2s ease-in-out infinite;
        }
        .loader-ring-pulse {
          animation: scale-pulse 2s ease-in-out infinite;
        }
      `}</style>

      <div className="relative">
        {/* Pulsing ring behind spinner */}
        <div
          className="loader-ring-pulse absolute inset-0 rounded-full"
          style={{
            border: "2px solid oklch(0.8 0.18 90 / 30%)",
          }}
        />

        {/* Main spinner */}
        <div
          className="loader-spin w-12 h-12 rounded-full"
          style={{
            border: "3px solid oklch(0.8 0.18 90 / 15%)",
            borderTopColor: "oklch(0.8 0.18 90)",
          }}
        />
      </div>

      {/* Brand text */}
      <p
        className="loader-pulse-text mt-8 text-sm font-bold tracking-[0.3em] uppercase text-muted-foreground"
      >
        AURORA
      </p>
    </div>
  );
}
