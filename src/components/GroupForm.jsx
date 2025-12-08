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
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

// Форматирование времени без секунд (HH:mm:ss -> HH:mm)
const formatTime = (time) => {
  if (!time) return '';
  if (time.includes(':') && time.split(':').length === 3) {
    return time.substring(0, 5);
  }
  return time;
};

function GroupForm(props) {
  const {
    formState,
    onFieldChange,
    onSubmit,
    onReset,
    submitButtonLabel,
    backButtonPath,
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

  const handleSelectFieldChange = React.useCallback(
    (event) => {
      onFieldChange(event.target.name, event.target.value || []);
    },
    [onFieldChange],
  );

  const handleReset = React.useCallback(() => {
    if (onReset) {
      onReset(formValues);
    }
  }, [formValues, onReset]);

  const handleBack = React.useCallback(() => {
    navigate(backButtonPath ?? '/dict/groups');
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
        <Grid item xs={12} sx={{ display: 'flex' }}>
          <TextField
            value={formValues.name ?? ''}
            onChange={handleTextFieldChange}
            name="name"
            label="Название группы"
            error={!!formErrors.name}
            helperText={formErrors.name ?? ' '}
            fullWidth
            required
            autoFocus
          />
        </Grid>
        <Grid item xs={12} sx={{ display: 'flex' }}>
          <FormControl error={!!formErrors.shiftIds} fullWidth>
            <InputLabel id="group-shifts-label">Смены</InputLabel>
            <Select
              multiple
              value={formValues.shiftIds ?? []}
              onChange={handleSelectFieldChange}
              labelId="group-shifts-label"
              name="shiftIds"
              label="Смены"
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
            <FormHelperText>{formErrors.shiftIds ?? ' '}</FormHelperText>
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

GroupForm.propTypes = {
  backButtonPath: PropTypes.string,
  formState: PropTypes.shape({
    errors: PropTypes.shape({
      name: PropTypes.string,
      shiftIds: PropTypes.string,
    }).isRequired,
    values: PropTypes.shape({
      name: PropTypes.string,
      shiftIds: PropTypes.array,
    }).isRequired,
  }).isRequired,
  onFieldChange: PropTypes.func.isRequired,
  onReset: PropTypes.func,
  onSubmit: PropTypes.func.isRequired,
  shifts: PropTypes.array,
  submitButtonLabel: PropTypes.string.isRequired,
};

export default GroupForm;


