"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps extends HTMLMotionProps<"div"> {
  className?: string;
  children: React.ReactNode;
}

export function BentoCard({ className, children, ...props }: BentoCardProps) {
  return (
    <motion.div
      className={cn(
        "noise relative overflow-hidden rounded-2xl bg-surface/60 backdrop-blur-md border border-border/50 p-6 transition-colors duration-300",
        className
      )}
      initial="initial"
      whileHover="hover"
      variants={{
        initial: { scale: 1 },
        hover: { scale: 1.02 }
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {/* Border Glow Overlay — only animates opacity to prevent layout shifts */}
      <motion.div
        className="absolute inset-0 rounded-2xl border border-primary/30 pointer-events-none z-20"
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 }
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Subtle purple background glow — only animates opacity */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12), transparent 70%)"
        }}
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 }
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
