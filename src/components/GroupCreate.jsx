import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { groupsAPI } from '../api/groups';
import { shiftsAPI } from '../api/shifts';
import GroupForm from './GroupForm';
import PageContainer from './PageContainer';

const INITIAL_FORM_VALUES = {
  name: '',
  shiftIds: [],
};

export default function GroupCreate() {
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState(() => ({
    values: INITIAL_FORM_VALUES,
    errors: {},
  }));
  const [shifts, setShifts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const loadOptions = async () => {
      try {
        const shiftsData = await shiftsAPI.getAll();
        setShifts(shiftsData);
      } catch (err) {
        console.error('Ошибка загрузки данных:', err);
      }
    };
    loadOptions();
  }, []);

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
      errors.name = 'Название группы обязательно';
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
        shiftIds: formValues.shiftIds.length > 0 ? formValues.shiftIds : undefined,
      };
      
      await groupsAPI.create(submitData);
      notifications.show('Группа успешно создана', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/groups');
    } catch (createError) {
      const errorMessage =
        createError.response?.data?.message || createError.message || 'Ошибка при создании группы';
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
      title="Новая группа"
      breadcrumbs={[{ title: 'Группы', path: '/dict/groups' }, { title: 'Создать' }]}
    >
      <GroupForm
        formState={formState}
        onFieldChange={handleFormFieldChange}
        onSubmit={handleFormSubmit}
        onReset={handleFormReset}
        submitButtonLabel="Создать"
        shifts={shifts}
      />
    </PageContainer>
  );
}


