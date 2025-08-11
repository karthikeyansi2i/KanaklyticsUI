import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { InventoryChart } from "@/components/dashboard/InventoryChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your inventory management system
        </p>
      </div>
      
      <DashboardStats />
      
      <div className="grid gap-6 md:grid-cols-7">
        <InventoryChart />
        <RecentActivity />
      </div>
    </div>
  );
};

export default Dashboard;