import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const TableItem = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
  borderRadius: 0,
  borderBottom: '1px solid #e0e0e0',
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
    borderBottom: '1px solid #333',
  }),
}));

export default TableItem;
