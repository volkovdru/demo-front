import React from 'react';
import { Grid, Typography } from '@mui/material';
import TableHeaderItem from '../HeaderItem';

/**
 * Компонент строки заголовков таблицы
 */
const TableHeaderRow = ({ columns, columnSize, columnVisibility = {} }) => {
  return (
    <>
      {columns.map((columnKey) => {
        const isVisible = columnVisibility[columnKey] !== false;
        return (
          <Grid 
            key={`header-${columnKey}`} 
            size={columnSize}
            sx={{ display: isVisible ? 'block' : 'none' }}
          >
            <TableHeaderItem>
              <Typography variant="body2" fontWeight="bold">
                {columnKey}
              </Typography>
            </TableHeaderItem>
          </Grid>
        );
      })}
    </>
  );
};

export default TableHeaderRow;
