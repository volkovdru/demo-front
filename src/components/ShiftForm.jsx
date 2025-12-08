import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

function ShiftForm(props) {
  const {
    formState,
    onFieldChange,
    onSubmit,
    onReset,
    submitButtonLabel,
    backButtonPath,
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

  const handleReset = React.useCallback(() => {
    if (onReset) {
      onReset(formValues);
    }
  }, [formValues, onReset]);

  const handleBack = React.useCallback(() => {
    navigate(backButtonPath ?? '/dict/shifts');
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
            label="Название смены"
            error={!!formErrors.name}
            helperText={formErrors.name ?? ' '}
            fullWidth
            required
            autoFocus
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            label="Время начала"
            type="time"
            value={formValues.startTime ?? ''}
            onChange={handleTextFieldChange}
            name="startTime"
            InputLabelProps={{ shrink: true }}
            error={!!formErrors.startTime}
            helperText={formErrors.startTime ?? ' '}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
          <TextField
            label="Время окончания"
            type="time"
            value={formValues.endTime ?? ''}
            onChange={handleTextFieldChange}
            name="endTime"
            InputLabelProps={{ shrink: true }}
            error={!!formErrors.endTime}
            helperText={formErrors.endTime ?? ' '}
            fullWidth
          />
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

ShiftForm.propTypes = {
  backButtonPath: PropTypes.string,
  formState: PropTypes.shape({
    errors: PropTypes.shape({
      name: PropTypes.string,
      startTime: PropTypes.string,
      endTime: PropTypes.string,
    }).isRequired,
    values: PropTypes.shape({
      name: PropTypes.string,
      startTime: PropTypes.string,
      endTime: PropTypes.string,
    }).isRequired,
  }).isRequired,
  onFieldChange: PropTypes.func.isRequired,
  onReset: PropTypes.func,
  onSubmit: PropTypes.func.isRequired,
  submitButtonLabel: PropTypes.string.isRequired,
};

export default ShiftForm;


