"use client";

import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { PlayCircle, Code2, Brain, Binary, Network } from "lucide-react";
import { BentoCard } from "./bento-card";
import { Course } from "@/lib/types";

// Simple icon map — easy to extend, easy to explain
const iconMap: Record<string, React.ElementType> = {
  Code2,
  Brain,
  Binary,
  Network,
};

export function CourseCard({ course }: { course: Course }) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const Icon = iconMap[course.icon_name] ?? Code2;

  // Animate the progress number smoothly on mount
  useEffect(() => {
    const controls = animate(0, course.progress, {
      duration: 1.5,
      delay: 0.2,
      ease: "easeOut",
      onUpdate: (value) => setDisplayProgress(Math.round(value)),
    });
    return () => controls.stop();
  }, [course.progress]);

  return (
    <BentoCard className="flex flex-col justify-between group">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-200">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <button
          className="text-foreground-muted hover:text-primary transition-colors duration-200 cursor-pointer"
          aria-label={`Resume ${course.title}`}
        >
          <PlayCircle className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg text-foreground leading-snug line-clamp-2">
          {course.title}
        </h3>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-foreground-muted">Progress</span>
            <span className="font-semibold text-foreground tabular-nums">{displayProgress}%</span>
          </div>

          {/* Track */}
          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-border/60">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
