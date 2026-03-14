import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import JobListingsPage from './pages/JobListingsPage';
import PostJobPage from './pages/PostJobPage';
import ApplicantsPage from './pages/ApplicantsPage';
import Navbar from './components/Navbar';

// Redirect root "/" based on auth status
function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? '/jobs' : '/login'} replace />;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <Routes>
        {/* Public */}
        <Route path="/login" element={user ? <Navigate to="/jobs" replace /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/jobs" replace /> : <RegisterPage />} />

        {/* Protected — any authenticated user */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <JobListingsPage />
            </ProtectedRoute>
          }
        />

        {/* Protected — RECRUITER only */}
        <Route
          path="/post-job"
          element={
            <ProtectedRoute allowedRoles={['RECRUITER']}>
              <PostJobPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:jobId/applicants"
          element={
            <ProtectedRoute allowedRoles={['RECRUITER']}>
              <ApplicantsPage />
            </ProtectedRoute>
          }
        />

        {/* Fallbacks */}
        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
