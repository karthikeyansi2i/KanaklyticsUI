import { useQuery } from "@tanstack/react-query";
import { getStockValuation, getInventoryTrends } from "@/lib/api/reports";

const Reports = () => {
  const { data: stockVal, isLoading: loadingStock } = useQuery({
    queryKey: ["stockValuation"],
    queryFn: getStockValuation,
  });
  const { data: trends, isLoading: loadingTrends } = useQuery({
    queryKey: ["inventoryTrends"],
    queryFn: getInventoryTrends,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
      <div>
        <h2 className="text-xl font-semibold mb-2">Stock Valuation</h2>
        {loadingStock ? (
          <div>Loading...</div>
        ) : (
          <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">{JSON.stringify(stockVal, null, 2)}</pre>
        )}
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Inventory Trends</h2>
        {loadingTrends ? (
          <div>Loading...</div>
        ) : (
          <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">{JSON.stringify(trends, null, 2)}</pre>
        )}
      </div>
    </div>
  );
};

export default Reports;
