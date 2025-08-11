// Products & Suppliers API utilities
import axios from 'axios';


const API_BASE = `${import.meta.env.VITE_API_BASE}/products`;
const SUPPLIER_API_BASE = import.meta.env.VITE_SUPPLIER_API_BASE;

export interface ProductDto {
  productId?: number;
  name: string;
  category?: string;
  description?: string;
  sku?: string;
  price?: number;
  createdAt?: string;
}

export interface SupplierDto {
  supplierId: number;
  name: string;
  contactEmail?: string;
  phoneNumber?: string;
  purchaseOrders?: any;
}

export async function getProducts() {
  const res = await axios.get(API_BASE, { withCredentials: true });
  return res.data;
}

export async function getSuppliers() {
  const res = await axios.get(SUPPLIER_API_BASE, { withCredentials: true });
  return res.data;
}

export async function getProduct(id: number) {
  const res = await axios.get(`${API_BASE}/${id}`, { withCredentials: true });
  return res.data;
}

export async function createProduct(data: ProductDto) {
  const res = await axios.post(API_BASE, data, { withCredentials: true });
  return res.data;
}

export async function updateProduct(id: number, data: ProductDto) {
  const res = await axios.put(`${API_BASE}/${id}`, data, { withCredentials: true });
  return res.data;
}

export async function deleteProduct(id: number) {
  const res = await axios.delete(`${API_BASE}/${id}`, { withCredentials: true });
  return res.data;
}
