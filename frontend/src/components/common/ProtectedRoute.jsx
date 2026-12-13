import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, loading } = useAuth();

    if (loading) return <div className="p-8 text-center">Memuat sesi...</div>;
    if (!user) return <Navigate to="/login" replace />;

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return (
            <div className="p-8 text-center text-red-600">
                <h2 className="text-xl font-bold">403 - Akses Ditolak</h2>
                <p>Peran Anda ({user.role}) tidak memiliki izin untuk membuka halaman ini.</p>
            </div>
        );
    }

    return children;
}