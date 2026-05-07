
import dynamic from "next/dynamic";
import { Suspense } from "react";

const Dashboard = dynamic(
  () => import("@/components/sellerwix/Dashboard/AllStoresEmptyState"),
  { 
    loading: () => (
      <div className="p-8 min-h-screen bg-slate-50">
        <DashboardSkeleton />
      </div>
    ),
    ssr: true,
  }
);

// Loading skeleton
function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="h-12 bg-slate-200 rounded-lg w-1/3"></div>
      
      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-slate-200 rounded-lg"></div>
        ))}
      </div>
      
      {/* Content skeleton */}
      <div className="h-64 bg-slate-200 rounded-lg"></div>
    </div>
  );
}

const AllStoresPage = () => {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <div className="p-8 min-h-screen bg-slate-50">
        <Dashboard />
      </div>
    </Suspense>
  );
};

export default AllStoresPage;
