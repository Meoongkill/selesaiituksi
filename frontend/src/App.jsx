import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Dashboard from './pages/member/Dashboard';
import Monitoring from './pages/manager/Monitoring';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['anggota', 'ao', 'bendahara', 'manager']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manager/monitoring"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <Monitoring />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}