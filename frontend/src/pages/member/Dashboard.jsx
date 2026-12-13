import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Wallet,
    CreditCard,
    ShieldCheck,
    LogOut,
    CheckCircle,
    XCircle,
    PlusCircle,
    BarChart3,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('loans');
    const [savings, setSavings] = useState({ summary: [], history: [] });
    const [loans, setLoans] = useState([]);
    const [message, setMessage] = useState('');

    // Form Pengajuan Pinjaman (Anggota)
    const [loanForm, setLoanForm] = useState({
        product_type: 'platinum',
        principal_amount: 25000000,
        tenor_months: 24,
    });

    // Form Catat Simpanan (Bendahara)
    const [savingForm, setSavingForm] = useState({
        user_id: '',
        saving_type: 'wajib',
        transaction_type: 'deposit',
        amount: 100000,
        notes: '',
    });

    const formatRupiah = (n) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(n || 0);

    const loadData = async () => {
        try {
            const [savRes, loanRes] = await Promise.all([
                api.get('/savings'),
                api.get('/loans'),
            ]);
            setSavings(savRes.data);
            setLoans(loanRes.data);
        } catch (err) {
            console.error('Gagal memuat data dashboard:', err);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const showNotif = (text) => {
        setMessage(text);
        setTimeout(() => setMessage(''), 4000);
    };

    // Anggota: Ajukan Pinjaman
    const handleApplyLoan = async (e) => {
        e.preventDefault();
        try {
            await api.post('/loans/apply', loanForm);
            showNotif('Pengajuan pinjaman berhasil dikirim. Menunggu verifikasi AO.');
            loadData();
        } catch (err) {
            showNotif(err.response?.data?.message || 'Gagal mengajukan pinjaman.');
        }
    };

    // AO / Bendahara / Manager: Approval Berjenjang
    const handleLoanDecision = async (loanId, decision) => {
        try {
            const res = await api.patch(`/loans/${loanId}/status`, { decision });
            showNotif(res.data.message);
            loadData();
        } catch (err) {
            showNotif(err.response?.data?.message || 'Gagal memproses status pinjaman.');
        }
    };

    // Bendahara: Catat Simpanan
    const handleRecordSaving = async (e) => {
        e.preventDefault();
        try {
            await api.post('/savings', savingForm);
            showNotif('Transaksi simpanan berhasil dicatat.');
            setSavingForm({ ...savingForm, notes: '' });
            loadData();
        } catch (err) {
            showNotif(err.response?.data?.message || 'Gagal mencatat simpanan.');
        }
    };

    // Cek apakah role saat ini berhak memproses status pinjaman tertentu
    const canProcessLoan = (status) => {
        if (user?.role === 'ao' && status === 'pending') return true;
        if (user?.role === 'bendahara' && status === 'verified_ao') return true;
        if (user?.role === 'manager' && status === 'reviewed_bendahara') return true;
        return false;
    };

    const statusBadge = (status) => {
        const styles = {
            pending: 'bg-amber-100 text-amber-800',
            verified_ao: 'bg-blue-100 text-blue-800',
            reviewed_bendahara: 'bg-purple-100 text-purple-800',
            approved: 'bg-emerald-100 text-emerald-800',
            rejected: 'bg-red-100 text-red-800',
            paid_off: 'bg-slate-200 text-slate-800',
        };
        return (
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-slate-100'}`}>
                {status.replace('_', ' ').toUpperCase()}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Topbar */}
            <header className="bg-white border-b border-slate-200 px-6 py-4">
                <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold">
                            ABM
                        </div>
                        <div>
                            <h1 className="font-bold text-slate-900 leading-tight">Portal Simpan Pinjam Kopjas ABM</h1>
                            <p className="text-xs text-slate-500">
                                {user?.full_name} • Role: <strong className="uppercase text-emerald-700">{user?.role}</strong> • NIK: {user?.nik_masked}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {user?.role === 'manager' && (
                            <Link
                                to="/manager/monitoring"
                                className="inline-flex items-center gap-1.5 text-sm bg-slate-900 text-white px-3.5 py-2 rounded-lg hover:bg-slate-800"
                            >
                                <BarChart3 className="w-4 h-4" />
                                Monitoring & Audit Log
                            </Link>
                        )}
                        <button
                            onClick={logout}
                            className="inline-flex items-center gap-1.5 text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg font-medium"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
                {/* Notifikasi */}
                {message && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 shrink-0" />
                        <span>{message}</span>
                    </div>
                )}

                {/* Tab Navigasi */}
                <div className="flex gap-2 border-b border-slate-200 pb-3">
                    <button
                        onClick={() => setActiveTab('loans')}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'loans' ? 'bg-emerald-700 text-white' : 'bg-white text-slate-600 border'
                            }`}
                    >
                        <CreditCard className="w-4 h-4" />
                        Pinjaman & Approval
                    </button>
                    <button
                        onClick={() => setActiveTab('savings')}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'savings' ? 'bg-emerald-700 text-white' : 'bg-white text-slate-600 border'
                            }`}
                    >
                        <Wallet className="w-4 h-4" />
                        Simpanan Anggota
                    </button>
                </div>

                {/* TAB 1: PINJAMAN & APPROVAL BERJENJANG */}
                {activeTab === 'loans' && (
                    <div className="space-y-6">
                        {/* Form Pengajuan (Khusus Anggota) */}
                        {user?.role === 'anggota' && (
                            <form
                                onSubmit={handleApplyLoan}
                                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4"
                            >
                                <h2 className="font-bold text-lg flex items-center gap-2">
                                    <PlusCircle className="w-5 h-5 text-emerald-700" />
                                    Ajukan Pinjaman Baru
                                </h2>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 mb-1">Produk</label>
                                        <select
                                            value={loanForm.product_type}
                                            onChange={(e) => setLoanForm({ ...loanForm, product_type: e.target.value })}
                                            className="w-full border rounded-lg p-2.5 text-sm"
                                        >
                                            <option value="platinum">Pinjaman Platinum (12%/thn)</option>
                                            <option value="super_platinum">Pinjaman Super Platinum (14%/thn)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 mb-1">Plafon (Rp)</label>
                                        <input
                                            type="number"
                                            min="5000000"
                                            max="200000000"
                                            step="1000000"
                                            required
                                            value={loanForm.principal_amount}
                                            onChange={(e) => setLoanForm({ ...loanForm, principal_amount: Number(e.target.value) })}
                                            className="w-full border rounded-lg p-2.5 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 mb-1">Tenor (Bulan)</label>
                                        <input
                                            type="number"
                                            min="12"
                                            max="120"
                                            required
                                            value={loanForm.tenor_months}
                                            onChange={(e) => setLoanForm({ ...loanForm, tenor_months: Number(e.target.value) })}
                                            className="w-full border rounded-lg p-2.5 text-sm"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                                >
                                    Kirim Pengajuan
                                </button>
                            </form>
                        )}

                        {/* Tabel Daftar Pinjaman */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                            <h2 className="font-bold text-lg mb-4">Daftar Pinjaman (Alur Maker-Checker-Approver)</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left border-collapse">
                                    <thead className="bg-slate-100 text-slate-700">
                                        <tr>
                                            <th className="p-3 border">ID</th>
                                            {user?.role !== 'anggota' && <th className="p-3 border">Anggota</th>}
                                            <th className="p-3 border">Produk</th>
                                            <th className="p-3 border">Plafon</th>
                                            <th className="p-3 border">Tenor</th>
                                            <th className="p-3 border">Cicilan/Bln</th>
                                            <th className="p-3 border">Status</th>
                                            {user?.role !== 'anggota' && <th className="p-3 border">Aksi</th>}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loans.length === 0 ? (
                                            <tr>
                                                <td colSpan="8" className="p-6 text-center text-slate-500">
                                                    Belum ada data pinjaman.
                                                </td>
                                            </tr>
                                        ) : (
                                            loans.map((loan) => (
                                                <tr key={loan.id} className="hover:bg-slate-50">
                                                    <td className="p-3 border font-mono">#{loan.id}</td>
                                                    {user?.role !== 'anggota' && <td className="p-3 border">{loan.member_name}</td>}
                                                    <td className="p-3 border capitalize">{loan.product_type.replace('_', ' ')}</td>
                                                    <td className="p-3 border font-semibold">{formatRupiah(loan.principal_amount)}</td>
                                                    <td className="p-3 border">{loan.tenor_months} bln</td>
                                                    <td className="p-3 border">{formatRupiah(loan.monthly_installment)}</td>
                                                    <td className="p-3 border">{statusBadge(loan.status)}</td>
                                                    {user?.role !== 'anggota' && (
                                                        <td className="p-3 border">
                                                            {canProcessLoan(loan.status) ? (
                                                                <div className="flex gap-2">
                                                                    <button
                                                                        onClick={() => handleLoanDecision(loan.id, 'approve')}
                                                                        className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-md text-xs font-semibold"
                                                                    >
                                                                        <CheckCircle className="w-3.5 h-3.5" />
                                                                        Setujui
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleLoanDecision(loan.id, 'reject')}
                                                                        className="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs font-semibold"
                                                                    >
                                                                        <XCircle className="w-3.5 h-3.5" />
                                                                        Tolak
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <span className="text-xs text-slate-400">Menunggu tahap lain / Selesai</span>
                                                            )}
                                                        </td>
                                                    )}
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 2: SIMPANAN ANGGOTA */}
                {activeTab === 'savings' && (
                    <div className="space-y-6">
                        {/* Ringkasan Saldo */}
                        <div className="grid md:grid-cols-3 gap-4">
                            {['pokok', 'wajib', 'sukarela'].map((type) => {
                                const found = savings.summary.find((s) => s.saving_type === type);
                                return (
                                    <div key={type} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                                        <p className="text-xs font-semibold uppercase text-slate-500">Simpanan {type}</p>
                                        <p className="text-2xl font-bold text-emerald-700 mt-1">
                                            {formatRupiah(found?.balance || 0)}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Form Catat Simpanan (Khusus Bendahara) */}
                        {user?.role === 'bendahara' && (
                            <form
                                onSubmit={handleRecordSaving}
                                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4"
                            >
                                <h2 className="font-bold text-lg">Catat Transaksi Simpanan (Khusus Bendahara)</h2>
                                <div className="grid md:grid-cols-4 gap-4">
                                    <input
                                        type="number"
                                        required
                                        placeholder="ID Anggota (contoh: 1)"
                                        value={savingForm.user_id}
                                        onChange={(e) => setSavingForm({ ...savingForm, user_id: e.target.value })}
                                        className="border rounded-lg p-2.5 text-sm"
                                    />
                                    <select
                                        value={savingForm.saving_type}
                                        onChange={(e) => setSavingForm({ ...savingForm, saving_type: e.target.value })}
                                        className="border rounded-lg p-2.5 text-sm"
                                    >
                                        <option value="pokok">Simpanan Pokok</option>
                                        <option value="wajib">Simpanan Wajib</option>
                                        <option value="sukarela">Simpanan Sukarela</option>
                                    </select>
                                    <select
                                        value={savingForm.transaction_type}
                                        onChange={(e) => setSavingForm({ ...savingForm, transaction_type: e.target.value })}
                                        className="border rounded-lg p-2.5 text-sm"
                                    >
                                        <option value="deposit">Setoran (Deposit)</option>
                                        <option value="withdraw">Penarikan (Withdraw)</option>
                                    </select>
                                    <input
                                        type="number"
                                        required
                                        min="10000"
                                        placeholder="Nominal (Rp)"
                                        value={savingForm.amount}
                                        onChange={(e) => setSavingForm({ ...savingForm, amount: Number(e.target.value) })}
                                        className="border rounded-lg p-2.5 text-sm"
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Catatan transaksi (opsional)"
                                    value={savingForm.notes}
                                    onChange={(e) => setSavingForm({ ...savingForm, notes: e.target.value })}
                                    className="w-full border rounded-lg p-2.5 text-sm"
                                />
                                <button
                                    type="submit"
                                    className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                                >
                                    Simpan Transaksi
                                </button>
                            </form>
                        )}

                        {/* Riwayat Mutasi */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                            <h2 className="font-bold text-lg mb-4">Riwayat Mutasi Simpanan</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left border-collapse">
                                    <thead className="bg-slate-100 text-slate-700">
                                        <tr>
                                            <th className="p-3 border">Tanggal</th>
                                            <th className="p-3 border">Jenis</th>
                                            <th className="p-3 border">Tipe</th>
                                            <th className="p-3 border">Nominal</th>
                                            <th className="p-3 border">Dicatat Oleh</th>
                                            <th className="p-3 border">Catatan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {savings.history.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="p-6 text-center text-slate-500">
                                                    Belum ada riwayat transaksi simpanan.
                                                </td>
                                            </tr>
                                        ) : (
                                            savings.history.map((trx) => (
                                                <tr key={trx.id} className="hover:bg-slate-50">
                                                    <td className="p-3 border">{new Date(trx.created_at).toLocaleDateString('id-ID')}</td>
                                                    <td className="p-3 border capitalize">{trx.saving_type}</td>
                                                    <td className="p-3 border">
                                                        <span
                                                            className={`px-2 py-0.5 rounded text-xs font-semibold ${trx.transaction_type === 'deposit'
                                                                    ? 'bg-emerald-100 text-emerald-800'
                                                                    : 'bg-red-100 text-red-800'
                                                                }`}
                                                        >
                                                            {trx.transaction_type.toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 border font-semibold">{formatRupiah(trx.amount)}</td>
                                                    <td className="p-3 border">{trx.recorded_by_name || '-'}</td>
                                                    <td className="p-3 border text-slate-500">{trx.notes || '-'}</td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}