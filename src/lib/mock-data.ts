import { Course, ActivityData, Stat } from "./types";

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code2",
  },
  {
    id: "2",
    title: "Machine Learning Fundamentals",
    progress: 42,
    icon_name: "Brain",
  },
  {
    id: "3",
    title: "Data Structures & Algorithms",
    progress: 90,
    icon_name: "Binary",
  },
];

// Deterministic activity data for the last 60 days to avoid hydration errors
export const mockActivity: ActivityData[] = Array.from({ length: 60 }).map((_, i) => {
  // Use a fixed date reference
  const date = new Date("2026-05-30T12:00:00Z");
  date.setDate(date.getDate() - (59 - i));
  
  // Use a simple pseudo-random deterministic formula based on index
  const deterministicCount = (i * 13) % 5;
  
  return {
    date: date.toISOString().split("T")[0],
    count: deterministicCount,
  };
});

export const mockStats: Stat[] = [
  { label: "Total Courses", value: "12" },
  { label: "Hours Learned", value: "148" },
  { label: "Current Streak", value: "15 Days" },
];
