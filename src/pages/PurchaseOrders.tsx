import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createPurchaseOrder,
  getPurchaseOrder,
  PurchaseOrderDto,
} from "@/lib/api/purchaseOrders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { getProducts } from "@/lib/api/products";
import { getSuppliers } from "@/lib/api/products";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

const PurchaseOrders = () => {
  // Fetch suppliers for dropdown
  const { data: suppliers, isLoading: suppliersLoading } = useQuery({
    queryKey: ["suppliers"],
    queryFn: getSuppliers,
  });
  // Fetch products for dropdown
  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  const [order, setOrder] = useState<PurchaseOrderDto>({
    purchaseOrderId: 0,
    supplierId: 0,
    orderDate: new Date().toISOString(),
    status: "Pending",
    items: [
      {
        purchaseOrderItemId: 0,
        productId: 0,
        quantity: 0,
      },
    ],
  });

  const [searchId, setSearchId] = useState("");
  const [searchOrderId, setSearchOrderId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"create" | "search">("create");

  const { data: searchedOrder, isLoading: isSearching, isError: isSearchError, refetch } =
    useQuery({
      queryKey: ["purchaseOrder", searchOrderId],
      queryFn: () => getPurchaseOrder(searchOrderId!),
      enabled: false,
    });

  const { toast } = useToast();
  const mutation = useMutation({
    mutationFn: createPurchaseOrder,
    onSuccess: () => {
      toast({
        className:
          "bg-green-500 text-white px-4 py-3 rounded-md shadow-lg border border-green-600",
        title: "✅ Purchase Order Created",
        description: "Your purchase order was successfully created.",
        duration: 10000,
      });
    },
    onError: () => {
      toast({
        className:
          "bg-red-500 text-white px-4 py-3 rounded-md shadow-lg border border-red-600",
        title: "❌ Failed to Create",
        description: "Something went wrong while creating the purchase order.",
        duration: 10000,
      });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleItemChange = (
    idx: number,
    field: string,
    value: string | number
  ) => {
    const items = order.items ? [...order.items] : [];
    items[idx] = { ...items[idx], [field]: value };
    setOrder({ ...order, items });
  };

  const handleAddItem = () => {
    setOrder({
      ...order,
      items: [
        ...(order.items || []),
        { purchaseOrderItemId: 0, productId: 0, quantity: 0 },
      ],
    });
  };

  const handleSearch = () => {
    if (searchId) {
      const id = Number(searchId);
      setSearchOrderId(id);
      setTimeout(() => {
        if (id) refetch();
      }, 0);
    }
  };

  return (
    <div className="space-y-6">
      <Toaster />
      <h1 className="text-3xl font-bold tracking-tight">Purchase Orders</h1>

      {/* Segmented Toggle */}
      <div className="inline-flex rounded-md shadow-sm border overflow-hidden">
        <button
          onClick={() => setActiveTab("create")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "create"
              ? "bg-primary text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Create
        </button>
        <button
          onClick={() => setActiveTab("search")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "search"
              ? "bg-primary text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Search
        </button>
      </div>

      {/* CREATE FORM */}
      {activeTab === "create" && (
        <div className="mt-6 p-4 border rounded bg-muted">
          <h2 className="text-xl font-semibold mb-2">Create Purchase Order</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Supplier</label>
              <Select
                value={order.supplierId ? String(order.supplierId) : ""}
                onValueChange={(value) => setOrder({ ...order, supplierId: Number(value) })}
                disabled={suppliersLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={suppliersLoading ? "Loading..." : "Select Supplier"} />
                </SelectTrigger>
                <SelectContent>
                  {(suppliers || []).map((supplier: any) => (
                    <SelectItem key={supplier.supplierId} value={String(supplier.supplierId)}>
                      {supplier.name} {supplier.contactEmail ? `(${supplier.contactEmail})` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Order Date</label>
              <Input
                type="datetime-local"
                name="orderDate"
                value={order.orderDate?.slice(0, 16)}
                onChange={(e) =>
                  setOrder({ ...order, orderDate: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <Input
                type="text"
                name="status"
                value={order.status}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-md font-semibold mb-2">Items</h3>
            {(order.items || []).map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2 mb-2">
                <Select
                  value={item.productId ? String(item.productId) : ""}
                  onValueChange={(value) => handleItemChange(idx, "productId", Number(value))}
                  disabled={productsLoading}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder={productsLoading ? "Loading..." : "Select Product"} />
                  </SelectTrigger>
                  <SelectContent>
                    {(products || []).map((product: any) => (
                      <SelectItem key={product.productId} value={String(product.productId)}>
                        {product.name} {product.sku ? `(${product.sku})` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(idx, "quantity", Number(e.target.value))}
                  className="w-32"
                />
              </div>
            ))}
            <Button
              variant="secondary"
              size="sm"
              onClick={handleAddItem}
              className="mt-2"
            >
              Add Item
            </Button>
          </div>

          <div className="flex justify-end mt-6">
            <Button
              onClick={() => mutation.mutate(order)}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Creating..." : "Create Purchase Order"}
            </Button>
          </div>
        </div>
      )}

      {/* SEARCH FORM */}
      {activeTab === "search" && (
        <div className="mt-6 p-4 border rounded bg-muted">
          <h2 className="text-xl font-semibold mb-4">Search Purchase Order</h2>
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              placeholder="Enter Purchase Order ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-48"
            />
            <Button
              variant="outline"
              onClick={handleSearch}
              disabled={!searchId || isSearching}
            >
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>

          {isSearching && <div className="mt-6">Searching...</div>}
          {isSearchError && (
            <div className="mt-6 text-red-500">
              Failed to fetch purchase order.
            </div>
          )}
          {searchedOrder && (
            <div className="mt-6 p-4 border rounded bg-white">
              <h2 className="text-xl font-semibold mb-2">
                Purchase Order Details
              </h2>
              <div className="mb-2">
                Purchase Order ID:{" "}
                <span className="font-bold">
                  {searchedOrder.purchaseOrderId}
                </span>
              </div>
              <div className="mb-2">
                Supplier ID:{" "}
                <span className="font-bold">{searchedOrder.supplierId}</span>
              </div>
              <div className="mb-2">
                Order Date:{" "}
                <span className="font-bold">{searchedOrder.orderDate}</span>
              </div>
              <div className="mb-2">
                Status:{" "}
                <span className="font-bold">{searchedOrder.status}</span>
              </div>
              <div className="mb-2">Items:</div>
              <ul className="list-disc ml-6">
                {(searchedOrder.items || []).map((item: any, idx: number) => (
                  <li key={item.purchaseOrderItemId || idx}>
                    Product ID:{" "}
                    <span className="font-bold">{item.productId}</span>,
                    Quantity:{" "}
                    <span className="font-bold">{item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PurchaseOrders;