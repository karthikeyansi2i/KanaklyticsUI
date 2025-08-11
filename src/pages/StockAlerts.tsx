import { useQuery } from "@tanstack/react-query";
import { getAlerts } from "@/lib/api/alerts";
import StockAlertCard, { StockAlert } from "@/components/alerts/StockAlertCard";

const StockAlerts = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["alerts"],
    queryFn: getAlerts,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Stock Alerts</h1>
      {isLoading ? (
        <div>Loading alerts...</div>
      ) : isError ? (
        <div className="text-red-500">Failed to load alerts.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(data || [])
            .filter((alert: any) => typeof alert === 'object' && alert !== null && typeof alert.stockLevel === 'number' && alert.stockLevel <= 5)
            .map((alert: any, idx: number) => (
              <StockAlertCard key={alert.productId + '-' + idx} alert={alert as StockAlert} />
            ))}
        </div>
      )}
    </div>
  );
};

export default StockAlerts;
