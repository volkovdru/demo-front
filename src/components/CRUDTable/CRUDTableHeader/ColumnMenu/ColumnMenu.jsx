import React from 'react';
import { MenuItem, Checkbox, ListItemText, Divider } from '@mui/material';

/**
 * Компонент меню управления колонками
 */
const ColumnMenu = ({ 
  columns, 
  columnVisibility, 
  onToggleColumn, 
  onReset, 
  onClose 
}) => {
  return (
    <>
      {columns.map((columnKey) => (
        <MenuItem
          key={columnKey}
          onClick={(e) => {
            e.stopPropagation();
            onToggleColumn(columnKey);
          }}
          dense
          data-prevent-close={true}
        >
          <Checkbox
            checked={columnVisibility[columnKey] !== false}
            size="small"
            tabIndex={-1}
          />
          <ListItemText primary={columnKey} />
        </MenuItem>
      ))}
      <Divider />
      <MenuItem
        onClick={(e) => {
          e.stopPropagation();
          onReset();
          onClose();
        }}
        data-prevent-close={false}
      >
        <ListItemText primary="Сбросить" primaryTypographyProps={{ variant: 'body2' }} />
      </MenuItem>
    </>
  );
};

export default ColumnMenu;
