import apiClient from './auth';

/**
 * API для работы с посещаемостью
 */
export const attendanceAPI = {
  /**
   * Получить все записи посещаемости
   * @returns {Promise<Array>}
   */
  getAll: async () => {
    const response = await apiClient.get('/attendance');
    return response.data;
  },

  /**
   * Получить запись посещаемости по ID
   * @param {number} id - ID записи
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await apiClient.get(`/attendance/${id}`);
    return response.data;
  },

  /**
   * Создать новую запись посещаемости
   * @param {Object} attendanceData - Данные посещаемости
   * @returns {Promise<Object>}
   */
  create: async (attendanceData) => {
    const response = await apiClient.post('/attendance', attendanceData);
    return response.data;
  },

  /**
   * Обновить запись посещаемости
   * @param {number} id - ID записи
   * @param {Object} attendanceData - Данные посещаемости
   * @returns {Promise<Object>}
   */
  update: async (id, attendanceData) => {
    const response = await apiClient.put(`/attendance/${id}`, attendanceData);
    return response.data;
  },

  /**
   * Удалить запись посещаемости
   * @param {number} id - ID записи
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    await apiClient.delete(`/attendance/${id}`);
  },

  /**
   * Получить посещаемость по дате
   * @param {string} date - Дата в формате YYYY-MM-DD
   * @returns {Promise<Array>}
   */
  getByDate: async (date) => {
    const response = await apiClient.get(`/attendance/date/${date}`);
    return response.data;
  },

  /**
   * Получить посещаемость по ID сотрудника
   * @param {number} employeeId - ID сотрудника
   * @returns {Promise<Array>}
   */
  getByEmployeeId: async (employeeId) => {
    const response = await apiClient.get(`/attendance/employee/${employeeId}`);
    return response.data;
  },

  /**
   * Получить посещаемость по ID сотрудника и диапазону дат
   * @param {number} employeeId - ID сотрудника
   * @param {string} startDate - Начальная дата в формате YYYY-MM-DD
   * @param {string} endDate - Конечная дата в формате YYYY-MM-DD
   * @returns {Promise<Array>}
   */
  getByEmployeeIdAndDateRange: async (employeeId, startDate, endDate) => {
    const response = await apiClient.get(`/attendance/employee/${employeeId}/range`, {
      params: { startDate, endDate }
    });
    return response.data;
  },

  /**
   * Получить посещаемость по диапазону дат
   * @param {string} startDate - Начальная дата в формате YYYY-MM-DD
   * @param {string} endDate - Конечная дата в формате YYYY-MM-DD
   * @returns {Promise<Array>}
   */
  getByDateRange: async (startDate, endDate) => {
    const response = await apiClient.get('/attendance/range', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  /**
   * Получить посещаемость по ID сотрудника и дате
   * @param {number} employeeId - ID сотрудника
   * @param {string} date - Дата в формате YYYY-MM-DD
   * @returns {Promise<Object|null>}
   */
  getByEmployeeIdAndDate: async (employeeId, date) => {
    try {
      const response = await apiClient.get(`/attendance/employee/${employeeId}/date/${date}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },
};

