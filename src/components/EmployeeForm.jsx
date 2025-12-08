import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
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

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      autoComplete="off"
      onReset={handleReset}
      sx={{ width: '100%' }}
    >
      <Grid container spacing={2} sx={{ mb: 2, width: '100%' }}>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            value={formValues.firstName ?? ''}
            onChange={handleTextFieldChange}
            name="firstName"
            label="Имя"
            error={!!formErrors.firstName}
            helperText={formErrors.firstName ?? ' '}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            value={formValues.lastName ?? ''}
            onChange={handleTextFieldChange}
            name="lastName"
            label="Фамилия"
            error={!!formErrors.lastName}
            helperText={formErrors.lastName ?? ' '}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            value={formValues.middleName ?? ''}
            onChange={handleTextFieldChange}
            name="middleName"
            label="Отчество"
            error={!!formErrors.middleName}
            helperText={formErrors.middleName ?? ' '}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={formValues.birthDate ? dayjs(formValues.birthDate) : null}
              onChange={handleDateFieldChange('birthDate')}
              name="birthDate"
              label="Дата рождения"
              maxDate={dayjs()}
              slotProps={{
                textField: {
                  error: !!formErrors.birthDate,
                  helperText: formErrors.birthDate ?? ' ',
                  fullWidth: true,
                  required: true,
                },
              }}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            value={formValues.position ?? ''}
            onChange={handleTextFieldChange}
            name="position"
            label="Должность"
            error={!!formErrors.position}
            helperText={formErrors.position ?? ' '}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <FormControl error={!!formErrors.groupId} fullWidth>
            <InputLabel id="employee-group-label">Группа</InputLabel>
            <Select
              value={formValues.groupId ?? ''}
              onChange={handleSelectFieldChange}
              labelId="employee-group-label"
              name="groupId"
              label="Группа"
              fullWidth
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
            <FormHelperText>{formErrors.groupId ?? ' '}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <FormControl error={!!formErrors.cityId} fullWidth>
            <InputLabel id="employee-city-label">Город</InputLabel>
            <Select
              value={formValues.cityId ?? ''}
              onChange={handleSelectFieldChange}
              labelId="employee-city-label"
              name="cityId"
              label="Город"
              fullWidth
            >
              <MenuItem value="">Не выбрано</MenuItem>
              {cities.map((city) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>{formErrors.cityId ?? ' '}</FormHelperText>
          </FormControl>
        </Grid>
      </Grid>
      <Stack direction="row" spacing={2} justifyContent="space-between">
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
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

