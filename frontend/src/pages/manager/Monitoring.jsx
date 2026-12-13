import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Monitoring() {
    const { user, logout } = useAuth();
    const [stats, setStats] = useState(null);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const [statsRes, logsRes] = await Promise.all([
                api.get('/monitoring/stats'),
                api.get('/monitoring/audit-logs'),
            ]);
            setStats(statsRes.data);
            setLogs(logsRes.data);
        };
        loadData();
    }, []);

    const formatRupiah = (n) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                    <div>
                        <h1 className="text-xl font-bold">Dashboard Monitoring & Keamanan (Manager)</h1>
                        <p className="text-xs text-slate-500">
                            Login sebagai: {user?.full_name} | NIK (Masked): {user?.nik_masked}
                        </p>
                    </div>
                    <button onClick={logout} className="text-sm text-red-600 font-medium hover:underline">
                        Logout
                    </button>
                </div>

                {stats && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border">
                            <p className="text-xs text-slate-500">Total Simpanan</p>
                            <p className="text-lg font-bold text-emerald-700">{formatRupiah(stats.total_savings)}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border">
                            <p className="text-xs text-slate-500">Pinjaman Aktif</p>
                            <p className="text-lg font-bold text-blue-700">{formatRupiah(stats.total_active_loans)}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border">
                            <p className="text-xs text-slate-500">Antrean Approval</p>
                            <p className="text-lg font-bold text-amber-600">{stats.pending_approvals} Pengajuan</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border">
                            <p className="text-xs text-slate-500">Angsuran Menunggak</p>
                            <p className="text-lg font-bold text-red-600">{stats.overdue_installments} Tagihan</p>
                        </div>
                    </div>
                )}

                <div className="bg-white p-5 rounded-xl shadow-sm border">
                    <h2 className="font-bold text-lg mb-3">Audit Trail Sistem (Read-Only)</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                    <th className="p-2 border">Waktu</th>
                                    <th className="p-2 border">User / Role</th>
                                    <th className="p-2 border">Aksi</th>
                                    <th className="p-2 border">IP Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50">
                                        <td className="p-2 border">{new Date(log.created_at).toLocaleString('id-ID')}</td>
                                        <td className="p-2 border">{log.full_name || 'Guest'} ({log.role || '-'})</td>
                                        <td className="p-2 border font-mono text-xs">{log.action}</td>
                                        <td className="p-2 border font-mono text-xs">{log.ip_address}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}