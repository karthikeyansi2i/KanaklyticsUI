import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Package, AlertTriangle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getWarehouses, WarehouseDto } from "@/lib/api/warehouses";

const Inventory = () => {
  const { data, isLoading, isError } = useQuery<WarehouseDto[]>({
    queryKey: ["warehouses"],
    queryFn: getWarehouses,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <p className="text-muted-foreground">
          Track stock levels across all warehouse locations
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div className="col-span-full text-center p-4">Loading warehouses...</div>
        ) : isError ? (
          <div className="col-span-full text-center p-4 text-red-500">Failed to load warehouses.</div>
        ) : (
          (data || []).map((warehouse) => (
            <Card key={warehouse.warehouseId}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">{warehouse.name}</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">{warehouse.location}</p>
                  {/* TODO: Fetch and display totalProducts, lowStockItems, capacity from inventory API */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-primary" />
                      <span className="text-sm">Total Products</span>
                    </div>
                    <span className="font-semibold">{warehouse.totalCount ?? '-'}</span>
                  </div>
                  {/* <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <span className="text-sm">Low Stock</span>
                    </div>
                    <Badge variant="secondary">-</Badge>
                  </div> */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Capacity</span>
                    <Badge variant="outline">{warehouse.capacity}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Inventory;