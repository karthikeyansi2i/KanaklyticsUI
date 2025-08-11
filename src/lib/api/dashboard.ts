// Dashboard API utilities
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_DASHBOARD;

export interface DashboardStats {
  totalProducts: number;
  lowStockItems: number;
  totalValue: number;
  pendingOrders: number;
  inventoryOverview: {
    instock: number;
    lowstock: number;
    outofstock: number;
  };
}

export async function getDashboardStats() {
  const res = await axios.get(`${API_BASE}/dashboard`, { withCredentials: true });
  return res.data as DashboardStats;
}

export async function getRecentActivity() {
  const res = await axios.get(`${API_BASE}/recent-activity`, { withCredentials: true });
  return res.data as any[];
}
