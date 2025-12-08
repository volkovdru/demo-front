import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { shiftsAPI } from '../api/shifts';
import ShiftForm from './ShiftForm';
import PageContainer from './PageContainer';

const INITIAL_FORM_VALUES = {
  name: '',
  startTime: '',
  endTime: '',
};

export default function ShiftCreate() {
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState(() => ({
    values: INITIAL_FORM_VALUES,
    errors: {},
  }));
  const [loading, setLoading] = React.useState(false);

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
    setFormValues(INITIAL_FORM_VALUES);
    setFormErrors({});
  }, [setFormValues, setFormErrors]);

  const handleFormSubmit = React.useCallback(async () => {
    const errors = validate(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    setLoading(true);
    try {
      const submitData = {
        name: formValues.name.trim(),
        startTime: formValues.startTime || undefined,
        endTime: formValues.endTime || undefined,
      };
      
      await shiftsAPI.create(submitData);
      notifications.show('Смена успешно создана', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/shifts');
    } catch (createError) {
      const errorMessage =
        createError.response?.data?.message || createError.message || 'Ошибка при создании смены';
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 3000,
      });
      throw createError;
    } finally {
      setLoading(false);
    }
  }, [formValues, navigate, notifications, setFormErrors, validate]);

  return (
    <PageContainer
      title="Новая смена"
      breadcrumbs={[{ title: 'Смены', path: '/dict/shifts' }, { title: 'Создать' }]}
    >
      <ShiftForm
        formState={formState}
        onFieldChange={handleFormFieldChange}
        onSubmit={handleFormSubmit}
        onReset={handleFormReset}
        submitButtonLabel="Создать"
      />
    </PageContainer>
  );
}


