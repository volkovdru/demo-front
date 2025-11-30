import MainTemplate from '../components/Dashboard';
import MainGrid from '../components/MainGrid';

export default function DashboardPage(props) {
  return (
    <MainTemplate {...props}>
      <MainGrid />
    </MainTemplate>
  );
}
