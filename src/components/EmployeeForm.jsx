import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import AppTheme from '../shared-theme/AppTheme';
import {
  dataGridCustomizations,
  datePickersCustomizations,
  sidebarCustomizations,
  formInputCustomizations,
} from './theme/customizations';
// Форматирование времени без секунд (HH:mm:ss -> HH:mm)
const formatTime = (time) => {
  if (!time) return '';
  if (time.includes(':') && time.split(':').length === 3) {
    return time.substring(0, 5);
  }
  return time;
};

function EmployeeForm(props) {
  const {
    formState,
    onFieldChange,
    onSubmit,
    onReset,
    submitButtonLabel,
    backButtonPath,
    cities = [],
    groups = [],
    shifts = [],
  } = props;

  const formValues = formState.values;
  const formErrors = formState.errors;

  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = React.useCallback(
    async (event) => {
      event.preventDefault();

      setIsSubmitting(true);
      try {
        await onSubmit(formValues);
      } finally {
        setIsSubmitting(false);
      }
    },
    [formValues, onSubmit],
  );

  const handleTextFieldChange = React.useCallback(
    (event) => {
      onFieldChange(event.target.name, event.target.value);
    },
    [onFieldChange],
  );

  const handleDateFieldChange = React.useCallback(
    (fieldName) => (value) => {
      if (value?.isValid()) {
        onFieldChange(fieldName, value.format('YYYY-MM-DD'));
      } else if (formValues[fieldName]) {
        onFieldChange(fieldName, null);
      }
    },
    [formValues, onFieldChange],
  );

  const handleSelectFieldChange = React.useCallback(
    (event) => {
      onFieldChange(event.target.name, event.target.value || null);
    },
    [onFieldChange],
  );

  const handleReset = React.useCallback(() => {
    if (onReset) {
      onReset(formValues);
    }
  }, [formValues, onReset]);

  const handleBack = React.useCallback(() => {
    navigate(backButtonPath ?? '/dict/employees');
  }, [navigate, backButtonPath]);

  const themeComponents = {
    ...dataGridCustomizations,
    ...datePickersCustomizations,
    ...sidebarCustomizations,
    ...formInputCustomizations,
  }
  return (
    <AppTheme {...props} themeComponents={themeComponents}>
      <CssBaseline enableColorScheme />
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
        onReset={handleReset}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl sx={{ flex: 1 }}>
            <FormLabel htmlFor="firstName">Имя</FormLabel>
            <TextField
              value={formValues.firstName ?? ''}
              onChange={handleTextFieldChange}
              name="firstName"
              id="firstName"
              type="text"
              placeholder="Иван"
              autoComplete="given-name"
              error={!!formErrors.firstName}
              helperText={formErrors.firstName}
              fullWidth
              required
              variant="outlined"
              color={formErrors.firstName ? 'error' : 'primary'}
              disabled={isSubmitting}
            />
          </FormControl>
          <FormControl sx={{ flex: 1 }}>
            <FormLabel htmlFor="lastName">Фамилия</FormLabel>
            <TextField
              value={formValues.lastName ?? ''}
              onChange={handleTextFieldChange}
              name="lastName"
              id="lastName"
              type="text"
              placeholder="Иванов"
              autoComplete="family-name"
              error={!!formErrors.lastName}
              helperText={formErrors.lastName}
              fullWidth
              required
              variant="outlined"
              color={formErrors.lastName ? 'error' : 'primary'}
              disabled={isSubmitting}
            />
          </FormControl>
        </Box>
        <FormControl>
          <FormLabel htmlFor="middleName">Отчество</FormLabel>
          <TextField
            value={formValues.middleName ?? ''}
            onChange={handleTextFieldChange}
            name="middleName"
            id="middleName"
            type="text"
            placeholder="Иванович"
            autoComplete="additional-name"
            error={!!formErrors.middleName}
            helperText={formErrors.middleName}
            fullWidth
            variant="outlined"
            color={formErrors.middleName ? 'error' : 'primary'}
            disabled={isSubmitting}
          />
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="birthDate">Дата рождения</FormLabel>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={formValues.birthDate ? dayjs(formValues.birthDate) : null}
              onChange={handleDateFieldChange('birthDate')}
              name="birthDate"
              maxDate={dayjs()}
              slotProps={{
                textField: {
                  id: 'birthDate',
                  error: !!formErrors.birthDate,
                  helperText: formErrors.birthDate,
                  fullWidth: true,
                  required: true,
                  variant: 'outlined',
                  color: formErrors.birthDate ? 'error' : 'primary',
                  disabled: isSubmitting,
                },
              }}
            />
          </LocalizationProvider>
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="position">Должность</FormLabel>
          <TextField
            value={formValues.position ?? ''}
            onChange={handleTextFieldChange}
            name="position"
            id="position"
            type="text"
            placeholder="Менеджер"
            error={!!formErrors.position}
            helperText={formErrors.position}
            fullWidth
            required
            variant="outlined"
            color={formErrors.position ? 'error' : 'primary'}
            disabled={isSubmitting}
          />
        </FormControl>
        <FormControl error={!!formErrors.groupId} fullWidth>
          <FormLabel htmlFor="employee-group-select">Группа</FormLabel>
          <Select
            value={formValues.groupId ?? ''}
            onChange={handleSelectFieldChange}
            id="employee-group-select"
            name="groupId"
            fullWidth
            variant="outlined"
            disabled={isSubmitting}
          >
            <MenuItem value="">Не выбрано</MenuItem>
            {groups.map((group) => {
              const groupShifts = group.shiftIds
                ? group.shiftIds
                    .map((shiftId) => shifts.find((s) => s.id === shiftId))
                    .filter(Boolean)
                : [];
              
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
          <FormHelperText>{formErrors.groupId}</FormHelperText>
        </FormControl>
        <FormControl error={!!formErrors.cityId} fullWidth>
          <FormLabel htmlFor="employee-city-select">Город</FormLabel>
          <Select
            value={formValues.cityId ?? ''}
            onChange={handleSelectFieldChange}
            id="employee-city-select"
            name="cityId"
            fullWidth
            variant="outlined"
            disabled={isSubmitting}
          >
            <MenuItem value="">Не выбрано</MenuItem>
            {cities.map((city) => (
              <MenuItem key={city.id} value={city.id}>
                {city.name}
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>{formErrors.cityId}</FormHelperText>
        </FormControl>
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            disabled={isSubmitting}
          >
            Назад
          </Button>
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
          >
            {submitButtonLabel}
          </Button>
        </Stack>
      </Box>
    </AppTheme>
  );
}

EmployeeForm.propTypes = {
  backButtonPath: PropTypes.string,
  cities: PropTypes.array,
  formState: PropTypes.shape({
    errors: PropTypes.shape({
      birthDate: PropTypes.string,
      cityId: PropTypes.string,
      firstName: PropTypes.string,
      groupId: PropTypes.string,
      lastName: PropTypes.string,
      middleName: PropTypes.string,
      position: PropTypes.string,
    }).isRequired,
    values: PropTypes.shape({
      birthDate: PropTypes.string,
      cityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      firstName: PropTypes.string,
      groupId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      lastName: PropTypes.string,
      middleName: PropTypes.string,
      position: PropTypes.string,
    }).isRequired,
  }).isRequired,
  groups: PropTypes.array,
  onFieldChange: PropTypes.func.isRequired,
  onReset: PropTypes.func,
  onSubmit: PropTypes.func.isRequired,
  shifts: PropTypes.array,
  submitButtonLabel: PropTypes.string.isRequired,
};

export default EmployeeForm;

