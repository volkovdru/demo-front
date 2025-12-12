import React from 'react';
import CRUDTableHeader from './CRUDTableHeader/CRUDTableHeader';
import TableContainer from './TableContainer/TableContainer';
import TableBody from './TableBody/TableBody';
import EmptyState from './EmptyState/EmptyState';
import { useColumnVisibility } from './hooks/useColumnVisibility';
import { useTableData } from './hooks/useTableData';
import { calculateColumnSize } from './utils/tableUtils';

/**
 * Основной компонент таблицы CRUD
 * @param {Object} props - Пропсы компонента
 * @param {Array|Object} props.data - Данные таблицы (массив или объект с property structure)
 */
const CRUDTable = (props) => {
  const { data } = props;

  // Подготовка данных таблицы
  const { items, columns, hasData } = useTableData(data);

  // Управление видимостью колонок
  const {
    visibleColumns,
    columnVisibility,
    toggleColumn,
    resetColumns,
    isSettingsChanged,
    allColumnsHidden,
  } = useColumnVisibility(columns);

  // Вычисляем размер колонки для видимых колонок
  const columnSize = React.useMemo(
    () => calculateColumnSize(visibleColumns.length),
    [visibleColumns.length]
  );

  // Рендерим пустое состояние, если нет данных
  if (!hasData) {
    return <EmptyState />;
  }

  // Рендерим пустое состояние, если все колонки скрыты
  const shouldShowEmptyState = allColumnsHidden;

  return (
    <TableContainer>
      <CRUDTableHeader
        columns={columns}
        columnVisibility={columnVisibility}
        onToggleColumn={toggleColumn}
        onResetColumns={resetColumns}
        isColumnSettingsChanged={isSettingsChanged}
        allColumnsHidden={allColumnsHidden}
      />
      {shouldShowEmptyState ? (
        <EmptyState message="Все столбцы скрыты, измените настройки отображения" />
      ) : (
        <TableBody
          items={items}
          visibleColumns={visibleColumns}
          columnSize={columnSize}
        />
      )}
    </TableContainer>
  );
};

export default CRUDTable;
