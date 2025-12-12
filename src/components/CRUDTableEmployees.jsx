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
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import { DataGrid, GridActionsCellItem, gridClasses } from '@mui/x-data-grid';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { employeesAPI } from '../api/employees';
import { citiesAPI } from '../api/cities';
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

// Форма создания/редактирования сотрудника
function EmployeeFormDialog({ open, onClose, employee, onSubmit }) {
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    middleName: '',
    birthDate: null,
    position: '',
    groupId: '',
    cityId: '',
  });
  const [errors, setErrors] = React.useState({});
  const [cities, setCities] = React.useState([]);
  const [groups, setGroups] = React.useState([]);
  const [shifts, setShifts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      // Загружаем города, группы и смены
      const loadOptions = async () => {
        try {
          const [citiesData, groupsData, shiftsData] = await Promise.all([
            citiesAPI.getAll(),
            groupsAPI.getAll(),
            shiftsAPI.getAll(),
          ]);
          setCities(citiesData);
          setGroups(groupsData);
          setShifts(shiftsData);
        } catch (err) {
          console.error('Ошибка загрузки данных:', err);
        }
      };
      loadOptions();

      // Заполняем форму данными сотрудника
      if (employee) {
        setFormData({
          firstName: employee.firstName || '',
          lastName: employee.lastName || '',
          middleName: employee.middleName || '',
          birthDate: employee.birthDate ? dayjs(employee.birthDate) : null,
          position: employee.position || '',
          groupId: employee.groupId || '',
          cityId: employee.cityId || '',
        });
      } else {
        setFormData({
          firstName: '',
          lastName: '',
          middleName: '',
          birthDate: null,
          position: '',
          groupId: '',
          cityId: '',
        });
      }
      setErrors({});
    }
  }, [open, employee]);

  const handleChange = (field) => (event) => {
    const value = event.target?.value ?? event;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Имя обязательно';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Фамилия обязательна';
    }

    if (!formData.birthDate) {
      newErrors.birthDate = 'Дата рождения обязательна';
    } else if (formData.birthDate.isAfter(dayjs())) {
      newErrors.birthDate = 'Дата рождения должна быть в прошлом';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Должность обязательна';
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
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        middleName: formData.middleName.trim() || undefined,
        birthDate: formData.birthDate.format('YYYY-MM-DD'),
        position: formData.position.trim(),
        groupId: formData.groupId || undefined,
        cityId: formData.cityId || undefined,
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
      <DialogTitle>{employee ? 'Редактировать сотрудника' : 'Создать сотрудника'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Имя"
            value={formData.firstName}
            onChange={handleChange('firstName')}
            error={!!errors.firstName}
            helperText={errors.firstName}
            fullWidth
            required
            autoFocus
          />
          <TextField
            label="Фамилия"
            value={formData.lastName}
            onChange={handleChange('lastName')}
            error={!!errors.lastName}
            helperText={errors.lastName}
            fullWidth
            required
          />
          <TextField
            label="Отчество"
            value={formData.middleName}
            onChange={handleChange('middleName')}
            fullWidth
          />
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Дата рождения"
              value={formData.birthDate}
              onChange={handleChange('birthDate')}
              maxDate={dayjs()}
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  error: !!errors.birthDate,
                  helperText: errors.birthDate,
                },
              }}
            />
          </LocalizationProvider>
          <TextField
            label="Должность"
            value={formData.position}
            onChange={handleChange('position')}
            error={!!errors.position}
            helperText={errors.position}
            fullWidth
            required
          />
          <FormControl fullWidth>
            <InputLabel>Группа</InputLabel>
            <Select
              value={formData.groupId}
              onChange={handleChange('groupId')}
              label="Группа"
            >
              <MenuItem value="">Не выбрано</MenuItem>
              {groups.map((group) => {
                // Получаем смены для группы
                const groupShifts = group.shiftIds
                  ? group.shiftIds
                      .map((shiftId) => shifts.find((s) => s.id === shiftId))
                      .filter(Boolean)
                  : [];
                
                // Формируем строку с временем смен
                let timeRange = '';
                if (groupShifts.length > 0) {
                  const times = groupShifts
                    .filter((shift) => shift.startTime && shift.endTime)
                    .map((shift) => `${formatTime(shift.startTime)} - ${formatTime(shift.endTime)}`)
                    .join(', ');
                  if (times) {
                    timeRange = ` (${times})`;
                  }
                }
                
                return (
                  <MenuItem key={group.id} value={group.id}>
                    {group.name}{timeRange}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Город</InputLabel>
            <Select
              value={formData.cityId}
              onChange={handleChange('cityId')}
              label="Город"
            >
              <MenuItem value="">Не выбрано</MenuItem>
              {cities.map((city) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))}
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

const CRUDTableEmployees = () => {
  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: INITIAL_PAGE_SIZE,
  });
  const [filterModel, setFilterModel] = React.useState({ items: [] });
  const [sortModel, setSortModel] = React.useState([]);

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingEmployee, setEditingEmployee] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const employees = await employeesAPI.getAll();
      
      // Применяем сортировку на клиенте
      let sortedEmployees = [...employees];
      if (sortModel.length > 0) {
        const sort = sortModel[0];
        sortedEmployees.sort((a, b) => {
          const aValue = a[sort.field];
          const bValue = b[sort.field];
          const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
          return sort.sort === 'desc' ? -comparison : comparison;
        });
      }

      // Применяем фильтрацию на клиенте
      let filteredEmployees = sortedEmployees;
      if (filterModel.items && filterModel.items.length > 0) {
        filteredEmployees = sortedEmployees.filter((row) => {
          return filterModel.items.every((filter) => {
            const value = row[filter.field];
            const filterValue = filter.value;
            
            if (filter.operator === 'contains') {
              return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
            }
            if (filter.operator === 'equals') {
              return String(value) === String(filterValue);
            }
            if (filter.operator === 'startsWith') {
              return String(value).toLowerCase().startsWith(String(filterValue).toLowerCase());
            }
            return true;
          });
        });
      }

      // Применяем пагинацию
      const start = paginationModel.page * paginationModel.pageSize;
      const end = start + paginationModel.pageSize;
      const paginatedEmployees = filteredEmployees.slice(start, end);

      setRowsState({
        rows: paginatedEmployees,
        rowCount: filteredEmployees.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке сотрудников';
      setError(errorMessage);
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  }, [paginationModel, sortModel, filterModel, notifications]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handlePaginationModelChange = React.useCallback(
    (model) => {
      setPaginationModel(model);
    },
    [],
  );

  const handleFilterModelChange = React.useCallback(
    (model) => {
      setFilterModel(model);
      setPaginationModel((prev) => ({ ...prev, page: 0 }));
    },
    [],
  );

  const handleSortModelChange = React.useCallback(
    (model) => {
      setSortModel(model);
      setPaginationModel((prev) => ({ ...prev, page: 0 }));
    },
    [],
  );

  const handleRefresh = React.useCallback(() => {
    if (!isLoading) {
      loadData();
    }
  }, [isLoading, loadData]);

  const handleCreateClick = React.useCallback(() => {
    setEditingEmployee(null);
    setDialogOpen(true);
  }, []);

  const handleRowClick = React.useCallback(
    ({ row }) => {
      setEditingEmployee(row);
      setDialogOpen(true);
    },
    [],
  );

  const handleRowEdit = React.useCallback(
    (employee) => () => {
      setEditingEmployee(employee);
      setDialogOpen(true);
    },
    []
  );

  const handleFormSubmit = React.useCallback(
    async (formData) => {
      try {
        if (editingEmployee) {
          await employeesAPI.update(editingEmployee.id, formData);
          notifications.show('Сотрудник успешно обновлен', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        } else {
          await employeesAPI.create(formData);
          notifications.show('Сотрудник успешно создан', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        }
        loadData();
      } catch (err) {
        const errorMessage =
          err.response?.data?.message || err.message || 'Ошибка при сохранении сотрудника';
        notifications.show(errorMessage, {
          severity: 'error',
          autoHideDuration: 5000,
        });
        throw err;
      }
    },
    [editingEmployee, notifications, loadData]
  );

  const handleRowDelete = React.useCallback(
    (employee) => async () => {
      const fullName = `${employee.lastName} ${employee.firstName} ${employee.middleName || ''}`.trim();
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить сотрудника "${fullName}"?`,
        {
          title: 'Удалить сотрудника?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        }
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await employeesAPI.delete(Number(employee.id));
          notifications.show('Сотрудник успешно удален', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || err.message || 'Ошибка при удалении сотрудника';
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

  const initialState = React.useMemo(
    () => ({
      pagination: { paginationModel: { pageSize: INITIAL_PAGE_SIZE } },
    }),
    [],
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
        field: 'fullName',
        headerName: 'ФИО',
        flex: 1,
        minWidth: 200,
        valueGetter: (value, row) => {
          const parts = [row.lastName, row.firstName, row.middleName].filter(Boolean);
          return parts.join(' ');
        },
      },
      {
        field: 'birthDate',
        headerName: 'Дата рождения',
        width: 150,
        valueGetter: (value) => {
          if (!value) return '';
          return dayjs(value).format('DD.MM.YYYY');
        },
      },
      {
        field: 'position',
        headerName: 'Должность',
        width: 150,
      },
      {
        field: 'groupName',
        headerName: 'Группа',
        width: 150,
        valueGetter: (value) => value || '—',
      },
      {
        field: 'cityName',
        headerName: 'Город',
        width: 150,
        valueGetter: (value) => value || '—',
      },
      {
        field: 'actions',
        type: 'actions',
        flex: 1,
        align: 'right',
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
          Добавить сотрудника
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
          sortingMode="client"
          filterMode="client"
          paginationMode="server"
          paginationModel={paginationModel}
          onPaginationModelChange={handlePaginationModelChange}
          sortModel={sortModel}
          onSortModelChange={handleSortModelChange}
          filterModel={filterModel}
          onFilterModelChange={handleFilterModelChange}
          disableRowSelectionOnClick
          onRowClick={handleRowClick}
          loading={isLoading}
          initialState={initialState}
          showToolbar
          pageSizeOptions={[5, INITIAL_PAGE_SIZE, 25]}
          sx={{
            [`& .${gridClasses.columnHeader}, & .${gridClasses.cell}`]: {
              outline: 'transparent',
            },
            [`& .${gridClasses.columnHeader}:focus-within, & .${gridClasses.cell}:focus-within`]:
              {
                outline: 'none',
              },
            [`& .${gridClasses.row}:hover`]: {
              cursor: 'pointer',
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

      <EmployeeFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        employee={editingEmployee}
        onSubmit={handleFormSubmit}
      />
    </Box>
  );
};

export default CRUDTableEmployees;
