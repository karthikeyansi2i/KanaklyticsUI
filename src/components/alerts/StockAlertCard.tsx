import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface StockAlert {
  productId: number;
  productName: string;
  warehouseName: string;
  stockLevel: number;
}

export default function StockAlertCard({ alert }: { alert: StockAlert }) {
  return (
    <Card className="border-warning bg-warning/10">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold text-warning-800 flex-1">
          {alert.productName}
        </CardTitle>
        <Badge variant="destructive">Low Stock</Badge>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm">Warehouse: <span className="font-bold">{alert.warehouseName}</span></div>
        <div className="text-sm">Stock Level: <span className="font-bold">{alert.stockLevel}</span></div>
      </CardContent>
    </Card>
  );
}
