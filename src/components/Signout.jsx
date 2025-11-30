import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';

const Signout = () => {
  const navigate = useNavigate();
  const { logout, isAuthenticated } = useAuth();

  useEffect(() => {
    // Если пользователь не авторизован, перенаправляем на страницу входа
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    // Выполняем выход
    const performLogout = () => {
      logout();
      // Небольшая задержка для визуального эффекта
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 500);
    };

    performLogout();
  }, [logout, isAuthenticated, navigate]);

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={6} lg={4}>
            <Card className="shadow">
              <Card.Body className="p-4 text-center">
                <Spinner animation="border" variant="primary" className="mb-3" />
                <Card.Title as="h3" className="mb-3">Выход из системы</Card.Title>
                <p className="text-muted mb-0">Выполняется выход из вашего аккаунта...</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Signout;
