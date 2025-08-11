import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getRecentActivity } from "@/lib/api/dashboard";

const getBadgeVariant = (type: string) => {
  switch (type) {
    case "stock_in":
      return "default";
    case "alert":
      return "destructive";
    case "order":
      return "secondary";
    case "product":
      return "outline";
    case "adjustment":
      return "secondary";
    default:
      return "default";
  }
};

export const RecentActivity = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["recentActivity"],
    queryFn: getRecentActivity,
  });

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center p-4">Loading activity...</div>
        ) : isError ? (
          <div className="text-center p-4 text-red-500">Failed to load activity.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground">Type</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground">Main</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground">Sub</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {(data || []).map((activity: any, idx: number) => {
                  let badge = activity.type;
                  let main = "";
                  let sub = "";
                  if (activity.type === "Inventory") {
                    badge = "Inventory";
                    main = `Product ID: ${activity.productId}`;
                    sub = `Warehouse ID: ${activity.warehouseId}`;
                  } else if (activity.type === "Product") {
                    badge = "Product";
                    main = activity.name;
                    sub = `ID: ${activity.id}`;
                  } else if (activity.type === "User") {
                    badge = "User";
                    main = activity.username;
                    sub = `ID: ${activity.id}`;
                  } else if (activity.type === "PurchaseOrder") {
                    badge = "Purchase";
                    main = `Order ID: ${activity.id}`;
                    sub = `Status: ${activity.status}`;
                  }
                  return (
                    <tr key={activity.id || idx}>
                      <td className="px-4 py-2">
                        <Badge variant={getBadgeVariant(activity.type)}>{badge}</Badge>
                      </td>
                      <td className="px-4 py-2 text-sm font-medium">{main}</td>
                      <td className="px-4 py-2 text-xs text-muted-foreground">{sub}</td>
                      <td className="px-4 py-2 text-xs text-muted-foreground">
                        {activity.date ? new Date(activity.date).toLocaleString() : ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};