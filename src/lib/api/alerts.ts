// Stock Alerts API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/alerts`;

export async function getAlerts() {
  const res = await axios.get(API_BASE, { withCredentials: true });
  return res.data;
}
