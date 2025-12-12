import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MainTemplate from '../components/Dashboard';
import { 
  TableContainer, 
  Table, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableBody, 
  Paper,
  Box,
  Typography,
  IconButton,
  Stack,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TextField
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import dayjs from 'dayjs';
import { fetchEmployees } from '../store/slices/employeesSlice';
import { attendanceAPI } from '../api/attendance';
import { shiftsAPI } from '../api/shifts';
import useNotifications from '../hooks/useNotifications/useNotifications';

// Массив названий месяцев на русском
const monthNames = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export default function AttendancePage(props) {
  const dispatch = useDispatch();
  
  const { items: employees, loading, error } = useSelector((state) => state.employees);

  const [currentMonth, setCurrentMonth] = React.useState(dayjs());
  const [attendanceData, setAttendanceData] = React.useState([]);
  const [loadingAttendance, setLoadingAttendance] = React.useState(false);
  const [attendanceError, setAttendanceError] = React.useState(null);
  const [selectedShift, setSelectedShift] = React.useState(null);
  const [deleteMode, setDeleteMode] = React.useState(false);
  const [shifts, setShifts] = React.useState([]);
  const [loadingShifts, setLoadingShifts] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [dialogData, setDialogData] = React.useState(null);
  const [dialogShiftId, setDialogShiftId] = React.useState('');
  const [dialogIsAbsent, setDialogIsAbsent] = React.useState(false);
  const [dialogNotes, setDialogNotes] = React.useState('');
  const [savingAttendance, setSavingAttendance] = React.useState(false);

  const { showNotification } = useNotifications();

  // Загружаем сотрудников при монтировании компонента
  React.useEffect(() => {
    if (employees.length === 0) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, employees.length]);

  // Загружаем смены при монтировании компонента
  React.useEffect(() => {
    const loadShifts = async () => {
      setLoadingShifts(true);
      try {
        const data = await shiftsAPI.getAll();
        setShifts(data);
      } catch (err) {
        console.error('Ошибка загрузки смен:', err);
        showNotification?.('Ошибка загрузки смен', 'error');
      } finally {
        setLoadingShifts(false);
      }
    };

    loadShifts();
  }, [showNotification]);

  // Загружаем данные посещаемости при изменении месяца
  React.useEffect(() => {
    const loadAttendanceData = async () => {
      if (currentMonth) {
        setLoadingAttendance(true);
        setAttendanceError(null);
        try {
          const startDate = currentMonth.startOf('month').format('YYYY-MM-DD');
          const endDate = currentMonth.endOf('month').format('YYYY-MM-DD');
          const data = await attendanceAPI.getByDateRange(startDate, endDate);
          setAttendanceData(data);
        } catch (err) {
          console.error('Ошибка загрузки данных посещаемости:', err);
          setAttendanceError('Не удалось загрузить данные посещаемости');
        } finally {
          setLoadingAttendance(false);
        }
      }
    };

    loadAttendanceData();
  }, [currentMonth]);

  const handlePreviousMonth = () => {
    setCurrentMonth((prev) => prev.subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => prev.add(1, 'month'));
  };

  const handleShiftSelect = (shiftId) => {
    setSelectedShift(shiftId);
    setDeleteMode(false);
  };

  const handleDeleteModeToggle = () => {
    setDeleteMode(prev => !prev);
    setSelectedShift(null);
  };

  // Обработчик клика по ячейке посещаемости
  const handleCellClick = (employeeId, day) => {
    const date = currentMonth.date(day).format('YYYY-MM-DD');
    const existingAttendance = attendanceData.find(
      (a) => a.employeeId === employeeId && a.date === date
    );

    // Если режим удаления активен, удаляем запись
    if (deleteMode) {
      if (existingAttendance) {
        handleDeleteAttendance(existingAttendance.id);
      } else {
        showNotification?.('Нет записи для удаления', 'info');
      }
      return;
    }

    // Если выбрана смена, сразу сохраняем
    if (selectedShift !== null) {
      handleSaveAttendance(employeeId, day, selectedShift, false, '');
      return;
    }

    // Иначе открываем диалог
    setDialogData({ employeeId, day, date, existingAttendance });
    if (existingAttendance) {
      setDialogShiftId(existingAttendance.shiftId?.toString() || '');
      setDialogIsAbsent(existingAttendance.isAbsent || false);
      setDialogNotes(existingAttendance.notes || '');
    } else {
      setDialogShiftId('');
      setDialogIsAbsent(false);
      setDialogNotes('');
    }
    setDialogOpen(true);
  };

  // Функция сохранения/обновления посещаемости
  const handleSaveAttendance = async (employeeId, day, shiftId, isAbsent, notes) => {
    const date = currentMonth.date(day).format('YYYY-MM-DD');
    const existingAttendance = attendanceData.find(
      (a) => a.employeeId === employeeId && a.date === date
    );

    setSavingAttendance(true);
    try {
      const attendanceDataToSave = {
        employeeId,
        date,
        shiftId: isAbsent ? null : (shiftId ? Number(shiftId) : null),
        isAbsent,
        notes,
      };

      if (existingAttendance) {
        // Обновляем существующую запись
        await attendanceAPI.update(existingAttendance.id, attendanceDataToSave);
        showNotification?.('Посещаемость обновлена', 'success');
      } else {
        // Создаем новую запись
        await attendanceAPI.create(attendanceDataToSave);
        showNotification?.('Посещаемость сохранена', 'success');
      }

      // Перезагружаем данные посещаемости
      const startDate = currentMonth.startOf('month').format('YYYY-MM-DD');
      const endDate = currentMonth.endOf('month').format('YYYY-MM-DD');
      const data = await attendanceAPI.getByDateRange(startDate, endDate);
      setAttendanceData(data);

      setDialogOpen(false);
    } catch (err) {
      console.error('Ошибка сохранения посещаемости:', err);
      showNotification?.('Ошибка сохранения посещаемости', 'error');
    } finally {
      setSavingAttendance(false);
    }
  };

  // Обработчик сохранения из диалога
  const handleDialogSave = () => {
    if (dialogData) {
      handleSaveAttendance(
        dialogData.employeeId,
        dialogData.day,
        dialogShiftId,
        dialogIsAbsent,
        dialogNotes
      );
    }
  };

  // Обработчик удаления посещаемости
  const handleDeleteAttendance = async (attendanceId) => {
    try {
      await attendanceAPI.delete(attendanceId);
      showNotification?.('Посещаемость удалена', 'success');

      // Перезагружаем данные посещаемости
      const startDate = currentMonth.startOf('month').format('YYYY-MM-DD');
      const endDate = currentMonth.endOf('month').format('YYYY-MM-DD');
      const data = await attendanceAPI.getByDateRange(startDate, endDate);
      setAttendanceData(data);

      setDialogOpen(false);
    } catch (err) {
      console.error('Ошибка удаления посещаемости:', err);
      showNotification?.('Ошибка удаления посещаемости', 'error');
    }
  };

  const formatMonth = (date) => {
    const month = monthNames[date.month()];
    const year = date.year();
    return `${month} ${year}`;
  };

  // Получаем все дни выбранного месяца
  const getDaysInMonth = (date) => {
    const daysInMonth = date.daysInMonth();
    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const daysInMonth = React.useMemo(() => getDaysInMonth(currentMonth), [currentMonth]);

  // Функция для получения данных посещаемости для конкретного сотрудника и дня
  const getAttendanceData = (employeeId, day) => {
    const date = currentMonth.date(day).format('YYYY-MM-DD');
    const attendance = attendanceData.find(
      (a) => a.employeeId === employeeId && a.date === date
    );

    if (!attendance) {
      return null;
    }

    return attendance;
  };

  // Функция для отображения ячейки посещаемости
  const renderAttendanceCell = (attendance) => {
    if (!attendance) {
      return '';
    }

    if (attendance.isAbsent) {
      return (
        <CancelIcon 
          sx={{ 
            fontSize: '1rem', 
            color: 'error.main',
            verticalAlign: 'middle'
          }} 
        />
      );
    }

    if (attendance.shiftName) {
      return (
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: 0.5
          }}
          
          title={attendance.shiftName}
        >
          {attendance.shiftName}
        </Box>
      );
    }

    return (
      <CheckCircleIcon 
        sx={{ 
          fontSize: '1rem', 
          color: 'success.main',
          verticalAlign: 'middle'
        }} 
      />
    );
  };

  return (
    <MainTemplate {...props}>
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={2} justifyContent="center">
          <IconButton onClick={handlePreviousMonth} aria-label="Предыдущий месяц">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h5" component="h2" sx={{ minWidth: 200, textAlign: 'center' }}>
            {formatMonth(currentMonth)}
          </Typography>
          <IconButton onClick={handleNextMonth} aria-label="Следующий месяц">
            <ArrowForwardIcon />
          </IconButton>
        </Stack>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={2} justifyContent="center" flexWrap="wrap">
          <Typography variant="body2" sx={{ width: '100%', textAlign: 'center', mb: 1 }}>
            Выберите смену для быстрого заполнения или режим удаления (кликните по ячейке):
          </Typography>
          <Button 
            variant={selectedShift === null && !deleteMode ? "contained" : "outlined"} 
            onClick={() => handleShiftSelect(null)}
            size="small"
          >
            Все
          </Button>
          {shifts.map((shift) => (
            <Button
              key={shift.id}
              variant={selectedShift === shift.id ? "contained" : "outlined"}
              onClick={() => handleShiftSelect(shift.id)}
              size="small"
            >
              {shift.name}
            </Button>
          ))}
          <Button
            variant={deleteMode ? "contained" : "outlined"}
            color={deleteMode ? "error" : "inherit"}
            onClick={handleDeleteModeToggle}
            size="small"
            startIcon={<DeleteIcon />}
          >
            Удалить
          </Button>
          {loadingShifts && (
            <CircularProgress size={20} />
          )}
        </Stack>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
          <CircularProgress />
        </Box>
      )}
      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          Ошибка загрузки сотрудников: {error}
        </Typography>
      )}
      {attendanceError && (
        <Typography color="error" sx={{ mb: 2 }}>
          {attendanceError}
        </Typography>
      )}

      <TableContainer 
        component={Paper} 
        sx={{ 
          maxHeight: '80vh', 
          overflow: 'auto',
          width: '100%'
        }}
      >
        <Table 
          stickyHeader 
          size="small" 
          aria-label="attendance table"
          sx={{ 
            tableLayout: 'fixed',
            width: '100%'
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell 
                sx={{ 
                  position: 'sticky', 
                  left: 0, 
                  zIndex: 3, 
                  backgroundColor: 'background.paper',
                  width: '150px',
                  minWidth: '150px'
                }}
              >
                Сотрудник
              </TableCell>
              {daysInMonth.map((day) => {
                // Вычисляем ширину колонки дня: (100% - 150px для колонки сотрудника) / количество дней
                const dayColumnWidth = `calc((100% - 150px) / ${daysInMonth.length})`;
                return (
                  <TableCell 
                    key={day} 
                    align="center"
                    sx={{ 
                      width: dayColumnWidth,
                      minWidth: '30px',
                      maxWidth: dayColumnWidth,
                      padding: '4px 2px',
                      fontSize: '0.75rem'
                    }}
                  >
                    {day}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {loadingAttendance ? (
              <TableRow>
                <TableCell colSpan={daysInMonth.length + 1} align="center" sx={{ py: 4 }}>
                  <CircularProgress size={24} />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Загрузка данных посещаемости...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : employees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={daysInMonth.length + 1} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Нет данных о сотрудниках
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell 
                    component="th" 
                    scope="row"
                    sx={{ 
                      position: 'sticky', 
                      left: 0, 
                      zIndex: 2, 
                      backgroundColor: 'background.paper',
                      fontWeight: 'medium',
                      width: '150px',
                      minWidth: '150px'
                    }}
                  >
                    {employee.firstName} {employee.lastName}
                  </TableCell>
                  {daysInMonth.map((day) => {
                    const dayColumnWidth = `calc((100% - 150px) / ${daysInMonth.length})`;
                    const attendance = getAttendanceData(employee.id, day);
                    return (
                      <TableCell 
                        key={day} 
                        align="center"
                        onClick={() => handleCellClick(employee.id, day)}
                        sx={{ 
                          width: dayColumnWidth,
                          maxWidth: dayColumnWidth,
                          padding: '4px 2px',
                          border: '1px solid',
                          borderColor: 'divider',
                          fontSize: '0.75rem',
                          backgroundColor: attendance?.isAbsent ? 'error.light' : attendance ? 'success.light' : 'transparent',
                          cursor: 'pointer',
                          '&:hover': {
                            backgroundColor: attendance?.isAbsent 
                              ? 'error.main' 
                              : attendance 
                                ? 'success.main' 
                                : 'action.hover',
                            opacity: 0.8
                          }
                        }}
                        title={attendance?.notes || (attendance?.shiftName ? `Смена: ${attendance.shiftName}` : 'Кликните для редактирования')}
                      >
                        {renderAttendanceCell(attendance)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Диалог редактирования посещаемости */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {dialogData?.existingAttendance ? 'Редактировать посещаемость' : 'Добавить посещаемость'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {dialogData && (
              <Typography variant="body2" color="text.secondary">
                Сотрудник: {employees.find(e => e.id === dialogData.employeeId)?.firstName} {employees.find(e => e.id === dialogData.employeeId)?.lastName}
                <br />
                Дата: {dayjs(dialogData.date).format('DD.MM.YYYY')}
              </Typography>
            )}

            <FormControlLabel
              control={
                <Checkbox
                  checked={dialogIsAbsent}
                  onChange={(e) => {
                    setDialogIsAbsent(e.target.checked);
                    if (e.target.checked) {
                      setDialogShiftId('');
                    }
                  }}
                />
              }
              label="Отсутствует"
            />

            {!dialogIsAbsent && (
              <FormControl fullWidth>
                <InputLabel>Смена</InputLabel>
                <Select
                  value={dialogShiftId}
                  label="Смена"
                  onChange={(e) => setDialogShiftId(e.target.value)}
                  disabled={loadingShifts}
                >
                  <MenuItem value="">
                    <em>Без смены</em>
                  </MenuItem>
                  {shifts.map((shift) => (
                    <MenuItem key={shift.id} value={shift.id.toString()}>
                      {shift.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            <TextField
              label="Заметки"
              value={dialogNotes}
              onChange={(e) => setDialogNotes(e.target.value)}
              multiline
              rows={3}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          {dialogData?.existingAttendance && (
            <Button
              onClick={() => handleDeleteAttendance(dialogData.existingAttendance.id)}
              color="error"
              disabled={savingAttendance}
            >
              Удалить
            </Button>
          )}
          <Button onClick={() => setDialogOpen(false)} disabled={savingAttendance}>
            Отмена
          </Button>
          <Button
            onClick={handleDialogSave}
            variant="contained"
            disabled={savingAttendance}
          >
            {savingAttendance ? <CircularProgress size={20} /> : 'Сохранить'}
          </Button>
        </DialogActions>
      </Dialog>
    </MainTemplate>
  );
}
