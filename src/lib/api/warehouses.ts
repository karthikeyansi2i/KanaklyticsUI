// Warehouses API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/warehouses`;

export interface WarehouseDto {
  warehouseId: number;
  name: string;
  location?: string;
  totalCount?: number;
  capacity?: number;
}

export async function getWarehouses() {
  const res = await axios.get(API_BASE, { withCredentials: true });
  return res.data;
}
