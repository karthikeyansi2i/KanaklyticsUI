import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/lib/api/dashboard";

export const InventoryChart = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getDashboardStats,
  });

  // Prepare chart data from API response
  const chartData = data?.inventoryOverview
    ? [
        {
          name: "Inventory",
          instock: data.inventoryOverview.instock,
          lowstock: data.inventoryOverview.lowstock,
          outofstock: data.inventoryOverview.outofstock,
        },
      ]
    : [];

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Inventory Overview</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center p-4">Loading chart...</div>
        ) : isError ? (
          <div className="text-center p-4 text-red-500">Failed to load chart.</div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="instock" fill="hsl(var(--chart-1))" name="In Stock" />
              <Bar dataKey="lowstock" fill="hsl(var(--chart-3))" name="Low Stock" />
              <Bar dataKey="outofstock" fill="hsl(var(--chart-5))" name="Out of Stock" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};