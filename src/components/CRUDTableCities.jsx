import React from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import FormHelperText from '@mui/material/FormHelperText';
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
import { citiesAPI } from '../api/cities';

const INITIAL_PAGE_SIZE = 10;

// Получение смещения GMT для временной зоны
const getTimezoneOffset = (timezone) => {
  try {
    const date = new Date();
    // Используем форматтеры для получения точного времени
    const utcFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tzFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    
    // Получаем время в формате HH:mm
    const utcParts = utcFormatter.formatToParts(date);
    const tzParts = tzFormatter.formatToParts(date);
    
    const utcHour = parseInt(utcParts.find(p => p.type === 'hour').value, 10);
    const utcMinute = parseInt(utcParts.find(p => p.type === 'minute').value, 10);
    const tzHour = parseInt(tzParts.find(p => p.type === 'hour').value, 10);
    const tzMinute = parseInt(tzParts.find(p => p.type === 'minute').value, 10);
    
    // Вычисляем смещение в минутах
    const utcMinutes = utcHour * 60 + utcMinute;
    const tzMinutes = tzHour * 60 + tzMinute;
    let offsetMinutes = tzMinutes - utcMinutes;
    
    // Учитываем переход через полночь
    if (offsetMinutes > 12 * 60) {
      offsetMinutes -= 24 * 60;
    } else if (offsetMinutes < -12 * 60) {
      offsetMinutes += 24 * 60;
    }
    
    // Конвертируем в часы (округляем до ближайшего часа)
    const offsetHours = Math.round(offsetMinutes / 60);
    
    const sign = offsetHours >= 0 ? '+' : '';
    return `GMT${sign}${offsetHours}`;
  } catch (error) {
    return '';
  }
};

// Список российских временных зон
const RUSSIAN_TIMEZONES = [
  'Europe/Kaliningrad',  // GMT+2
  'Europe/Moscow',       // GMT+3
  'Europe/Samara',       // GMT+4
  'Europe/Volgograd',    // GMT+3
  'Asia/Yekaterinburg',  // GMT+5
  'Asia/Omsk',           // GMT+6
  'Asia/Krasnoyarsk',    // GMT+7
  'Asia/Irkutsk',        // GMT+8
  'Asia/Yakutsk',        // GMT+9
  'Asia/Vladivostok',    // GMT+10
  'Asia/Magadan',        // GMT+11
  'Asia/Sakhalin',       // GMT+11
  'Asia/Kamchatka',      // GMT+12
  'Asia/Anadyr',         // GMT+12
];

// Получение списка российских временных зон IANA
const getAllTimezones = () => {
  try {
    // Получаем все временные зоны IANA
    const allTimezones = Intl.supportedValuesOf('timeZone');
    
    // Фильтруем только российские временные зоны
    const russianTimezones = allTimezones.filter((tz) => 
      RUSSIAN_TIMEZONES.includes(tz)
    );
    
    // Сортируем по смещению, затем по названию
    return russianTimezones
      .map((tz) => ({
        value: tz,
        label: tz,
        offset: getTimezoneOffset(tz),
      }))
      .sort((a, b) => {
        // Сначала сортируем по смещению
        const offsetA = parseFloat(a.offset.replace('GMT', '').replace('+', ''));
        const offsetB = parseFloat(b.offset.replace('GMT', '').replace('+', ''));
        if (offsetA !== offsetB) {
          return offsetA - offsetB;
        }
        // Затем по названию
        return a.label.localeCompare(b.label);
      });
  } catch (error) {
    // Fallback для браузеров без поддержки Intl.supportedValuesOf
    return RUSSIAN_TIMEZONES.map((tz) => ({
      value: tz,
      label: tz,
      offset: getTimezoneOffset(tz),
    })).sort((a, b) => {
      const offsetA = parseFloat(a.offset.replace('GMT', '').replace('+', ''));
      const offsetB = parseFloat(b.offset.replace('GMT', '').replace('+', ''));
      if (offsetA !== offsetB) {
        return offsetA - offsetB;
      }
      return a.label.localeCompare(b.label);
    });
  }
};

// Валидация временной зоны IANA
const validateTimezone = (timezone) => {
  if (!timezone || !timezone.trim()) {
    return false;
  }
  try {
    // Проверяем, что это валидная временная зона
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
    return true;
  } catch (error) {
    return false;
  }
};

// Форма создания/редактирования города
function CityFormDialog({ open, onClose, city, onSubmit }) {
  const [formData, setFormData] = React.useState({
    name: '',
    timezone: '',
  });
  const [errors, setErrors] = React.useState({});
  const [timezones] = React.useState(() => getAllTimezones());

  React.useEffect(() => {
    if (open) {
      if (city) {
        setFormData({
          name: city.name || '',
          timezone: city.timezone || '',
        });
      } else {
        setFormData({
          name: '',
          timezone: '',
        });
      }
      setErrors({});
    }
  }, [open, city]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Очищаем ошибку при изменении поля
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Название города обязательно';
    }

    if (!formData.timezone.trim()) {
      newErrors.timezone = 'Часовой пояс обязателен';
    } else if (!validateTimezone(formData.timezone)) {
      newErrors.timezone = 'Выберите валидную временную зону';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      // Ошибка будет обработана в родительском компоненте
      throw error;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{city ? 'Редактировать город' : 'Создать город'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Название города"
            value={formData.name}
            onChange={handleChange('name')}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            required
            autoFocus
          />
          <FormControl fullWidth required error={!!errors.timezone}>
            <InputLabel id="timezone-select-label">Часовой пояс</InputLabel>
            <Select
              labelId="timezone-select-label"
              id="timezone-select"
              value={formData.timezone}
              onChange={handleChange('timezone')}
              label="Часовой пояс"
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 300,
                  },
                },
              }}
            >
              {timezones.map((tz) => (
                <MenuItem key={tz.value} value={tz.value}>
                  {tz.label} ({tz.offset})
                </MenuItem>
              ))}
            </Select>
            {errors.timezone && (
              <FormHelperText>{errors.timezone}</FormHelperText>
            )}
            {!errors.timezone && (
              <FormHelperText>Выберите временную зону (например, Europe/Moscow)</FormHelperText>
            )}
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={handleSubmit} variant="contained">
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const CRUDTableCities = () => {
  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingCity, setEditingCity] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const cities = await citiesAPI.getAll();
      setRowsState({
        rows: cities,
        rowCount: cities.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке городов';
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
    setEditingCity(null);
    setDialogOpen(true);
  }, []);

  const handleRowEdit = React.useCallback(
    (city) => () => {
      setEditingCity(city);
      setDialogOpen(true);
    },
    []
  );

  const handleFormSubmit = React.useCallback(
    async (formData) => {
      try {
        if (editingCity) {
          // Обновление существующего города
          await citiesAPI.update(editingCity.id, formData);
          notifications.show('Город успешно обновлен', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        } else {
          // Создание нового города
          await citiesAPI.create(formData);
          notifications.show('Город успешно создан', {
            severity: 'success',
            autoHideDuration: 3000,
          });
        }
        loadData();
      } catch (err) {
        const errorMessage =
          err.response?.data?.message || err.message || 'Ошибка при сохранении города';
        notifications.show(errorMessage, {
          severity: 'error',
          autoHideDuration: 5000,
        });
        throw err;
      }
    },
    [editingCity, notifications, loadData]
  );

  const handleRowDelete = React.useCallback(
    (city) => async () => {
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить город "${city.name}"?`,
        {
          title: 'Удалить город?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        }
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await citiesAPI.delete(Number(city.id));
          notifications.show('Город успешно удален', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || err.message || 'Ошибка при удалении города';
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
        field: 'timezone',
        headerName: 'Часовой пояс',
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
          Добавить город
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

      <CityFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        city={editingCity}
        onSubmit={handleFormSubmit}
      />
    </Box>
  );
};

export default CRUDTableCities;
