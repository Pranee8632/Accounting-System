// src/api/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_SERVER,
  withCredentials: true, // If you're using cookies
});

export default api;
