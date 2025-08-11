// Reports API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/reports`;

export async function getStockValuation() {
  const res = await axios.get(`${API_BASE}/stock-valuation`, { withCredentials: true });
  return res.data;
}

export async function getInventoryTrends() {
  const res = await axios.get(`${API_BASE}/inventory-trends`, { withCredentials: true });
  return res.data;
}
