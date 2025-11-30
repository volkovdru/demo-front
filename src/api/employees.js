import apiClient from './auth';

/**
 * API для работы с сотрудниками
 */
export const employeesAPI = {
  /**
   * Получить всех сотрудников
   * @returns {Promise<Array>}
   */
  getAll: async () => {
    const response = await apiClient.get('/employees');
    return response.data;
  },

  /**
   * Получить сотрудника по ID
   * @param {number} id - ID сотрудника
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await apiClient.get(`/employees/${id}`);
    return response.data;
  },

  /**
   * Создать нового сотрудника
   * @param {Object} employeeData - Данные сотрудника
   * @returns {Promise<Object>}
   */
  create: async (employeeData) => {
    const response = await apiClient.post('/employees', employeeData);
    return response.data;
  },

  /**
   * Обновить сотрудника
   * @param {number} id - ID сотрудника
   * @param {Object} employeeData - Данные сотрудника
   * @returns {Promise<Object>}
   */
  update: async (id, employeeData) => {
    const response = await apiClient.put(`/employees/${id}`, employeeData);
    return response.data;
  },

  /**
   * Удалить сотрудника
   * @param {number} id - ID сотрудника
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    await apiClient.delete(`/employees/${id}`);
  },

  /**
   * Поиск сотрудников
   * @param {string} query - Поисковый запрос
   * @returns {Promise<Array>}
   */
  search: async (query) => {
    const response = await apiClient.get(`/employees/search?query=${encodeURIComponent(query)}`);
    return response.data;
  },
};
