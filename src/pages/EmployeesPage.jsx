import MainTemplate from '../components/Dashboard';
import EmployeeList from '../components/EmployeeList';

export default function EmployeesPage(props) {
  return (
    <MainTemplate {...props}>
      <EmployeeList />
    </MainTemplate>
  );
}
