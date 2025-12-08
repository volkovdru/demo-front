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
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

// Получение смещения GMT для временной зоны
const getTimezoneOffset = (timezone) => {
  try {
    const date = new Date();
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
    
    const utcParts = utcFormatter.formatToParts(date);
    const tzParts = tzFormatter.formatToParts(date);
    
    const utcHour = parseInt(utcParts.find(p => p.type === 'hour').value, 10);
    const utcMinute = parseInt(utcParts.find(p => p.type === 'minute').value, 10);
    const tzHour = parseInt(tzParts.find(p => p.type === 'hour').value, 10);
    const tzMinute = parseInt(tzParts.find(p => p.type === 'minute').value, 10);
    
    const utcMinutes = utcHour * 60 + utcMinute;
    const tzMinutes = tzHour * 60 + tzMinute;
    let offsetMinutes = tzMinutes - utcMinutes;
    
    if (offsetMinutes > 12 * 60) {
      offsetMinutes -= 24 * 60;
    } else if (offsetMinutes < -12 * 60) {
      offsetMinutes += 24 * 60;
    }
    
    const offsetHours = Math.round(offsetMinutes / 60);
    const sign = offsetHours >= 0 ? '+' : '';
    return `GMT${sign}${offsetHours}`;
  } catch (error) {
    return '';
  }
};

// Список российских временных зон
const RUSSIAN_TIMEZONES = [
  'Europe/Kaliningrad',
  'Europe/Moscow',
  'Europe/Samara',
  'Europe/Volgograd',
  'Asia/Yekaterinburg',
  'Asia/Omsk',
  'Asia/Krasnoyarsk',
  'Asia/Irkutsk',
  'Asia/Yakutsk',
  'Asia/Vladivostok',
  'Asia/Magadan',
  'Asia/Sakhalin',
  'Asia/Kamchatka',
  'Asia/Anadyr',
];

// Получение списка российских временных зон IANA
const getAllTimezones = () => {
  try {
    const allTimezones = Intl.supportedValuesOf('timeZone');
    const russianTimezones = allTimezones.filter((tz) => 
      RUSSIAN_TIMEZONES.includes(tz)
    );
    
    return russianTimezones
      .map((tz) => ({
        value: tz,
        label: tz,
        offset: getTimezoneOffset(tz),
      }))
      .sort((a, b) => {
        const offsetA = parseFloat(a.offset.replace('GMT', '').replace('+', ''));
        const offsetB = parseFloat(b.offset.replace('GMT', '').replace('+', ''));
        if (offsetA !== offsetB) {
          return offsetA - offsetB;
        }
        return a.label.localeCompare(b.label);
      });
  } catch (error) {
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

function CityForm(props) {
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
  const [timezones] = React.useState(() => getAllTimezones());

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
    navigate(backButtonPath ?? '/dict/cities');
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
            label="Название города"
            error={!!formErrors.name}
            helperText={formErrors.name ?? ' '}
            fullWidth
            required
            autoFocus
          />
        </Grid>
        <Grid item xs={12} sx={{ display: 'flex' }}>
          <FormControl error={!!formErrors.timezone} fullWidth required>
            <InputLabel id="city-timezone-label">Часовой пояс</InputLabel>
            <Select
              value={formValues.timezone ?? ''}
              onChange={handleSelectFieldChange}
              labelId="city-timezone-label"
              name="timezone"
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
            <FormHelperText>{formErrors.timezone ?? ' '}</FormHelperText>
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

CityForm.propTypes = {
  backButtonPath: PropTypes.string,
  formState: PropTypes.shape({
    errors: PropTypes.shape({
      name: PropTypes.string,
      timezone: PropTypes.string,
    }).isRequired,
    values: PropTypes.shape({
      name: PropTypes.string,
      timezone: PropTypes.string,
    }).isRequired,
  }).isRequired,
  onFieldChange: PropTypes.func.isRequired,
  onReset: PropTypes.func,
  onSubmit: PropTypes.func.isRequired,
  submitButtonLabel: PropTypes.string.isRequired,
};

export default CityForm;


