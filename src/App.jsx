import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import './App.css';
import MainTemplate from './components/Dashboard';
import Signout from './components/Signout';
import MainGrid from './components/MainGrid';
import CitiesPage from './pages/CitiesPage';
import EmployeesPage from './pages/EmployeesPage';
import GroupsPage from './pages/GroupsPage';
import DialogsProvider from './hooks/useDialogs/DialogsProvider';
import NotificationsProvider from './hooks/useNotifications/NotificationsProvider';

import ShiftsPage from './pages/ShiftsPage';
import AttendancePage from './pages/AttendancePage';
import EmployeesLoader from './components/EmployeesLoader';
import EmployeeCreate from './components/EmployeeCreate';
import EmployeeEdit from './components/EmployeeEdit';
import GroupCreate from './components/GroupCreate';
import GroupEdit from './components/GroupEdit';
import ShiftCreate from './components/ShiftCreate';
import ShiftEdit from './components/ShiftEdit';
import CityCreate from './components/CityCreate';
import CityEdit from './components/CityEdit';
import Test from './components/Test';


// Компонент для главной страницы с редиректом
const Home = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={6} className="text-center">
              <Spinner animation="border" variant="light" className="mb-3" />
              <p className="text-white">Загрузка...</p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return isAuthenticated ? (
    <Navigate to="/" replace />
  ) : (
    <Navigate to="/login" replace />
  );
};

function App() {
  return (
    <AuthProvider>
      <DialogsProvider>
        <NotificationsProvider>
          <EmployeesLoader />
          <Router>
            <div className="app">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <MainTemplate>
                      <MainGrid />
                    </MainTemplate>
                  } 
                />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/signout" element={<Signout />} />
                <Route path="/dict/cities" element={<CitiesPage />} />
                <Route 
                  path="/dict/cities/new" 
                  element={
                    <MainTemplate>
                      <CityCreate />
                    </MainTemplate>
                  } 
                />
                <Route 
                  path="/dict/cities/:cityId/edit" 
                  element={
                    <MainTemplate>
                      <CityEdit />
                    </MainTemplate>
                  } 
                />
                <Route path="/dict/employees" element={<EmployeesPage />} />
                <Route 
                  path="/dict/employees/new" 
                  element={
                    <MainTemplate>
                      <EmployeeCreate />
                    </MainTemplate>
                  } 
                />
                <Route 
                  path="/dict/employees/:employeeId/edit" 
                  element={
                    <MainTemplate>
                      <EmployeeEdit />
                    </MainTemplate>
                  } 
                />
                <Route 
                  path="/dict/test" 
                  element={
                    <MainTemplate>
                      <Test />
                    </MainTemplate>
                  } 
                />
                <Route path="/dict/groups" element={<GroupsPage />} />
                <Route 
                  path="/dict/groups/new" 
                  element={
                    <MainTemplate>
                      <GroupCreate />
                    </MainTemplate>
                  } 
                />
                <Route 
                  path="/dict/groups/:groupId/edit" 
                  element={
                    <MainTemplate>
                      <GroupEdit />
                    </MainTemplate>
                  } 
                />
                <Route path="/dict/shifts" element={<ShiftsPage />} />
                <Route 
                  path="/dict/shifts/new" 
                  element={
                    <MainTemplate>
                      <ShiftCreate />
                    </MainTemplate>
                  } 
                />
                <Route 
                  path="/dict/shifts/:shiftId/edit" 
                  element={
                    <MainTemplate>
                      <ShiftEdit />
                    </MainTemplate>
                  } 
                />
                <Route path="/attendance" element={<AttendancePage />} />
                <Route 
                  path="/analytics" 
                  element={
                    <ProtectedRoute>
                      <MainTemplate>
                        {/* Контент страницы Analytics */}
                        <div>Analytics Page Content</div>
                      </MainTemplate>
                    </ProtectedRoute>
                  } 
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <MainTemplate>
                        <Profile />
                      </MainTemplate>
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </Router>
        </NotificationsProvider>
      </DialogsProvider>
    </AuthProvider>
  );
}

export default App;

