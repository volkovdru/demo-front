import MainTemplate from '../components/Dashboard';
import CRUDTableCities from '../components/CRUDTableCities';

export default function CitiesPage(props) {
  return (
    <MainTemplate {...props}>
      <CRUDTableCities />
    </MainTemplate>
  );
}
