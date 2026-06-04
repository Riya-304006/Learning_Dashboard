"use client";

import { motion, Variants } from "framer-motion";
import { HeroCard } from "./hero-card";
import { CourseCard } from "./course-card";
import { ActivityCard, generateActivity } from "./activity-card";
import { StatsCard } from "./stats-card";
import { Course } from "@/lib/types";

// Realistic activity data generated once on the client
const activityData = generateActivity(84);

// Parent container staggers each child in sequence
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

// Each child fades in and slides up with spring physics
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

export function CourseGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* Hero — spans 2 cols on md+ */}
      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2">
        <HeroCard />
      </motion.div>

      {/* Quick Stats — derived from Supabase data */}
      <motion.div variants={itemVariants}>
        <StatsCard courses={courses} />
      </motion.div>

      {/* Course cards — one per Supabase row */}
      {courses.map((course) => (
        <motion.div key={course.id} variants={itemVariants}>
          <CourseCard course={course} />
        </motion.div>
      ))}

      {/* Activity heatmap */}
      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-3">
        <ActivityCard data={activityData} />
      </motion.div>
    </motion.div>
  );
}
