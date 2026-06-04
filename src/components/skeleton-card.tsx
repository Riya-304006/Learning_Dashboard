import { BentoCard } from "./bento-card";

export function SkeletonCard() {
  return (
    <BentoCard className="flex flex-col justify-between animate-pulse">
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 bg-border rounded-xl" />
        <div className="w-6 h-6 bg-border rounded-full" />
      </div>

      <div className="space-y-4 w-full">
        <div className="h-6 bg-border rounded w-3/4" />
        
        <div className="space-y-2 mt-4">
          <div className="flex justify-between text-sm">
            <div className="h-4 bg-border rounded w-16" />
            <div className="h-4 bg-border rounded w-8" />
          </div>
          <div className="h-2 w-full bg-border rounded-full" />
        </div>
      </div>
    </BentoCard>
  );
}
