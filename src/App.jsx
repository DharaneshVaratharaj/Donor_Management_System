import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import HomePage from './pages/HomePage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import DonorPage from './pages/DonorPage.jsx';
import PatientPage from './pages/PatientPage.jsx';
import RequestsPage from './pages/RequestsPage.jsx';
import MatchingPage from './pages/MatchingPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import HospitalDashboardPage from './pages/HospitalDashboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { useAuth } from './context/useAuth.js';

function ProtectedRoute({ roles, children }) {
  const { authSession } = useAuth();
  const allowedRoles = Array.isArray(roles) ? roles : roles ? [roles] : null;

  if (!authSession?.token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(authSession.role)) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute roles="admin"><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="/hospital" element={<ProtectedRoute roles={['admin', 'hospital']}><HospitalDashboardPage /></ProtectedRoute>} />
        <Route
          path="/donors"
          element={
            <ProtectedRoute roles={['admin', 'donor']}>
              <DonorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients"
          element={
            <ProtectedRoute roles={['admin', 'patient']}>
              <PatientPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/requests"
          element={
            <ProtectedRoute roles={['admin', 'patient']}>
              <RequestsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/matching"
          element={
            <ProtectedRoute roles={['admin', 'patient']}>
              <MatchingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <NotificationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute roles="admin">
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}