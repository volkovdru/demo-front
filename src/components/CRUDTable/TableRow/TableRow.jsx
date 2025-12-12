import React from 'react';
import { Grid } from '@mui/material';
import TableItem from '../Item';

/**
 * Компонент строки данных таблицы
 */
const TableRow = ({ item, columns, columnSize, rowIndex, columnVisibility = {} }) => {
  return (
    <>
      {columns.map((columnKey) => {
        const isVisible = columnVisibility[columnKey] !== false;
        return (
          <Grid 
            key={`${rowIndex}-${columnKey}`} 
            size={columnSize}
            sx={{ display: isVisible ? 'block' : 'none' }}
          >
            <TableItem>{item[columnKey] ?? ''}</TableItem>
          </Grid>
        );
      })}
    </>
  );
};

export default TableRow;
