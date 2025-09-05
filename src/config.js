// src/config.js
const API_DOMAIN = import.meta.env.VITE_API_DOMAIN || 'http://localhost';
const API_PORT = import.meta.env.VITE_API_PORT ? `:${import.meta.env.VITE_API_PORT}` : ':5600';

export const API_BASE_URL = `http://192.168.0.166:8080`;
