import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/auth';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import MuiCard from '@mui/material/Card';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import CircularProgress from '@mui/material/CircularProgress';
import AppTheme from '../shared-theme/AppTheme';
import ColorModeSelect from '../shared-theme/ColorModeSelect';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const ProfileContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  position: 'relative',
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

const InfoItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(1.5, 0),
}));

const InfoLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.75rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  color: theme.palette.text.secondary,
}));

const InfoValue = styled(Typography)(({ theme }) => ({
  fontSize: '1rem',
  fontWeight: 500,
  color: theme.palette.text.primary,
}));

export default function Profile(props) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [profileData, setProfileData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError('');

      // Загружаем актуальные данные профиля с сервера
      const data = await authAPI.getProfile();
      setProfileData(data);
    } catch (err) {
      console.error('Ошибка загрузки профиля:', err);
      setError('Не удалось загрузить данные профиля');

      // Если ошибка 401, logout будет выполнен автоматически через interceptor
      if (err.response?.status === 401) {
        setTimeout(() => {
          navigate('/login', { replace: true });
        }, 1000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Используем данные из API, если они загружены, иначе из контекста
  const displayUser = profileData || user;

  // Получаем инициалы для аватара
  const getInitials = () => {
    if (displayUser?.firstName && displayUser?.lastName) {
      return `${displayUser.firstName[0]}${displayUser.lastName[0]}`.toUpperCase();
    }
    if (displayUser?.firstName) {
      return displayUser.firstName[0].toUpperCase();
    }
    if (displayUser?.email) {
      return displayUser.email[0].toUpperCase();
    }
    return 'U';
  };

  if (loading && !profileData) {
    return (
      <AppTheme {...props}>
        <CssBaseline enableColorScheme />
        <ProfileContainer direction="column" justifyContent="center" alignItems="center">
          <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
          <Card variant="outlined">
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <CircularProgress />
              <Typography>Загрузка профиля...</Typography>
            </Box>
          </Card>
        </ProfileContainer>
      </AppTheme>
    );
  }

  if (error && !profileData) {
    return (
      <AppTheme {...props}>
        <CssBaseline enableColorScheme />
        <ProfileContainer direction="column" justifyContent="center" alignItems="center">
          <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
          <Card variant="outlined">
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {error}
            </Alert>
            <Button variant="contained" color="error" fullWidth onClick={handleLogout}>
              Выйти
            </Button>
          </Card>
        </ProfileContainer>
      </AppTheme>
    );
  }

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <ProfileContainer direction="column" justifyContent="space-between">
        <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
        <Card variant="outlined">
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                fontSize: '2rem',
                fontWeight: 'bold',
                bgcolor: 'primary.main',
                mb: 2,
              }}
            >
              {getInitials()}
            </Avatar>
            <Typography
              component="h1"
              variant="h4"
              sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)', textAlign: 'center' }}
            >
              Личный кабинет
            </Typography>
          </Box>

          {error && (
            <Alert severity="warning" sx={{ width: '100%' }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <InfoItem>
              <InfoLabel>ID</InfoLabel>
              <InfoValue>{displayUser?.id || '—'}</InfoValue>
            </InfoItem>

            <Divider />

            <InfoItem>
              <InfoLabel>Email</InfoLabel>
              <InfoValue>{displayUser?.email || '—'}</InfoValue>
            </InfoItem>

            <Divider />

            <InfoItem>
              <InfoLabel>Имя</InfoLabel>
              <InfoValue>{displayUser?.firstName || '—'}</InfoValue>
            </InfoItem>

            <Divider />

            <InfoItem>
              <InfoLabel>Фамилия</InfoLabel>
              <InfoValue>{displayUser?.lastName || '—'}</InfoValue>
            </InfoItem>

            {displayUser?.roles && Array.isArray(displayUser.roles) && displayUser.roles.length > 0 && (
              <>
                <Divider />
                <InfoItem>
                  <InfoLabel>Роли</InfoLabel>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                    {displayUser.roles.map((role, index) => (
                      <Chip
                        key={index}
                        label={role}
                        color="primary"
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </InfoItem>
              </>
            )}
          </Box>

          <Divider sx={{ my: 1 }} />

          <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
            <Button
              variant="outlined"
              onClick={loadProfile}
              disabled={loading}
              sx={{ flex: 1 }}
            >
              {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={16} color="inherit" />
                  Обновление...
                </Box>
              ) : (
                'Обновить данные'
              )}
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
              sx={{ flex: 1 }}
            >
              Выйти
            </Button>
          </Stack>
        </Card>
      </ProfileContainer>
    </AppTheme>
  );
}

