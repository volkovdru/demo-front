import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function ForgotPassword({ open, handleClose }) {
  const [email, setEmail] = React.useState('');
  const [emailError, setEmailError] = React.useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError(true);
      return;
    }
    // Здесь можно добавить логику восстановления пароля
    alert('Инструкции по восстановлению пароля отправлены на ' + email);
    handleClose();
    setEmail('');
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Восстановление пароля</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Введите ваш email адрес, и мы отправим вам инструкции по восстановлению пароля.
          </DialogContentText>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <FormLabel htmlFor="reset-email">Email</FormLabel>
            <TextField
              autoFocus
              error={emailError}
              helperText={emailError ? 'Введите корректный email адрес' : ''}
              margin="dense"
              id="reset-email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              fullWidth
              variant="outlined"
              placeholder="your@email.com"
            />
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Отмена</Button>
          <Button type="submit" variant="contained">
            Отправить
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
