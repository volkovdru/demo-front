import React from 'react';
import TableHeaderRow from '../TableHeaderRow/TableHeaderRow';
import TableRow from '../TableRow/TableRow';

/**
 * Тело таблицы с заголовками и строками данных
 * @param {Object} props - Пропсы компонента
 * @param {Array} props.items - Массив элементов данных
 * @param {Array} props.visibleColumns - Массив видимых колонок
 * @param {number} props.columnSize - Размер колонки для Grid
 */
const TableBody = ({ items, visibleColumns, columnSize }) => {
  return (
    <>
      <TableHeaderRow columns={visibleColumns} columnSize={columnSize} />
      {items.map((item, rowIndex) => (
        <TableRow
          key={rowIndex}
          item={item}
          columns={visibleColumns}
          columnSize={columnSize}
          rowIndex={rowIndex}
        />
      ))}
    </>
  );
};

export default TableBody;
