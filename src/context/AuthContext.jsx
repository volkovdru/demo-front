import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Проверка аутентификации при загрузке
  useEffect(() => {
    checkAuth();
    
    // Обработка события неавторизованного доступа
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, []);

  // Проверка токена и загрузка данных пользователя
  const checkAuth = async () => {
    try {
      const savedToken = storage.getToken();
      if (savedToken) {
        setToken(savedToken);
        // Попытка загрузить профиль пользователя
        try {
          const userData = await authAPI.getProfile();
          setUser(userData);
          setIsAuthenticated(true);
        } catch (error) {
          // Если токен невалидный, удаляем его
          storage.removeToken();
          setToken(null);
          setIsAuthenticated(false);
        }
      }
    } catch (error) {
      console.error('Ошибка проверки аутентификации:', error);
      storage.removeToken();
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // Вход
  const login = async (credentials) => {
    try {
      const response = await authAPI.signin(credentials);
      const { token: newToken, ...userData } = response;
      
      // Сохраняем токен
      storage.setToken(newToken);
      setToken(newToken);
      setUser(userData);
      setIsAuthenticated(true);
      
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Ошибка входа. Проверьте учетные данные.';
      return { success: false, error: message };
    }
  };

  // Регистрация
  const signup = async (userData) => {
    try {
      await authAPI.signup(userData);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Ошибка регистрации. Попробуйте еще раз.';
      return { success: false, error: message };
    }
  };

  // Выход
  const logout = () => {
    storage.removeToken();
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

