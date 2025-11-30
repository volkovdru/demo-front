import MainTemplate from '../components/Dashboard';
import CRUDTableGroups from '../components/CRUDTableGroups';

export default function GroupsPage(props) {
  return (
    <MainTemplate {...props}>
      <CRUDTableGroups />
    </MainTemplate>
  );
}
