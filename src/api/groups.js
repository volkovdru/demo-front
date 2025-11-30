import apiClient from './auth';

/**
 * API для работы с группами
 */
export const groupsAPI = {
  /**
   * Получить все группы
   * @returns {Promise<Array>}
   */
  getAll: async () => {
    const response = await apiClient.get('/groups');
    return response.data;
  },

  /**
   * Получить группу по ID
   * @param {number} id - ID группы
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await apiClient.get(`/groups/${id}`);
    return response.data;
  },

  /**
   * Создать новую группу
   * @param {Object} groupData - Данные группы
   * @returns {Promise<Object>}
   */
  create: async (groupData) => {
    const response = await apiClient.post('/groups', groupData);
    return response.data;
  },

  /**
   * Обновить группу
   * @param {number} id - ID группы
   * @param {Object} groupData - Данные группы
   * @returns {Promise<Object>}
   */
  update: async (id, groupData) => {
    const response = await apiClient.put(`/groups/${id}`, groupData);
    return response.data;
  },

  /**
   * Удалить группу
   * @param {number} id - ID группы
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    await apiClient.delete(`/groups/${id}`);
  },

  /**
   * Поиск групп
   * @param {string} query - Поисковый запрос
   * @returns {Promise<Array>}
   */
  search: async (query) => {
    const response = await apiClient.get(`/groups/search?query=${encodeURIComponent(query)}`);
    return response.data;
  },
};
