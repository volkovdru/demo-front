import { useState, useMemo, useCallback, useEffect } from 'react';

/**
 * Хук для управления видимостью колонок
 * @param {Array} columns - Массив колонок
 * @returns {Object} Объект с видимыми колонками и методами управления
 */
export const useColumnVisibility = (columns) => {
  // Дефолтное состояние: все колонки видимы
  const defaultVisibility = useMemo(() => {
    const initial = {};
    columns.forEach((col) => {
      initial[col] = true;
    });
    return initial;
  }, [columns]);

  // Инициализируем состояние: все колонки видимы по умолчанию
  const [columnVisibility, setColumnVisibility] = useState(() => {
    const initial = {};
    columns.forEach((col) => {
      initial[col] = true;
    });
    return initial;
  });

  // Синхронизируем состояние при изменении колонок
  useEffect(() => {
    setColumnVisibility((prev) => {
      const updated = { ...prev };
      let hasChanges = false;

      // Добавляем новые колонки как видимые (по умолчанию)
      columns.forEach((col) => {
        if (updated[col] === undefined) {
          updated[col] = defaultVisibility[col] ?? true;
          hasChanges = true;
        }
      });

      // Удаляем несуществующие колонки
      Object.keys(updated).forEach((col) => {
        if (!columns.includes(col)) {
          delete updated[col];
          hasChanges = true;
        }
      });

      return hasChanges ? updated : prev;
    });
  }, [columns, defaultVisibility]);

  // Видимые колонки
  const visibleColumns = useMemo(() => {
    return columns.filter((col) => columnVisibility[col] !== false);
  }, [columns, columnVisibility]);

  // Переключение видимости колонки
  const toggleColumn = useCallback((columnKey) => {
    setColumnVisibility((prev) => ({
      ...prev,
      [columnKey]: !prev[columnKey],
    }));
  }, []);

  // Сброс всех колонок к дефолтным значениям
  const resetColumns = useCallback(() => {
    setColumnVisibility({ ...defaultVisibility });
  }, [defaultVisibility]);

  // Проверка видимости колонки
  const isColumnVisible = useCallback((columnKey) => {
    return columnVisibility[columnKey] !== false;
  }, [columnVisibility]);

  // Проверка, изменены ли настройки по сравнению с дефолтными
  const isSettingsChanged = useMemo(() => {
    return columns.some((col) => {
      const current = columnVisibility[col] !== false;
      const defaultVal = defaultVisibility[col] !== false;
      return current !== defaultVal;
    });
  }, [columns, columnVisibility, defaultVisibility]);

  // Проверка, скрыты ли все колонки
  const allColumnsHidden = useMemo(() => {
    return columns.length > 0 && visibleColumns.length === 0;
  }, [columns.length, visibleColumns.length]);

  return {
    visibleColumns,
    columnVisibility,
    toggleColumn,
    resetColumns,
    isColumnVisible,
    isSettingsChanged,
    defaultVisibility,
    allColumnsHidden,
  };
};
