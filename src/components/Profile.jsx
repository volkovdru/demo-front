import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/auth';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge } from 'react-bootstrap';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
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

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={8} lg={6}>
              <Card className="shadow">
                <Card.Body className="p-5 text-center">
                  <Spinner animation="border" variant="primary" className="mb-3" />
                  <p>Загрузка профиля...</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  if (error && !profileData) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={8} lg={6}>
              <Card className="shadow">
                <Card.Body className="p-5 text-center">
                  <Alert variant="danger" className="mb-3">
                    {error}
                  </Alert>
                  <Button variant="danger" onClick={handleLogout}>
                    Выйти
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // Используем данные из API, если они загружены, иначе из контекста
  const displayUser = profileData || user;

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="shadow">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px', fontSize: '36px', fontWeight: 'bold' }}>
                    {displayUser?.firstName?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <Card.Title as="h1" className="mb-0">Личный кабинет</Card.Title>
                </div>

                {error && (
                  <Alert variant="warning" className="mb-3">
                    {error}
                  </Alert>
                )}

                <div className="mb-4">
                  <div className="mb-3">
                    <small className="text-muted text-uppercase">ID</small>
                    <p className="mb-0 fw-bold">{displayUser?.id || '—'}</p>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted text-uppercase">Email</small>
                    <p className="mb-0 fw-bold">{displayUser?.email || '—'}</p>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted text-uppercase">Имя</small>
                    <p className="mb-0 fw-bold">{displayUser?.firstName || '—'}</p>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted text-uppercase">Фамилия</small>
                    <p className="mb-0 fw-bold">{displayUser?.lastName || '—'}</p>
                  </div>

                  {displayUser?.roles && Array.isArray(displayUser.roles) && displayUser.roles.length > 0 && (
                    <div className="mb-3">
                      <small className="text-muted text-uppercase">Роли</small>
                      <div className="mt-2">
                        {displayUser.roles.map((role, index) => (
                          <Badge key={index} bg="primary" className="me-2">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                  <Button variant="outline-secondary" onClick={loadProfile} disabled={loading}>
                    {loading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        Обновление...
                      </>
                    ) : (
                      'Обновить данные'
                    )}
                  </Button>
                  <Button variant="danger" onClick={handleLogout}>
                    Выйти
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;

