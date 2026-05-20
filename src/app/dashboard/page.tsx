
import DashboardCard from "@/components/dashboard/DashboardCard";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-5xl font-bold text-white">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">
        <DashboardCard
          title="Productivity Score"
          value="82%"
        />

        <DashboardCard
          title="Goals Completed"
          value="12"
        />

        <DashboardCard
          title="Mood Level"
          value="Happy"
        />

        <DashboardCard
          title="Focus Hours"
          value="6.5h"
        />
      </div>
    </div>
  );
}