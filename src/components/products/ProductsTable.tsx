import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  createProduct, updateProduct, deleteProduct, getProducts, ProductDto
} from "@/lib/api/products";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProductFormState = {
  productId?: number;
  name: string;
  category: string;
  description: string;
  sku: string;
  price: string; // keep as string for inputs
};

export default function ProductsTable() {
  const queryClient = useQueryClient();

  // UI state
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Dialogs
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  // Delete tracking
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Forms
  const initialForm: ProductFormState = {
    name: "", category: "", description: "", sku: "", price: ""
  };
  const [form, setForm] = useState<ProductFormState>(initialForm);
  const [editForm, setEditForm] = useState<ProductFormState>(initialForm);

  // Queries
  const { data: products = [], isLoading, isError } = useQuery<ProductDto[]>({
    queryKey: ["products"],
    queryFn: getProducts
  });

  // Mutations
  const createMut = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setForm(initialForm);
      setOpenAdd(false);
      setError(null);
    },
    onError: () => setError("Failed to add product.")
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: number, data: ProductDto }) => updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setOpenEdit(false);
      setError(null);
    },
    onError: () => setError("Failed to update product.")
  });

  const deleteMut = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setOpenDelete(false);
      setError(null);
    },
    onError: () => setError("Failed to delete product.")
  });

  // Handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, setState: typeof setForm) => {
    setState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createMut.mutate({
      ...form,
      price: parseFloat(form.price) || 0
    });
  };

  const handleEditClick = (p: ProductDto) => {
    setEditForm({
      productId: p.productId,
      name: p.name ?? "",
      category: p.category ?? "",
      description: p.description ?? "",
      sku: p.sku ?? "",
      price: p.price?.toString() ?? ""
    });
    setError(null);
    setOpenEdit(true);
  };

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.productId) return;
    updateMut.mutate({
      id: editForm.productId,
      data: {
        ...editForm,
        price: parseFloat(editForm.price) || 0
      }
    });
  };

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setError(null);
    setOpenDelete(true);
  };

  const confirmDelete = () => {
    if (deleteId != null) {
      deleteMut.mutate(deleteId);
    }
  };

  // Filtering + Pagination
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle></CardTitle>
            <Button onClick={() => { setError(null); setOpenAdd(true); }}>
              <Plus className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </div>
          <div className="mt-4 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center p-4">Loading...</div>
          ) : isError ? (
            <div className="text-center p-4 text-red-500">Failed to load products.</div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.map(p => (
                    <TableRow key={p.productId}>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.sku}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell>₹{p.price?.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEditClick(p)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(p.productId)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-4 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                  >
                    Prev
                  </Button>
                  {[...Array(totalPages)].map((_, i) => (
                    <Button
                      key={i}
                      variant={page === i + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPage(i + 1)}
                    >
                      {i + 1}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmitAdd} className="space-y-4">
            {["Name", "Category", "Description", "SKU", "Price"].map(field => (
              <div key={field}>
                <Label>{field}</Label>
                <Input
                  name={field}
                  type={field === "Price" ? "number" : "text"}
                  step="0.01"
                  value={(form as any)[field]}
                  onChange={e => handleChange(e, setForm)}
                  required
                />
              </div>
            ))}
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <DialogFooter>
              <Button type="submit" disabled={createMut.isPending}>
                {createMut.isPending ? "Adding..." : "Add"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={openEdit} onOpenChange={setOpenEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmitEdit} className="space-y-4">
            {["Name", "Category", "Description", "SKU", "Price"].map(field => (
              <div key={field}>
                <Label>{field}</Label>
                <Input
                  name={field}
                  type={field === "Price" ? "number" : "text"}
                  step="0.01"
                  value={(editForm as any)[field]}
                  onChange={e => handleChange(e, setEditForm)}
                  required
                />
              </div>
            ))}
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <DialogFooter>
              <Button type="submit" disabled={updateMut.isPending}>
                {updateMut.isPending ? "Updating..." : "Update"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
          </DialogHeader>
          <div>Are you sure you want to delete this product?</div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenDelete(false)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleteMut.isPending}
            >
              {deleteMut.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}