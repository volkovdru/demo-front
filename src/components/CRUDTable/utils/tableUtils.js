/**
 * Утилиты для работы с таблицей
 */

/**
 * Извлекает массив элементов из данных
 * @param {Array|Object} data - Данные таблицы (массив или объект с property structure)
 * @returns {Array} Массив элементов
 */
export const extractItems = (data) => {
  return Array.isArray(data) ? data : (data?.structure || []);
};

/**
 * Определяет структуру колонок на основе первого элемента
 * @param {Array} items - Массив элементов
 * @returns {Array} Массив ключей колонок
 */
export const getColumnsFromItems = (items) => {
  if (!items || items.length === 0) return [];
  const firstItem = items[0];
  return Object.keys(firstItem);
};

/**
 * Вычисляет размер колонки для Grid системы Material-UI (12 колонок)
 * @param {number} columnsCount - Количество колонок
 * @returns {number} Размер колонки (от 1 до 12)
 */
export const calculateColumnSize = (columnsCount) => {
  if (columnsCount === 0) return 12;
  return 12 / columnsCount;
};
