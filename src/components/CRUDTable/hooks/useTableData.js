import { useMemo } from 'react';
import { extractItems, getColumnsFromItems } from '../utils/tableUtils';

/**
 * Хук для подготовки данных таблицы
 * @param {Array|Object} data - Данные таблицы
 * @returns {Object} Объект с подготовленными данными таблицы
 */
export const useTableData = (data) => {
  // Извлекаем массив элементов из данных
  const items = useMemo(() => extractItems(data), [data]);

  // Определяем структуру колонок динамически на основе первого элемента
  const columns = useMemo(() => getColumnsFromItems(items), [items]);

  // Проверяем, есть ли данные для отображения
  const hasData = useMemo(() => {
    return items && items.length > 0;
  }, [items]);

  return {
    items,
    columns,
    hasData,
  };
};
