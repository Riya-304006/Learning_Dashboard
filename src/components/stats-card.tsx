"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";
import { BentoCard } from "./bento-card";
import { Course } from "@/lib/types";

interface StatsCardProps {
  courses: Course[];
}

export function StatsCard({ courses }: StatsCardProps) {
  const [totalCount, setTotalCount] = useState(0);
  const [avgProgress, setAvgProgress] = useState(0);
  const [bestProgress, setBestProgress] = useState(0);

  // Derive target stats from Supabase data
  const targetTotal = courses.length;
  const targetAvg =
    targetTotal > 0
      ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / targetTotal)
      : 0;
  const targetBest = targetTotal > 0 ? Math.max(...courses.map((c) => c.progress)) : 0;

  // Animate values sequentially on mount
  useEffect(() => {
    const tTotal = animate(0, targetTotal, {
      duration: 1.2,
      delay: 0.1,
      ease: "easeOut",
      onUpdate: (v) => setTotalCount(Math.round(v)),
    });
    const tAvg = animate(0, targetAvg, {
      duration: 1.2,
      delay: 0.2,
      ease: "easeOut",
      onUpdate: (v) => setAvgProgress(Math.round(v)),
    });
    const tBest = animate(0, targetBest, {
      duration: 1.2,
      delay: 0.3,
      ease: "easeOut",
      onUpdate: (v) => setBestProgress(Math.round(v)),
    });
    return () => {
      tTotal.stop();
      tAvg.stop();
      tBest.stop();
    };
  }, [targetTotal, targetAvg, targetBest]);

  const stats = [
    { label: "Total Courses", value: String(totalCount) },
    { label: "Avg Progress", value: `${avgProgress}%` },
    { label: "Best Course", value: `${bestProgress}%` },
  ];

  return (
    <BentoCard className="flex flex-col justify-center">
      <h3 className="font-semibold text-lg text-foreground mb-6">Quick Stats</h3>
      <div className="space-y-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex justify-between items-center border-b border-border/40 pb-4 last:border-0 last:pb-0"
          >
            <span className="text-sm text-foreground-muted">{stat.label}</span>
            <span className="font-bold text-foreground bg-surface-hover px-3 py-1 rounded-lg text-sm tabular-nums">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
