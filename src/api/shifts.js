import apiClient from './auth';

/**
 * API для работы со сменами
 */
export const shiftsAPI = {
  /**
   * Получить все смены
   * @returns {Promise<Array>}
   */
  getAll: async () => {
    const response = await apiClient.get('/shifts');
    return response.data;
  },

  /**
   * Получить смену по ID
   * @param {number} id - ID смены
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await apiClient.get(`/shifts/${id}`);
    return response.data;
  },

  /**
   * Создать новую смену
   * @param {Object} shiftData - Данные смены
   * @returns {Promise<Object>}
   */
  create: async (shiftData) => {
    const response = await apiClient.post('/shifts', shiftData);
    return response.data;
  },

  /**
   * Обновить смену
   * @param {number} id - ID смены
   * @param {Object} shiftData - Данные смены
   * @returns {Promise<Object>}
   */
  update: async (id, shiftData) => {
    const response = await apiClient.put(`/shifts/${id}`, shiftData);
    return response.data;
  },

  /**
   * Удалить смену
   * @param {number} id - ID смены
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    await apiClient.delete(`/shifts/${id}`);
  },
};
