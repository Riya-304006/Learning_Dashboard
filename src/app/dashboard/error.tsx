"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Dashboard Error:", error);
  }, [error]);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="max-w-md w-full noise relative overflow-hidden rounded-2xl bg-surface/60 backdrop-blur-md border border-red-500/20 bg-red-500/[0.02] p-8 flex flex-col items-center text-center shadow-2xl"
      >
        {/* Subtle red background glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.08), transparent 70%)"
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 p-4 bg-red-500/10 rounded-full mb-6 border border-red-500/20">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        
        <h2 className="relative z-10 text-xl font-bold text-foreground mb-2">
          Unable to load your learning dashboard.
        </h2>
        <p className="relative z-10 text-foreground-muted mb-8 text-sm max-w-xs leading-relaxed">
          We ran into a problem fetching your courses from the database. Please try again.
        </p>
        
        <button
          onClick={() => reset()}
          className="relative z-10 flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/95 active:scale-95 text-white rounded-xl font-medium transition-all shadow-lg shadow-primary/25 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Try Again
        </button>
      </motion.div>
    </div>
  );
}
