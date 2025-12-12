import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';

/**
 * Компонент пустого состояния таблицы
 * @param {Object} props - Пропсы компонента
 * @param {string} props.message - Сообщение для отображения
 */
const EmptyState = ({ message = 'Нет данных для отображения' }) => {
  return (
    <Grid size={12}>
      <Paper
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '200px',
          p: 3,
          borderRadius: 0,
        }}
      >
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            textAlign: 'center',
          }}
        >
          {message}
        </Typography>
      </Paper>
    </Grid>
  );
};

export default EmptyState;
