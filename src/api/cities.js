import apiClient from './auth';

/**
 * API для работы с городами
 */
export const citiesAPI = {
  /**
   * Получить все города
   * @returns {Promise<Array<{id: number, name: string, gmtTimezone: string}>>}
   */
  getAll: async () => {
    const response = await apiClient.get('/cities');
    return response.data;
  },

  /**
   * Получить город по ID
   * @param {number} id - ID города
   * @returns {Promise<{id: number, name: string, gmtTimezone: string}>}
   */
  getById: async (id) => {
    const response = await apiClient.get(`/cities/${id}`);
    return response.data;
  },

  /**
   * Создать новый город
   * @param {{name: string, gmtTimezone: string}} cityData - Данные города
   * @returns {Promise<{id: number, name: string, gmtTimezone: string}>}
   */
  create: async (cityData) => {
    const response = await apiClient.post('/cities', cityData);
    return response.data;
  },

  /**
   * Обновить город
   * @param {number} id - ID города
   * @param {{name: string, gmtTimezone: string}} cityData - Данные города
   * @returns {Promise<{id: number, name: string, gmtTimezone: string}>}
   */
  update: async (id, cityData) => {
    const response = await apiClient.put(`/cities/${id}`, cityData);
    return response.data;
  },

  /**
   * Удалить город
   * @param {number} id - ID города
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    await apiClient.delete(`/cities/${id}`);
  },
};
