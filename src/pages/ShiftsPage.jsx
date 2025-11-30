import MainTemplate from '../components/Dashboard';
import CRUDTableShifts from '../components/CRUDTableShifts';

export default function ShiftsPage(props) {
  return (
    <MainTemplate {...props}>
      <CRUDTableShifts />
    </MainTemplate>
  );
}
