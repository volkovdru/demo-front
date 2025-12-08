import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import { DataGrid, GridActionsCellItem, gridClasses } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { employeesAPI } from '../api/employees';
import PageContainer from './PageContainer';

const INITIAL_PAGE_SIZE = 10;

export default function EmployeeList() {
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [paginationModel, setPaginationModel] = React.useState({
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 0,
    pageSize: searchParams.get('pageSize')
      ? Number(searchParams.get('pageSize'))
      : INITIAL_PAGE_SIZE,
  });
  const [filterModel, setFilterModel] = React.useState(
    searchParams.get('filter')
      ? JSON.parse(searchParams.get('filter') ?? '')
      : { items: [] },
  );
  const [sortModel, setSortModel] = React.useState(
    searchParams.get('sort') ? JSON.parse(searchParams.get('sort') ?? '') : [],
  );

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const handlePaginationModelChange = React.useCallback(
    (model) => {
      setPaginationModel(model);

      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set('page', String(model.page));
      newSearchParams.set('pageSize', String(model.pageSize));
      setSearchParams(newSearchParams);
    },
    [searchParams, setSearchParams],
  );

  const handleFilterModelChange = React.useCallback(
    (model) => {
      setFilterModel(model);

      const newSearchParams = new URLSearchParams(searchParams);
      if (
        model.items.length > 0 ||
        (model.quickFilterValues && model.quickFilterValues.length > 0)
      ) {
        newSearchParams.set('filter', JSON.stringify(model));
      } else {
        newSearchParams.delete('filter');
      }
      setSearchParams(newSearchParams);
    },
    [searchParams, setSearchParams],
  );

  const handleSortModelChange = React.useCallback(
    (model) => {
      setSortModel(model);

      const newSearchParams = new URLSearchParams(searchParams);
      if (model.length > 0) {
        newSearchParams.set('sort', JSON.stringify(model));
      } else {
        newSearchParams.delete('sort');
      }
      setSearchParams(newSearchParams);
    },
    [searchParams, setSearchParams],
  );

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const employees = await employeesAPI.getAll();
      
      // Применяем сортировку на клиенте
      let sortedEmployees = [...employees];
      if (sortModel.length > 0) {
        const sort = sortModel[0];
        sortedEmployees.sort((a, b) => {
          const aValue = a[sort.field];
          const bValue = b[sort.field];
          const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
          return sort.sort === 'desc' ? -comparison : comparison;
        });
      }

      // Применяем фильтрацию на клиенте
      let filteredEmployees = sortedEmployees;
      if (filterModel.items && filterModel.items.length > 0) {
        filteredEmployees = sortedEmployees.filter((row) => {
          return filterModel.items.every((filter) => {
            const value = row[filter.field];
            const filterValue = filter.value;
            
            if (filter.operator === 'contains') {
              return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
            }
            if (filter.operator === 'equals') {
              return String(value) === String(filterValue);
            }
            if (filter.operator === 'startsWith') {
              return String(value).toLowerCase().startsWith(String(filterValue).toLowerCase());
            }
            return true;
          });
        });
      }

      // Применяем пагинацию
      const start = paginationModel.page * paginationModel.pageSize;
      const end = start + paginationModel.pageSize;
      const paginatedEmployees = filteredEmployees.slice(start, end);

      setRowsState({
        rows: paginatedEmployees,
        rowCount: filteredEmployees.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке сотрудников';
      setError(errorMessage);
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  }, [paginationModel, sortModel, filterModel, notifications]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = React.useCallback(() => {
    if (!isLoading) {
      loadData();
    }
  }, [isLoading, loadData]);

  const handleRowClick = React.useCallback(
    ({ row }) => {
      navigate(`/dict/employees/${row.id}`);
    },
    [navigate],
  );

  const handleCreateClick = React.useCallback(() => {
    navigate('/dict/employees/new');
  }, [navigate]);

  const handleRowEdit = React.useCallback(
    (employee) => () => {
      navigate(`/dict/employees/${employee.id}/edit`);
    },
    [navigate],
  );

  const handleRowDelete = React.useCallback(
    (employee) => async () => {
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить сотрудника "${employee.firstName} ${employee.lastName}"?`,
        {
          title: 'Удалить сотрудника?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        },
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await employeesAPI.delete(Number(employee.id));

          notifications.show('Сотрудник успешно удален', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (deleteError) {
          const errorMessage =
            deleteError.response?.data?.message || deleteError.message || 'Ошибка при удалении сотрудника';
          notifications.show(errorMessage, {
            severity: 'error',
            autoHideDuration: 3000,
          });
        } finally {
          setIsLoading(false);
        }
      }
    },
    [dialogs, notifications, loadData],
  );

  const initialState = React.useMemo(
    () => ({
      pagination: { paginationModel: { pageSize: INITIAL_PAGE_SIZE } },
    }),
    [],
  );

  const columns = React.useMemo(
    () => [
      { field: 'id', headerName: 'ID', width: 80, type: 'number' },
      { field: 'firstName', headerName: 'Имя', width: 140 },
      { field: 'lastName', headerName: 'Фамилия', width: 140 },
      { field: 'middleName', headerName: 'Отчество', width: 140 },
      {
        field: 'birthDate',
        headerName: 'Дата рождения',
        type: 'date',
        valueGetter: (value) => value && new Date(value),
        width: 140,
      },
      { field: 'position', headerName: 'Должность', width: 160 },
      { field: 'groupName', headerName: 'Группа', width: 160 },
      { field: 'cityName', headerName: 'Город', width: 160 },
      {
        field: 'actions',
        type: 'actions',
        flex: 1,
        align: 'right',
        getActions: ({ row }) => [
          <GridActionsCellItem
            key="edit-item"
            icon={<EditIcon />}
            label="Редактировать"
            onClick={handleRowEdit(row)}
          />,
          <GridActionsCellItem
            key="delete-item"
            icon={<DeleteIcon />}
            label="Удалить"
            onClick={handleRowDelete(row)}
          />,
        ],
      },
    ],
    [handleRowEdit, handleRowDelete],
  );

  const pageTitle = 'Сотрудники';

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title="Обновить данные" placement="right" enterDelay={1000}>
            <div>
              <IconButton size="small" aria-label="refresh" onClick={handleRefresh}>
                <RefreshIcon />
              </IconButton>
            </div>
          </Tooltip>
          <Button
            variant="contained"
            onClick={handleCreateClick}
            startIcon={<AddIcon />}
          >
            Создать
          </Button>
        </Stack>
      }
    >
      <Box sx={{ flex: 1, width: '100%' }}>
        {error ? (
          <Box sx={{ flexGrow: 1 }}>
            <Alert severity="error">{error}</Alert>
          </Box>
        ) : (
          <DataGrid
            rows={rowsState.rows}
            rowCount={rowsState.rowCount}
            columns={columns}
            pagination
            sortingMode="client"
            filterMode="client"
            paginationMode="server"
            paginationModel={paginationModel}
            onPaginationModelChange={handlePaginationModelChange}
            sortModel={sortModel}
            onSortModelChange={handleSortModelChange}
            filterModel={filterModel}
            onFilterModelChange={handleFilterModelChange}
            disableRowSelectionOnClick
            onRowClick={handleRowClick}
            loading={isLoading}
            initialState={initialState}
            showToolbar
            pageSizeOptions={[5, INITIAL_PAGE_SIZE, 25]}
            sx={{
              [`& .${gridClasses.columnHeader}, & .${gridClasses.cell}`]: {
                outline: 'transparent',
              },
              [`& .${gridClasses.columnHeader}:focus-within, & .${gridClasses.cell}:focus-within`]:
                {
                  outline: 'none',
                },
              [`& .${gridClasses.row}:hover`]: {
                cursor: 'pointer',
              },
            }}
            slotProps={{
              loadingOverlay: {
                variant: 'circular-progress',
                noRowsVariant: 'circular-progress',
              },
              baseIconButton: {
                size: 'small',
              },
              basePopper: {
                placement: 'bottom-start',
                disablePortal: false,
                modifiers: [
                  {
                    name: 'offset',
                    options: {
                      offset: [0, -4],
                    },
                  },
                  {
                    name: 'preventOverflow',
                    enabled: true,
                    options: {
                      boundary: 'clippingParents',
                      padding: 8,
                    },
                  },
                  {
                    name: 'flip',
                    enabled: true,
                  },
                ],
              },
            }}
          />
        )}
      </Box>
    </PageContainer>
  );
}

