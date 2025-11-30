import React from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { DataGrid, GridActionsCellItem, gridClasses } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { shiftsAPI } from '../api/shifts';

const INITIAL_PAGE_SIZE = 10;

// Форма создания/редактирования смены
function ShiftFormDialog({ open, onClose, shift, onSubmit }) {
  const [formData, setFormData] = React.useState({
    name: '',
    startTime: '',
    endTime: '',
  });
  const [errors, setErrors] = React.useState({});
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      if (shift) {
        setFormData({
          name: shift.name || '',
          startTime: shift.startTime || '',
          endTime: shift.endTime || '',
        });
      } else {
        setFormData({
          name: '',
          startTime: '',
          endTime: '',
        });
      }
      setErrors({});
    }
  }, [open, shift]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Название смены обязательно';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        name: formData.name.trim(),
        startTime: formData.startTime || undefined,
        endTime: formData.endTime || undefined,
      };
      await onSubmit(submitData);
      onClose();
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{shift ? 'Редактировать смену' : 'Создать смену'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Название смены"
            value={formData.name}
            onChange={handleChange('name')}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            required
            autoFocus
          />
          <TextField
            label="Время начала"
            type="time"
            value={formData.startTime}
            onChange={handleChange('startTime')}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
          <TextField
            label="Время окончания"
            type="time"
            value={formData.endTime}
            onChange={handleChange('endTime')}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>Отмена</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const CRUDTableShifts = () => {
  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingShift, setEditingShift] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const shifts = await shiftsAPI.getAll();
      setRowsState({
        rows: shifts,
        rowCount: shifts.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке смен';
      setError(errorMessage);
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  }, [notifications]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = React.useCallback(() => {
    if (!isLoading) {
      loadData();
    }
  }, [isLoading, loadData]);

  const handleCreateClick = React.useCallback(() => {
    setEditingShift(null);
    setDialogOpen(true);
  }, []);

  const handleRowEdit = React.useCallback(
    (shift) => () => {
      setEditingShift(shift);
      setDialogOpen(true);
    },
    []
  );

  const handleFormSubmit = React.useCallback(
    async (formData) => {
      try {
        if (editingShift) {
          await shiftsAPI.update(editingShift.id, formData);
          notifications.show('Смена успешно обновлена', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        } else {
          await shiftsAPI.create(formData);
          notifications.show('Смена успешно создана', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        }
        loadData();
      } catch (err) {
        const errorMessage =
          err.response?.data?.message || err.message || 'Ошибка при сохранении смены';
        notifications.show(errorMessage, {
          severity: 'error',
          autoHideDuration: 5000,
        });
        throw err;
      }
    },
    [editingShift, notifications, loadData]
  );

  const handleRowDelete = React.useCallback(
    (shift) => async () => {
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить смену "${shift.name || shift.id}"?`,
        {
          title: 'Удалить смену?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        }
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await shiftsAPI.delete(Number(shift.id));
          notifications.show('Смена успешно удалена', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || err.message || 'Ошибка при удалении смены';
          notifications.show(errorMessage, {
            severity: 'error',
            autoHideDuration: 5000,
          });
        } finally {
          setIsLoading(false);
        }
      }
    },
    [dialogs, notifications, loadData]
  );

  const columns = React.useMemo(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        type: 'number',
      },
      {
        field: 'name',
        headerName: 'Название',
        flex: 1,
        minWidth: 200,
      },
      {
        field: 'startTime',
        headerName: 'Время начала',
        width: 150,
      },
      {
        field: 'endTime',
        headerName: 'Время окончания',
        width: 150,
      },
      {
        field: 'actions',
        type: 'actions',
        headerName: 'Действия',
        width: 120,
        getActions: ({ row }) => [
          <GridActionsCellItem
            key="edit-item"
            icon={<EditIcon />}
            label="Редактировать"
            onClick={handleRowEdit(row)}
          />,
          <GridActionsCellItem
            key="delete-item"
            icon={<DeleteIcon />}
            label="Удалить"
            onClick={handleRowDelete(row)}
          />,
        ],
      },
    ],
    [handleRowEdit, handleRowDelete]
  );

  return (
    <Box sx={{ flex: 1, width: '100%' }}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateClick}
          disabled={isLoading}
        >
          Добавить смену
        </Button>
        <Tooltip title="Обновить">
          <IconButton onClick={handleRefresh} disabled={isLoading}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
        <DataGrid
          rows={rowsState.rows}
          rowCount={rowsState.rowCount}
          columns={columns}
          pagination
          paginationMode="client"
          sortingMode="client"
          filterMode="client"
          disableRowSelectionOnClick
          loading={isLoading}
          pageSizeOptions={[5, INITIAL_PAGE_SIZE, 25, 50]}
          initialState={{
            pagination: { paginationModel: { pageSize: INITIAL_PAGE_SIZE } },
          }}
          sx={{
            [`& .${gridClasses.columnHeader}, & .${gridClasses.cell}`]: {
              outline: 'transparent',
            },
            [`& .${gridClasses.columnHeader}:focus-within, & .${gridClasses.cell}:focus-within`]:
              {
                outline: 'none',
              },
          }}
          slotProps={{
            loadingOverlay: {
              variant: 'circular-progress',
              noRowsVariant: 'circular-progress',
            },
            baseIconButton: {
              size: 'small',
            },
          }}
        />
      )}

      <ShiftFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        shift={editingShift}
        onSubmit={handleFormSubmit}
      />
    </Box>
  );
};

export default CRUDTableShifts;
