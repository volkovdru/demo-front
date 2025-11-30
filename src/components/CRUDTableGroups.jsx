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
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import { DataGrid, GridActionsCellItem, gridClasses } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { groupsAPI } from '../api/groups';
import { shiftsAPI } from '../api/shifts';

const INITIAL_PAGE_SIZE = 10;

// Форматирование времени без секунд (HH:mm:ss -> HH:mm)
const formatTime = (time) => {
  if (!time) return '';
  // Если время в формате HH:mm:ss, убираем секунды
  if (time.includes(':') && time.split(':').length === 3) {
    return time.substring(0, 5); // Берем первые 5 символов (HH:mm)
  }
  return time;
};

// Форма создания/редактирования группы
function GroupFormDialog({ open, onClose, group, onSubmit }) {
  const [formData, setFormData] = React.useState({
    name: '',
    shiftIds: [],
  });
  const [errors, setErrors] = React.useState({});
  const [shifts, setShifts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      let cancelled = false;
      
      // Загружаем смены
      const loadShifts = async () => {
        try {
          const shiftsData = await shiftsAPI.getAll();
          if (!cancelled) {
            setShifts(shiftsData);
          }
        } catch (err) {
          if (!cancelled) {
            console.error('Ошибка загрузки смен:', err);
          }
        }
      };
      loadShifts();

      // Заполняем форму данными группы
      if (group) {
        setFormData({
          name: group.name || '',
          shiftIds: group.shiftIds || [],
        });
      } else {
        setFormData({
          name: '',
          shiftIds: [],
        });
      }
      setErrors({});
      
      return () => {
        cancelled = true;
      };
    }
  }, [open, group]);

  const handleChange = (field) => (event) => {
    const value = event.target?.value ?? event;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Название группы обязательно';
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
        shiftIds: formData.shiftIds.length > 0 ? formData.shiftIds : undefined,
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
      <DialogTitle>{group ? 'Редактировать группу' : 'Создать группу'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Название группы"
            value={formData.name}
            onChange={handleChange('name')}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            required
            autoFocus
          />
          <FormControl fullWidth>
            <InputLabel>Смены</InputLabel>
            <Select
              multiple
              value={formData.shiftIds}
              onChange={handleChange('shiftIds')}
              input={<OutlinedInput label="Смены" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => {
                    const shift = shifts.find((s) => s.id === value);
                    if (shift) {
                      const timeRange = shift.startTime && shift.endTime 
                        ? ` (${formatTime(shift.startTime)} - ${formatTime(shift.endTime)})`
                        : '';
                      const shiftName = shift.name || `Смена ${shift.id}`;
                      return (
                        <Chip
                          key={value}
                          label={`${shiftName}${timeRange}`}
                          size="small"
                        />
                      );
                    }
                    return (
                      <Chip
                        key={value}
                        label={`Смена ${value}`}
                        size="small"
                      />
                    );
                  })}
                </Box>
              )}
            >
              {shifts.map((shift) => {
                const timeRange = shift.startTime && shift.endTime 
                  ? ` (${formatTime(shift.startTime)} - ${formatTime(shift.endTime)})`
                  : '';
                const shiftName = shift.name || `Смена ${shift.id}`;
                return (
                  <MenuItem key={shift.id} value={shift.id}>
                    {shiftName}{timeRange}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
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

const CRUDTableGroups = () => {
  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingGroup, setEditingGroup] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const groups = await groupsAPI.getAll();
      setRowsState({
        rows: groups,
        rowCount: groups.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке групп';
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
    setEditingGroup(null);
    setDialogOpen(true);
  }, []);

  const handleRowEdit = React.useCallback(
    (group) => () => {
      setEditingGroup(group);
      setDialogOpen(true);
    },
    []
  );

  const handleFormSubmit = React.useCallback(
    async (formData) => {
      try {
        if (editingGroup) {
          await groupsAPI.update(editingGroup.id, formData);
          notifications.show('Группа успешно обновлена', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        } else {
          await groupsAPI.create(formData);
          notifications.show('Группа успешно создана', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        }
        loadData();
      } catch (err) {
        const errorMessage =
          err.response?.data?.message || err.message || 'Ошибка при сохранении группы';
        notifications.show(errorMessage, {
          severity: 'error',
          autoHideDuration: 5000,
        });
        throw err;
      }
    },
    [editingGroup, notifications, loadData]
  );

  const handleRowDelete = React.useCallback(
    (group) => async () => {
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить группу "${group.name}"?\n\nВнимание: Все связанные сотрудники потеряют связь с этой группой.`,
        {
          title: 'Удалить группу?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        }
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await groupsAPI.delete(Number(group.id));
          notifications.show('Группа успешно удалена', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || err.message || 'Ошибка при удалении группы';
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
        field: 'shiftCount',
        headerName: 'Количество смен',
        width: 180,
        valueGetter: (value, row) => {
          return row.shiftIds ? row.shiftIds.length : 0;
        },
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
          Добавить группу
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

      <GroupFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        group={editingGroup}
        onSubmit={handleFormSubmit}
      />
    </Box>
  );
};

export default CRUDTableGroups;
