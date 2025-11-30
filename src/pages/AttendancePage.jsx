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
  Stack
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import dayjs from 'dayjs';
import { fetchEmployees } from '../store/slices/employeesSlice';

// Массив названий месяцев на русском
const monthNames = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export default function AttendancePage(props) {
  const dispatch = useDispatch();
  
  const { items: employees, loading, error } = useSelector((state) => state.employees);

  const [currentMonth, setCurrentMonth] = React.useState(dayjs());

  const handlePreviousMonth = () => {
    setCurrentMonth((prev) => prev.subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => prev.add(1, 'month'));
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

  // Функция для получения данных посещаемости (заглушка - нужно будет подключить к API)
  const getAttendanceData = (employeeId, day) => {
    // Здесь будет логика получения данных посещаемости из API
    // Пока возвращаем пустую строку или символ
    return '';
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

      {loading && <Typography>Загрузка...</Typography>}
      {error && <Typography color="error">Ошибка: {error}</Typography>}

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
            {employees.map((employee) => (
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
                  return (
                    <TableCell 
                      key={day} 
                      align="center"
                      sx={{ 
                        width: dayColumnWidth,
                        maxWidth: dayColumnWidth,
                        padding: '4px 2px',
                        border: '1px solid',
                        borderColor: 'divider',
                        fontSize: '0.75rem'
                      }}
                    >
                      {getAttendanceData(employee.id, day)}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </MainTemplate>
  );
}
