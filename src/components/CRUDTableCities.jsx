import React from 'react';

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
import { useNavigate } from 'react-router-dom';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import { citiesAPI } from '../api/cities';
import PageContainer from './PageContainer';

const INITIAL_PAGE_SIZE = 10;

// Форма создания/редактирования города
const CRUDTableCities = () => {
  const dialogs = useDialogs();
  const notifications = useNotifications();

  const [rowsState, setRowsState] = React.useState({
    rows: [],
    rowCount: 0,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const navigate = useNavigate();

  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const cities = await citiesAPI.getAll();
      setRowsState({
        rows: cities,
        rowCount: cities.length,
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Ошибка при загрузке городов';
      setError(errorMessage);
      notifications.show(errorMessage, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  }, [notifications]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = React.useCallback(() => {
    if (!isLoading) {
      loadData();
    }
  }, [isLoading, loadData]);

  const handleCreateClick = React.useCallback(() => {
    navigate('/dict/cities/new');
  }, [navigate]);

  const handleRowEdit = React.useCallback(
    (city) => () => {
      navigate(`/dict/cities/${city.id}/edit`);
    },
    [navigate]
  );

  const handleRowDelete = React.useCallback(
    (city) => async () => {
      const confirmed = await dialogs.confirm(
        `Вы действительно хотите удалить город "${city.name}"?`,
        {
          title: 'Удалить город?',
          severity: 'error',
          okText: 'Удалить',
          cancelText: 'Отмена',
        }
      );

      if (confirmed) {
        setIsLoading(true);
        try {
          await citiesAPI.delete(Number(city.id));
          notifications.show('Город успешно удален', {
            severity: 'success',
            autoHideDuration: 3000,
          });
          loadData();
        } catch (err) {
          const errorMessage =
            err.response?.data?.message || err.message || 'Ошибка при удалении города';
          notifications.show(errorMessage, {
            severity: 'error',
            autoHideDuration: 5000,
          });
        } finally {
          setIsLoading(false);
        }
      }
    },
    [dialogs, notifications, loadData]
  );

  const columns = React.useMemo(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        type: 'number',
      },
      {
        field: 'name',
        headerName: 'Название',
        flex: 1,
        minWidth: 200,
      },
      {
        field: 'timezone',
        headerName: 'Часовой пояс',
        width: 150,
      },
      {
        field: 'actions',
        type: 'actions',
        headerName: 'Действия',
        width: 120,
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
    [handleRowEdit, handleRowDelete]
  );

  const pageTitle = 'Города';

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title="Обновить данные" placement="right" enterDelay={1000}>
            <div>
              <IconButton size="small" aria-label="refresh" onClick={handleRefresh} disabled={isLoading}>
                <RefreshIcon />
              </IconButton>
            </div>
          </Tooltip>
          <Button
            variant="contained"
            onClick={handleCreateClick}
            startIcon={<AddIcon />}
            disabled={isLoading}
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
            paginationMode="client"
            disableRowSelectionOnClick
            loading={isLoading}
            initialState={{
              pagination: { paginationModel: { pageSize: INITIAL_PAGE_SIZE } },
            }}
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
};

export default CRUDTableCities;
