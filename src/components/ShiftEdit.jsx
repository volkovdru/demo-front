import * as React from 'react';
import PropTypes from 'prop-types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useParams } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { shiftsAPI } from '../api/shifts';
import ShiftForm from './ShiftForm';
import PageContainer from './PageContainer';

function ShiftEditForm({ initialValues, onSubmit }) {
  const { shiftId } = useParams();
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
      errors.name = 'Название смены обязательно';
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
      notifications.show('Смена успешно обновлена', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/shifts');
    } catch (editError) {
      const errorMessage =
        editError.response?.data?.message || editError.message || 'Ошибка при обновлении смены';
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 3000,
      });
      throw editError;
    }
  }, [formValues, navigate, notifications, onSubmit, setFormErrors, validate]);

  return (
    <ShiftForm
      formState={formState}
      onFieldChange={handleFormFieldChange}
      onSubmit={handleFormSubmit}
      onReset={handleFormReset}
      submitButtonLabel="Сохранить"
      backButtonPath={`/dict/shifts/${shiftId}`}
    />
  );
}

ShiftEditForm.propTypes = {
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    startTime: PropTypes.string,
    endTime: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default function ShiftEdit() {
  const { shiftId } = useParams();

  const [shift, setShift] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const shiftData = await shiftsAPI.getById(Number(shiftId));
      setShift(shiftData);
    } catch (showDataError) {
      const errorMessage =
        showDataError.response?.data?.message || showDataError.message || 'Ошибка при загрузке смены';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [shiftId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = React.useCallback(
    async (formValues) => {
      const submitData = {
        name: formValues.name.trim(),
        startTime: formValues.startTime || undefined,
        endTime: formValues.endTime || undefined,
      };
      const updatedData = await shiftsAPI.update(Number(shiftId), submitData);
      setShift(updatedData);
    },
    [shiftId],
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

    return shift ? (
      <ShiftEditForm
        initialValues={shift}
        onSubmit={handleSubmit}
      />
    ) : null;
  }, [isLoading, error, shift, handleSubmit]);

  return (
    <PageContainer
      title={`Редактировать смену ${shiftId}`}
      breadcrumbs={[
        { title: 'Смены', path: '/dict/shifts' },
        { title: `Смена ${shiftId}`, path: `/dict/shifts/${shiftId}` },
        { title: 'Редактировать' },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1 }}>{renderEdit}</Box>
    </PageContainer>
  );
}


