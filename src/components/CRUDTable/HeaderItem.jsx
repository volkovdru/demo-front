import { styled } from '@mui/material/styles';
import TableItem from './Item';

const TableHeaderItem = styled(TableItem)(({ theme }) => ({
  backgroundColor: '#f5f5f5',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  fontWeight: 'bold',
  color: (theme.vars ?? theme).palette.text.primary,
  borderTop: '1px solid #e0e0e0',
  borderRadius: 0,
  ...theme.applyStyles('dark', {
    borderTop: '1px solid #333',
    color: (theme.vars ?? theme).palette.text.primary,
  }),
}));

export default TableHeaderItem;
