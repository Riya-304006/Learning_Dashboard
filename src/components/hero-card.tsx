"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { BentoCard } from "./bento-card";

export function HeroCard() {
  return (
    <BentoCard className="bg-gradient-to-br from-surface to-background relative overflow-hidden group min-h-[160px]">
      {/* Animated moving gradient glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.08] z-0"
        style={{
          background: "linear-gradient(120deg, var(--color-primary) 0%, transparent 40%, var(--color-secondary) 70%, transparent 100%)",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated soft gradient orb — floating and opacity */}
      <motion.div
        className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full blur-3xl z-0"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)" }}
        animate={{
          opacity: [0.5, 0.9, 0.5],
          y: [-12, 12, -12],
          x: [0, 8, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* Secondary soft blue orb for depth */}
      <motion.div
        className="pointer-events-none absolute -left-12 -bottom-12 w-48 h-48 rounded-full blur-3xl z-0"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)" }}
        animate={{
          opacity: [0.3, 0.7, 0.3],
          y: [8, -8, 8],
          x: [0, -6, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center h-full gap-6">
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.1 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Welcome back,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Riya
            </span>
          </h1>
          <p className="text-foreground-muted text-base max-w-md">
            You&apos;re making great progress! Keep up the momentum and crush your learning goals today.
          </p>
        </motion.div>

        <motion.div
          className="flex items-center gap-4 bg-background/60 border border-border/60 p-4 rounded-2xl backdrop-blur-sm shrink-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
        >
          <div className="p-3 bg-orange-500/20 rounded-xl">
            <Flame className="w-8 h-8 text-orange-400 fill-orange-500/40" />
          </div>
          <div>
            <p className="text-xs text-foreground-muted font-medium uppercase tracking-wider">
              Current Streak
            </p>
            <p className="text-3xl font-bold text-foreground">
              15{" "}
              <span className="text-xl font-normal text-foreground-muted">days</span>
            </p>
          </div>
        </motion.div>
      </div>
    </BentoCard>
  );
}
