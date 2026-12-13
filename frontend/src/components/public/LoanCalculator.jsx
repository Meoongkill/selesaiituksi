import { useState } from 'react';

export default function LoanCalculator() {
    const [product, setProduct] = useState('platinum');
    const [amount, setAmount] = useState(50000000);
    const [tenor, setTenor] = useState(36);

    const interestRate = product === 'super_platinum' ? 14 : 12;
    const totalInterest = amount * (interestRate / 100) * (tenor / 12);
    const monthlyInstallment = Math.round((amount + totalInterest) / tenor);

    const formatRupiah = (num) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 max-w-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Simulasi Kredit Pensiunan</h3>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Produk Pinjaman</label>
                    <select
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="w-full border rounded-lg p-2.5 text-sm"
                    >
                        <option value="platinum">Pinjaman Platinum (Usia 45–85 Thn | Bunga 12%/thn)</option>
                        <option value="super_platinum">Pinjaman Super Platinum (Usia 86–95 Thn | Bunga 14%/thn)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Plafon Pinjaman: <span className="font-bold text-emerald-700">{formatRupiah(amount)}</span>
                    </label>
                    <input
                        type="range"
                        min="5000000"
                        max="200000000"
                        step="5000000"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Tenor: <span className="font-bold text-emerald-700">{tenor} Bulan</span>
                    </label>
                    <input
                        type="range"
                        min="12"
                        max="120"
                        step="6"
                        value={tenor}
                        onChange={(e) => setTenor(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                    />
                </div>

                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200 mt-4">
                    <p className="text-xs text-emerald-800 uppercase font-semibold">Estimasi Angsuran / Bulan</p>
                    <p className="text-2xl font-bold text-emerald-700">{formatRupiah(monthlyInstallment)}</p>
                </div>
            </div>
        </div>
    );
}