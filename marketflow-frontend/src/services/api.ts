import axios from 'axios';

// Usamos el proxy configurado en Vite para evitar problemas de CORS en desarrollo
const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token en cada request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores globales (ej: 401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      console.error('Network Error: Asegúrate de que el backend esté corriendo y accesible.');
    }
    
    if (error.response?.status === 401) {
      // Disparar evento para que AuthEventHandler (en App.tsx) haga el soft-logout y redirect
      window.dispatchEvent(new Event('app:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
