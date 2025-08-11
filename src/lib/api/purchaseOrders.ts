// Purchase Orders API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/purchase-orders`;

export interface PurchaseOrderItemDto {
  purchaseOrderItemId?: number;
  productId: number;
  quantity: number;
}

export interface PurchaseOrderDto {
  purchaseOrderId?: number;
  supplierId: number;
  orderDate?: string;
  status?: string;
  items?: PurchaseOrderItemDto[];
}

export async function createPurchaseOrder(data: PurchaseOrderDto) {
  const res = await axios.post(API_BASE, data, { withCredentials: true });
  return res.data;
}

export async function getPurchaseOrder(id: number) {
  const res = await axios.get(`${API_BASE}/${id}`, { withCredentials: true });
  return res.data;
}
