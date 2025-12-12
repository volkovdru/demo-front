import React from 'react';
import { Grid } from '@mui/material';

/**
 * Контейнер таблицы
 * @param {Object} props - Пропсы компонента
 * @param {React.ReactNode} props.children - Дочерние элементы
 */
const TableContainer = ({ children }) => {
  return (
    <Grid container spacing={0} sx={{ width: '100%' }}>
      {children}
    </Grid>
  );
};

export default TableContainer;
