const TOKEN_KEY = 'auth_token';

export const storage = {
  // Сохранение токена
  setToken: (token) => {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
      console.error('Ошибка сохранения токена:', error);
    }
  },

  // Получение токена
  getToken: () => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
      console.error('Ошибка получения токена:', error);
      return null;
    }
  },

  // Удаление токена
  removeToken: () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
      console.error('Ошибка удаления токена:', error);
    }
  },

  // Проверка наличия токена
  hasToken: () => {
    return !!storage.getToken();
  }
};

