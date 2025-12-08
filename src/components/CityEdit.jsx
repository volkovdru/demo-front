import * as React from 'react';
import PropTypes from 'prop-types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useParams } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { citiesAPI } from '../api/cities';
import CityForm from './CityForm';
import PageContainer from './PageContainer';

function CityEditForm({ initialValues, onSubmit }) {
  const { cityId } = useParams();
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState(() => ({
    values: initialValues,
    errors: {},
  }));
  const formValues = formState.values;
  const formErrors = formState.errors;

  const setFormValues = React.useCallback((newFormValues) => {
    setFormState((previousState) => ({
      ...previousState,
      values: newFormValues,
    }));
  }, []);

  const setFormErrors = React.useCallback((newFormErrors) => {
    setFormState((previousState) => ({
      ...previousState,
      errors: newFormErrors,
    }));
  }, []);

  const validate = React.useCallback((values) => {
    const errors = {};

    if (!values.name?.trim()) {
      errors.name = 'Название города обязательно';
    }

    if (!values.timezone?.trim()) {
      errors.timezone = 'Часовой пояс обязателен';
    }

    return errors;
  }, []);

  const handleFormFieldChange = React.useCallback(
    (name, value) => {
      const newFormValues = { ...formValues, [name]: value };
      const errors = validate(newFormValues);
      
      setFormValues(newFormValues);
      setFormErrors({
        ...formErrors,
        [name]: errors[name] || null,
      });
    },
    [formValues, formErrors, setFormErrors, setFormValues, validate],
  );

  const handleFormReset = React.useCallback(() => {
    setFormValues(initialValues);
    setFormErrors({});
  }, [initialValues, setFormValues, setFormErrors]);

  const handleFormSubmit = React.useCallback(async () => {
    const errors = validate(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    try {
      await onSubmit(formValues);
      notifications.show('Город успешно обновлен', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/cities');
    } catch (editError) {
      const errorMessage =
        editError.response?.data?.message || editError.message || 'Ошибка при обновлении города';
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 3000,
      });
      throw editError;
    }
  }, [formValues, navigate, notifications, onSubmit, setFormErrors, validate]);

  return (
    <CityForm
      formState={formState}
      onFieldChange={handleFormFieldChange}
      onSubmit={handleFormSubmit}
      onReset={handleFormReset}
      submitButtonLabel="Сохранить"
      backButtonPath={`/dict/cities/${cityId}`}
    />
  );
}

CityEditForm.propTypes = {
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    timezone: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default function CityEdit() {
  const { cityId } = useParams();

  const [city, setCity] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const cityData = await citiesAPI.getById(Number(cityId));
      setCity(cityData);
    } catch (showDataError) {
      const errorMessage =
        showDataError.response?.data?.message || showDataError.message || 'Ошибка при загрузке города';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [cityId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = React.useCallback(
    async (formValues) => {
      const submitData = {
        name: formValues.name.trim(),
        timezone: formValues.timezone.trim(),
      };
      const updatedData = await citiesAPI.update(Number(cityId), submitData);
      setCity(updatedData);
    },
    [cityId],
  );

  const renderEdit = React.useMemo(() => {
    if (isLoading) {
      return (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            m: 1,
          }}
        >
          <CircularProgress />
        </Box>
      );
    }
    if (error) {
      return (
        <Box sx={{ flexGrow: 1 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      );
    }

    return city ? (
      <CityEditForm
        initialValues={city}
        onSubmit={handleSubmit}
      />
    ) : null;
  }, [isLoading, error, city, handleSubmit]);

  return (
    <PageContainer
      title={`Редактировать город ${cityId}`}
      breadcrumbs={[
        { title: 'Города', path: '/dict/cities' },
        { title: `Город ${cityId}`, path: `/dict/cities/${cityId}` },
        { title: 'Редактировать' },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1 }}>{renderEdit}</Box>
    </PageContainer>
  );
}


