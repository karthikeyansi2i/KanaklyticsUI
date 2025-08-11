// Inventory API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/inventory`;

export interface InventoryDto {
  inventoryId?: number;
  productId: number;
  warehouseId?: number;
  quantity: number;
  lastUpdated?: string;
}

export async function getInventory(productId: number) {
  const res = await axios.get(`${API_BASE}/${productId}`, { withCredentials: true });
  return res.data;
}

export async function updateInventory(data: InventoryDto) {
  const res = await axios.put(`${API_BASE}/update`, data, { withCredentials: true });
  return res.data;
}
