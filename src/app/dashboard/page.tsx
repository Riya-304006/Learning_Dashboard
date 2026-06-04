import { supabase } from "@/lib/supabase";
import { CourseGrid } from "@/components/course-grid";
import { Course } from "@/lib/types";

// Ensure this page is dynamically rendered if data updates frequently,
// or leave as default for standard caching behavior.
export const revalidate = 0;

export default async function DashboardPage() {
  // Fetch courses directly from Supabase in the Server Component
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Failed to load courses");
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          <p className="text-foreground-muted">Track your progress and activity.</p>
        </div>
      </header>
      
      {/* Pass the fetched data to the Client Component for animation */}
      <CourseGrid courses={courses as Course[]} />
    </div>
  );
}
