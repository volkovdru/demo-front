import * as React from 'react';
import PropTypes from 'prop-types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useParams } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { employeesAPI } from '../api/employees';
import { citiesAPI } from '../api/cities';
import { groupsAPI } from '../api/groups';
import { shiftsAPI } from '../api/shifts';
import EmployeeForm from './EmployeeForm';
import PageContainer from './PageContainer';

function EmployeeEditForm({ initialValues, onSubmit, cities, groups, shifts }) {
  const { employeeId } = useParams();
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
      notifications.show('Сотрудник успешно обновлен', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/employees');
    } catch (editError) {
      const errorMessage =
        editError.response?.data?.message || editError.message || 'Ошибка при обновлении сотрудника';
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 3000,
      });
      throw editError;
    }
  }, [formValues, navigate, notifications, onSubmit, setFormErrors, validate]);

  return (
    <EmployeeForm
      formState={formState}
      onFieldChange={handleFormFieldChange}
      onSubmit={handleFormSubmit}
      onReset={handleFormReset}
      submitButtonLabel="Сохранить"
      backButtonPath={`/dict/employees/${employeeId}`}
      cities={cities}
      groups={groups}
      shifts={shifts}
    />
  );
}

EmployeeEditForm.propTypes = {
  cities: PropTypes.array,
  groups: PropTypes.array,
  initialValues: PropTypes.shape({
    birthDate: PropTypes.string,
    cityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    firstName: PropTypes.string,
    groupId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    lastName: PropTypes.string,
    middleName: PropTypes.string,
    position: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
  shifts: PropTypes.array,
};

export default function EmployeeEdit() {
  const { employeeId } = useParams();

  const [employee, setEmployee] = React.useState(null);
  const [cities, setCities] = React.useState([]);
  const [groups, setGroups] = React.useState([]);
  const [shifts, setShifts] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const [employeeData, citiesData, groupsData, shiftsData] = await Promise.all([
        employeesAPI.getById(Number(employeeId)),
        citiesAPI.getAll(),
        groupsAPI.getAll(),
        shiftsAPI.getAll(),
      ]);

      setEmployee(employeeData);
      setCities(citiesData);
      setGroups(groupsData);
      setShifts(shiftsData);
    } catch (showDataError) {
      const errorMessage =
        showDataError.response?.data?.message || showDataError.message || 'Ошибка при загрузке сотрудника';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [employeeId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = React.useCallback(
    async (formValues) => {
      const submitData = {
        firstName: formValues.firstName.trim(),
        lastName: formValues.lastName.trim(),
        middleName: formValues.middleName?.trim() || undefined,
        birthDate: formValues.birthDate,
        position: formValues.position.trim(),
        groupId: formValues.groupId || undefined,
        cityId: formValues.cityId || undefined,
      };
      const updatedData = await employeesAPI.update(Number(employeeId), submitData);
      setEmployee(updatedData);
    },
    [employeeId],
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

    return employee ? (
      <EmployeeEditForm
        initialValues={employee}
        onSubmit={handleSubmit}
        cities={cities}
        groups={groups}
        shifts={shifts}
      />
    ) : null;
  }, [isLoading, error, employee, handleSubmit, cities, groups, shifts]);

  return (
    <PageContainer
      title={`Редактировать сотрудника ${employeeId}`}
      breadcrumbs={[
        { title: 'Сотрудники', path: '/dict/employees' },
        { title: `Сотрудник ${employeeId}`, path: `/dict/employees/${employeeId}` },
        { title: 'Редактировать' },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1 }}>{renderEdit}</Box>
    </PageContainer>
  );
}

