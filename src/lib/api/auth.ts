// Authentication API utilities
import axios from 'axios';

const API_BASE = `${import.meta.env.VITE_API_BASE}/auth`;

export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}

export async function login(data: LoginDto) {
  const res = await axios.post(`${API_BASE}/login`, data, { withCredentials: true });
  return res.data;
}

export async function register(data: RegisterDto) {
  const res = await axios.post(`${API_BASE}/register`, data, { withCredentials: true });
  return res.data;
}

export async function logout(token: string) {
  const res = await axios.post(`${API_BASE}/logout`, token, {
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
  });
  return res.data;
}
