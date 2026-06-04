import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BentoCard } from "./bento-card";
import { ActivityData } from "@/lib/types";
import { cn } from "@/lib/utils";

// More realistic activity distribution: weekday-weighted with lower weekend counts
export function generateActivity(days = 84): ActivityData[] {
  return Array.from({ length: days }).map((_, i) => {
    const date = new Date("2026-05-30T12:00:00Z");
    date.setDate(date.getDate() - (days - 1 - i));
    
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Deterministic seed for realistic variations
    const seed = (i * 17 + 7) % 100;
    let count = 0;
    
    if (isWeekend) {
      // 15% chance of light activity on weekends
      if (seed < 12) count = 1;
      else if (seed < 18) count = 2;
    } else {
      // Weekdays: 70% chance of active contributions
      if (seed < 30) count = 0;
      else if (seed < 58) count = 1;
      else if (seed < 80) count = 2;
      else if (seed < 92) count = 3;
      else count = 4;
    }
    
    return {
      date: date.toISOString().split("T")[0],
      count,
    };
  });
}

interface TooltipState {
  x: number;
  y: number;
  date: string;
  count: number;
} 

export function ActivityCard({ data }: { data: ActivityData[] }) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const getIntensityClass = (count: number) => {
    if (count === 0) return "bg-background border-border/40";
    if (count === 1) return "bg-primary/20 border-primary/30";
    if (count === 2) return "bg-primary/40 border-primary/50";
    if (count === 3) return "bg-primary/65 border-primary/70";
    return "bg-primary border-primary";
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, day: ActivityData) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parent = e.currentTarget.closest("[data-activity-grid]")?.getBoundingClientRect();
    setTooltip({
      x: rect.left - (parent?.left ?? 0) + rect.width / 2,
      y: rect.top - (parent?.top ?? 0),
      date: formatDate(day.date),
      count: day.count,
    });
  };

  return (
    <BentoCard className="md:col-span-2 flex flex-col justify-between">
      <div className="mb-5">
        <h3 className="font-semibold text-lg text-foreground">Learning Activity</h3>
        <p className="text-sm text-foreground-muted">Your contributions over the last 84 days</p>
      </div>

      {/* Grid with tooltip anchor */}
      <div className="relative flex-1 flex items-end" data-activity-grid>
        <div className="flex gap-1 flex-wrap">
          {data.map((day, i) => (
            <div
              key={i}
              onMouseEnter={(e) => handleMouseEnter(e, day)}
              onMouseLeave={() => setTooltip(null)}
              className={cn(
                "w-3 h-3 md:w-3.5 md:h-3.5 rounded-sm border cursor-default",
                "transition-all duration-150 hover:scale-125 hover:border-white/40",
                getIntensityClass(day.count)
              )}
            />
          ))}
        </div>

        {/* Tooltip with smooth enter/exit animations */}
        <AnimatePresence>
          {tooltip && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="pointer-events-none absolute z-20 px-2.5 py-1.5 rounded-lg bg-surface-hover border border-border text-xs text-foreground shadow-lg whitespace-nowrap"
              style={{ left: tooltip.x, top: tooltip.y - 42, transform: "translateX(-50%)" }}
            >
              <span className="font-semibold text-foreground">
                {tooltip.count} {tooltip.count === 1 ? "activity" : "activities"}
              </span>
              <span className="text-foreground-muted ml-1">· {tooltip.date}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-foreground-muted select-none">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((v) => (
          <div key={v} className={cn("w-3 h-3 rounded-sm border", getIntensityClass(v))} />
        ))}
        <span>More</span>
      </div>
    </BentoCard>
  );
}
