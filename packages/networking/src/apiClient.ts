import axios from 'axios';
import { getAccessToken, refreshTokenIfNeeded } from '@acme/auth';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || process.env.EXPO_PUBLIC_API_URL,
});

api.interceptors.request.use(async (config) => {
  await refreshTokenIfNeeded();
  const token = await getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => Promise.reject(error),
);
