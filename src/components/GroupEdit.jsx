import * as React from 'react';
import PropTypes from 'prop-types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useParams } from 'react-router-dom';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { groupsAPI } from '../api/groups';
import { shiftsAPI } from '../api/shifts';
import GroupForm from './GroupForm';
import PageContainer from './PageContainer';

function GroupEditForm({ initialValues, onSubmit, shifts }) {
  const { groupId } = useParams();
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
      notifications.show('Группа успешно обновлена', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/dict/groups');
    } catch (editError) {
      const errorMessage =
        editError.response?.data?.message || editError.message || 'Ошибка при обновлении группы';
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 3000,
      });
      throw editError;
    }
  }, [formValues, navigate, notifications, onSubmit, setFormErrors, validate]);

  return (
    <GroupForm
      formState={formState}
      onFieldChange={handleFormFieldChange}
      onSubmit={handleFormSubmit}
      onReset={handleFormReset}
      submitButtonLabel="Сохранить"
      backButtonPath={`/dict/groups/${groupId}`}
      shifts={shifts}
    />
  );
}

GroupEditForm.propTypes = {
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    shiftIds: PropTypes.array,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
  shifts: PropTypes.array,
};

export default function GroupEdit() {
  const { groupId } = useParams();

  const [group, setGroup] = React.useState(null);
  const [shifts, setShifts] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const [groupData, shiftsData] = await Promise.all([
        groupsAPI.getById(Number(groupId)),
        shiftsAPI.getAll(),
      ]);

      setGroup(groupData);
      setShifts(shiftsData);
    } catch (showDataError) {
      const errorMessage =
        showDataError.response?.data?.message || showDataError.message || 'Ошибка при загрузке группы';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [groupId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = React.useCallback(
    async (formValues) => {
      const submitData = {
        name: formValues.name.trim(),
        shiftIds: formValues.shiftIds.length > 0 ? formValues.shiftIds : undefined,
      };
      const updatedData = await groupsAPI.update(Number(groupId), submitData);
      setGroup(updatedData);
    },
    [groupId],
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

    return group ? (
      <GroupEditForm
        initialValues={group}
        onSubmit={handleSubmit}
        shifts={shifts}
      />
    ) : null;
  }, [isLoading, error, group, handleSubmit, shifts]);

  return (
    <PageContainer
      title={`Редактировать группу ${groupId}`}
      breadcrumbs={[
        { title: 'Группы', path: '/dict/groups' },
        { title: `Группа ${groupId}`, path: `/dict/groups/${groupId}` },
        { title: 'Редактировать' },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1 }}>{renderEdit}</Box>
    </PageContainer>
  );
}


