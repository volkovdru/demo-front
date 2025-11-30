import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchEmployees } from '../store/slices/employeesSlice';

export default function EmployeesLoader() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Загружаем employees при монтировании компонента
    dispatch(fetchEmployees());
  }, [dispatch]);

  return null; // Компонент не рендерит ничего
}
