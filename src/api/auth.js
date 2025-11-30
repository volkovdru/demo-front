import axios from 'axios';
import { storage } from '../utils/storage';

// Используем относительный путь, чтобы запросы шли через Vite прокси
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Создаем экземпляр axios с базовыми настройками
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor для добавления токена к запросам
apiClient.interceptors.request.use(
  (config) => {
    const token = storage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor для обработки ответов и ошибок
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Обработка ошибки 401 (Unauthorized)
    if (error.response?.status === 401) {
      // Удаляем токен и вызываем событие для logout
      storage.removeToken();
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  // Регистрация
  signup: async (userData) => {
    const response = await apiClient.post('/auth/signup', userData);
    return response.data;
  },

  // Вход
  signin: async (credentials) => {
    const response = await apiClient.post('/auth/signin', credentials);
    return response.data;
  },

  // Получение профиля текущего пользователя
  getProfile: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },
};

export default apiClient;

