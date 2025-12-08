import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { employeesAPI } from '../api/employees';
import { citiesAPI } from '../api/cities';
import { groupsAPI } from '../api/groups';
import { shiftsAPI } from '../api/shifts';
import EmployeeForm from './EmployeeForm';
import PageContainer from './PageContainer';

const INITIAL_FORM_VALUES = {
  firstName: '',
  lastName: '',
  middleName: '',
  birthDate: null,
  position: '',
  groupId: '',
  cityId: '',
};

export default function EmployeeCreate() {
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState(() => ({
    values: INITIAL_FORM_VALUES,
    errors: {},
  }));
  const [cities, setCities] = React.useState([]);
  const [groups, setGroups] = React.useState([]);
  const [shifts, setShifts] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const loadOptions = async () => {
      try {
        const [citiesData, groupsData, shiftsData] = await Promise.all([
          citiesAPI.getAll(),
          groupsAPI.getAll(),
          shiftsAPI.getAll(),
        ]);
        setCities(citiesData);
        setGroups(groupsData);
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

    if (!values.firstName?.trim()) {
      errors.firstName = 'Имя обязательно';
    }

    if (!values.lastName?.trim()) {
      errors.lastName = 'Фамилия обязательна';
    }

    if (!values.birthDate) {
      errors.birthDate = 'Дата рождения обязательна';
    }

    if (!values.position?.trim()) {
      errors.position = 'Должность обязательна';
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
        firstName: formValues.firstName.trim(),
        lastName: formValues.lastName.trim(),
        middleName: formValues.middleName?.trim() || undefined,
        birthDate: formValues.birthDate,
        position: formValues.position.trim(),
        groupId: formValues.groupId || undefined,
        cityId: formValues.cityId || undefined,
      };
      
      await employeesAPI.create(submitData);
      notifications.show('Сотрудник успешно создан', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/employees');
    } catch (createError) {
      const errorMessage =
        createError.response?.data?.message || createError.message || 'Ошибка при создании сотрудника';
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
      title="Новый сотрудник"
      breadcrumbs={[{ title: 'Сотрудники', path: '/dict/employees' }, { title: 'Создать' }]}
    >
      <EmployeeForm
        formState={formState}
        onFieldChange={handleFormFieldChange}
        onSubmit={handleFormSubmit}
        onReset={handleFormReset}
        submitButtonLabel="Создать"
        cities={cities}
        groups={groups}
        shifts={shifts}
      />
    </PageContainer>
  );
}

