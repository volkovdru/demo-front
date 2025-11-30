import MainTemplate from '../components/Dashboard';
import CRUDTableEmployees from '../components/CRUDTableEmployees';

export default function EmployeesPage(props) {
  return (
    <MainTemplate {...props}>
      <CRUDTableEmployees />
    </MainTemplate>
  );
}
