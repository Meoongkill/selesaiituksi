import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ShieldCheck,
    Award,
    TrendingUp,
    Users,
    CheckCircle2,
    Building2,
    FileText,
    CreditCard,
    MapPin,
    Phone,
    Mail,
    Clock,
    Star,
    ArrowRight,
    Lock,
} from 'lucide-react';
import LoanCalculator from '../../components/public/LoanCalculator';

export default function Home() {
    const [contactSent, setContactSent] = useState(false);

    const handleContactSubmit = (e) => {
        e.preventDefault();
        setContactSent(true);
        setTimeout(() => setContactSent(false), 4000);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans scroll-smooth">
            {/* 1. NAVBAR */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
                            ABM
                        </div>
                        <div>
                            <p className="font-bold text-slate-900 leading-none">Anugerah Berkah Mandiri</p>
                            <p className="text-xs text-emerald-700 font-medium mt-0.5">Koperasi Jasa</p>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                        <a href="#beranda" className="hover:text-emerald-700 transition">Beranda</a>
                        <a href="#tentang" className="hover:text-emerald-700 transition">Tentang Kami</a>
                        <a href="#legalitas" className="hover:text-emerald-700 transition">Legalitas</a>
                        <a href="#produk" className="hover:text-emerald-700 transition">Produk & Simulasi</a>
                        <a href="#pengurus" className="hover:text-emerald-700 transition">Pengurus</a>
                        <a href="#kontak" className="hover:text-emerald-700 transition">Hubungi Kami</a>
                    </nav>

                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition"
                    >
                        <Lock className="w-4 h-4" />
                        Portal Simpan Pinjam
                    </Link>
                </div>
            </header>

            {/* 2. HERO SECTION & RINGKASAN KINERJA 2026 */}
            <section id="beranda" className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-emerald-800/70 text-emerald-200 border border-emerald-700 px-3.5 py-1.5 rounded-full">
                            <Award className="w-4 h-4 text-amber-400" />
                            Mitra Terpercaya Pensiunan • Koperasi Berprestasi 2025
                        </span>

                        <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                            KOPERASI JASA ANUGERAH BERKAH MANDIRI
                        </h1>

                        <p className="text-emerald-100/90 text-lg leading-relaxed max-w-2xl">
                            Mitra terpercaya, tumbuh bersama, sejahtera bersama. KOPJAS ABM menyediakan layanan
                            simpan pinjam dan kredit khusus pensiunan <strong>Taspen & ASABRI</strong> dengan
                            proses cepat, aman, dan profesional.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg transition"
                            >
                                Ajukan Kredit Pensiunan
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a
                                href="#tentang"
                                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3 rounded-xl transition"
                            >
                                Tentang Koperasi
                            </a>
                        </div>

                        {/* 3 Highlight Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg">
                            <div>
                                <p className="text-3xl font-extrabold text-amber-400">6+</p>
                                <p className="text-xs text-emerald-200 mt-1">Tahun Pengalaman</p>
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-amber-400">400+</p>
                                <p className="text-xs text-emerald-200 mt-1">Anggota Pensiunan</p>
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-amber-400">98%</p>
                                <p className="text-xs text-emerald-200 mt-1">Kepuasan Anggota</p>
                            </div>
                        </div>
                    </div>

                    {/* Card Ringkasan Kinerja 2026 */}
                    <div className="lg:col-span-5">
                        <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                                        Premium
                                    </span>
                                    <h2 className="text-xl font-bold text-slate-900 mt-2">Ringkasan Kinerja 2026</h2>
                                </div>
                                <div className="text-right">
                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full">
                                        A+ Rating
                                    </span>
                                    <p className="text-[11px] text-slate-500 mt-1">Koperasi Sehat</p>
                                </div>
                            </div>

                            <p className="text-sm text-slate-600">
                                Meningkatkan akses pembiayaan untuk pensiunan dengan layanan kredit yang lebih cepat dan terpercaya.
                            </p>

                            {/* Progress Bar Rasio Persetujuan */}
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <div className="flex justify-between text-sm font-semibold mb-2">
                                    <span>Rasio Persetujuan</span>
                                    <span className="text-emerald-700">85%</span>
                                </div>
                                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                    <div className="bg-emerald-600 h-2.5 rounded-full w-[85%]" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                                    <TrendingUp className="w-5 h-5 text-emerald-700 mb-1" />
                                    <p className="text-xl font-extrabold text-emerald-900">Rp 12.5M</p>
                                    <p className="text-xs text-emerald-700">Dana Disetujui</p>
                                </div>
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <Users className="w-5 h-5 text-blue-700 mb-1" />
                                    <p className="text-xl font-extrabold text-blue-900">342</p>
                                    <p className="text-xs text-blue-700">Pengajuan Baru</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 p-3 rounded-lg">
                                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                                <span><strong>Aman & Terjamin:</strong> Diawasi Dinas & Kementerian Koperasi RI.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. TENTANG KAMI, VISI MISI & TIMELINE */}
            <section id="tentang" className="py-16 max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Tentang Kami</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2">Membangun Ekonomi Bersama</h2>
                    <p className="text-slate-600 mt-3 leading-relaxed">
                        KOPJAS ABM adalah Koperasi Jasa Anugerah Berkah Mandiri yang berfokus pada penyediaan layanan
                        keuangan khususnya kredit bagi pensiunan Taspen dan ASABRI. Berdiri atas semangat membantu,
                        memberdayakan, dan memberi solusi keuangan bagi masa pensiun yang lebih sejahtera.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-emerald-800 mb-2">Visi</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Menjadi Koperasi Jasa yang terpercaya, profesional, dan berkelanjutan dalam memberikan solusi
                            keuangan serta meningkatkan kesejahteraan anggota.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-emerald-800 mb-2">Misi</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Memberikan layanan jasa keuangan yang profesional, aman, dan terpercaya melalui tata kelola
                            koperasi yang sehat, inovatif, dan berintegritas.
                        </p>
                    </div>
                </div>

                {/* Timeline */}
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            year: '2021',
                            title: 'Pendirian Koperasi',
                            desc: 'Berdiri berdasarkan Akta Nomor 18 tanggal 24 Maret 2021 sebagai Koperasi Jasa Anugerah Berkah Mandiri.',
                        },
                        {
                            year: '2023',
                            title: 'Layanan Kredit Pensiunan',
                            desc: 'Melayani pensiunan Taspen dan ASABRI dengan proses cepat, transparan, dan akuntabel.',
                        },
                        {
                            year: '2026',
                            title: 'Mitra Keuangan Andal',
                            desc: 'Menjalin kemitraan dengan lembaga asuransi dan perbankan untuk layanan pembiayaan yang lebih luas.',
                        },
                    ].map((item) => (
                        <div key={item.year} className="bg-white p-6 rounded-2xl border border-slate-200 relative">
                            <span className="inline-block text-sm font-extrabold text-white bg-emerald-700 px-3 py-1 rounded-lg mb-3">
                                {item.year}
                            </span>
                            <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                            <p className="text-sm text-slate-600 mt-2">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. LEGALITAS & KEPATUHAN */}
            <section id="legalitas" className="py-16 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Legalitas & Kepatuhan</span>
                        <h2 className="text-3xl font-bold text-slate-900 mt-2">Legalitas Resmi Kopjas ABM</h2>
                        <p className="text-slate-600 mt-3 text-sm">
                            Badan hukum resmi yang menjalankan kegiatan usaha secara sah dengan mengedepankan
                            <strong> Good Cooperative Governance</strong> dan prinsip kehati-hatian.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                            <Building2 className="w-8 h-8 text-emerald-700 mb-3" />
                            <p className="text-xs font-semibold text-slate-500 uppercase">Badan Hukum Koperasi</p>
                            <p className="font-bold text-slate-900 mt-1">BH. AHU-0009358.AH.01.26.TAHUN 2021</p>
                            <p className="text-xs text-emerald-700 mt-2">Resmi Terdaftar di Kemenkop RI</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                            <FileText className="w-8 h-8 text-emerald-700 mb-3" />
                            <p className="text-xs font-semibold text-slate-500 uppercase">Nomor Induk Berusaha (NIB)</p>
                            <p className="font-bold text-slate-900 mt-1">1266000612179</p>
                            <p className="text-xs text-emerald-700 mt-2">Izin Operasional Penyelenggaraan Usaha</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                            <CreditCard className="w-8 h-8 text-emerald-700 mb-3" />
                            <p className="text-xs font-semibold text-slate-500 uppercase">Nomor Pokok Wajib Pajak (NPWP)</p>
                            <p className="font-bold text-slate-900 mt-1">04.212.631.6-140.500</p>
                            <p className="text-xs text-emerald-700 mt-2">Kepatuhan Pajak & Transparansi Keuangan</p>
                        </div>
                    </div>

                    <div className="bg-emerald-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                            <h3 className="text-xl font-bold">Komitmen Tata Kelola & Keamanan Data</h3>
                            <p className="text-sm text-emerald-100">
                                Seluruh transaksi simpan pinjam dan data pribadi anggota dilindungi dengan prinsip
                                kehati-hatian (Prudential Principle), enkripsi data sensitif, dan audit trail transparan.
                            </p>
                        </div>
                        <div className="space-y-2 text-sm shrink-0">
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Kepatuhan Regulasi RI</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Prinsip Kehati-hatian</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Tata Kelola Akuntabel</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. PRODUK KAMI & KALKULATOR SIMULASI */}
            <section id="produk" className="py-16 max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Produk & Layanan</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2">Solusi Pinjaman Pensiun & Simulasi Kredit</h2>
                    <p className="text-slate-600 mt-2 text-sm">
                        Pilih produk pembiayaan sesuai kebutuhan dan hitung estimasi angsuran bulanan Anda secara langsung.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* 3 Produk */}
                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-emerald-600 relative">
                            <span className="absolute -top-3 right-4 bg-amber-500 text-slate-950 text-[11px] font-bold px-3 py-0.5 rounded-full">
                                TERPOPULER
                            </span>
                            <h3 className="text-xl font-bold text-slate-900">Pinjaman Platinum</h3>
                            <p className="text-xs text-emerald-700 font-semibold mt-1">Usia 45 hingga 85 tahun</p>
                            <ul className="mt-4 space-y-2 text-sm text-slate-600">
                                <li>• Plafond hingga <strong>Rp200.000.000</strong></li>
                                <li>• Tenor hingga <strong>10 tahun</strong></li>
                                <li>• Suku bunga kompetitif</li>
                                <li>• Proses cepat & transparan</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="text-xl font-bold text-slate-900">Pinjaman Super Platinum</h3>
                            <p className="text-xs text-emerald-700 font-semibold mt-1">Usia 86 hingga 95 tahun</p>
                            <ul className="mt-4 space-y-2 text-sm text-slate-600">
                                <li>• Khusus kebutuhan finansial usia lanjut</li>
                                <li>• Persyaratan mudah & ramah</li>
                                <li>• Pelayanan aman & terpercaya</li>
                            </ul>
                        </div>

                        <div className="sm:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="text-xl font-bold text-slate-900">Second Loan</h3>
                            <p className="text-sm text-slate-600 mt-2">
                                Produk pinjaman mikro yang diperuntukkan khusus sisa gaji bagi anggota pensiunan
                                PNS/TNI/POLRI yang memiliki sumber gaji dari <strong>PT Taspen (Persero)</strong> dan{' '}
                                <strong>PT Asabri (Persero)</strong>.
                            </p>
                        </div>
                    </div>

                    {/* Kalkulator Simulasi Interaktif */}
                    <div className="lg:col-span-5 flex justify-center">
                        <LoanCalculator />
                    </div>
                </div>
            </section>

            {/* 6. DEWAN PENGURUS & PENGAWAS */}
            <section id="pengurus" className="py-16 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Tim Profesional Kami</span>
                        <h2 className="text-3xl font-bold text-slate-900 mt-2">Dewan Pengurus & Pengawas</h2>
                    </div>

                    <h3 className="font-bold text-lg text-slate-800 mb-4">Dewan Pengurus</h3>
                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                        {[
                            { role: 'Ketua Pengurus', name: 'Solihin, S.H.', desc: 'Bertanggung jawab atas strategi tata kelola koperasi dan kepuasan anggota pensiunan.' },
                            { role: 'Sekretaris', name: 'Fathan Syafiq N, S.I.Kom.', desc: 'Mengelola komunikasi anggota dan mendukung operasional layanan kredit pensiunan.' },
                            { role: 'Bendahara', name: 'Abdul Hopiatna, A.Md.', desc: 'Memastikan stabilitas dana dan akuntabilitas keuangan koperasi setiap hari.' },
                        ].map((p) => (
                            <div key={p.name} className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                <span className="text-xs font-bold text-emerald-700 uppercase">{p.role}</span>
                                <h4 className="text-lg font-bold text-slate-900 mt-1">{p.name}</h4>
                                <p className="text-sm text-slate-600 mt-2">{p.desc}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="font-bold text-lg text-slate-800 mb-4">Dewan Pengawas</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { role: 'Ketua Pengawas', name: 'Abdul Biya, SE, CPSM' },
                            { role: 'Anggota Pengawas', name: 'Ir. Teguh Galih P, MM' },
                            { role: 'Anggota Pengawas', name: 'Agus Purnomo, SE, MM' },
                        ].map((p) => (
                            <div key={p.name} className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                                <span className="text-xs font-bold text-slate-500 uppercase">{p.role}</span>
                                <h4 className="text-base font-bold text-slate-900 mt-1">{p.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. MITRA & TESTIMONI */}
            <section className="py-16 max-w-7xl mx-auto px-6 space-y-16">
                <div className="text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Kemitraan Strategis</span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-6">Mitra Perbankan, BANPOT & Asuransi</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            'Bank BRI',
                            'Bank Mantap',
                            'Pos Indonesia',
                            'SMBC',
                            'BPR DP Taspen',
                            'BPR Cahaya Arthasejati',
                            'PT. JAS Insurance Broker',
                            'PT. Sinergi Duta Insurance',
                        ].map((mitra) => (
                            <span
                                key={mitra}
                                className="bg-white border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 shadow-xs"
                            >
                                {mitra}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Testimoni</span>
                        <h2 className="text-2xl font-bold text-slate-900 mt-1">Kepercayaan Anggota Pensiunan</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                name: 'Ahmad Muhayar',
                                quote: 'Proses pengajuannya tidak ribet dan selalu dibantu kalau ada dokumen yang perlu dilengkapi. Pelayanannya baik.',
                            },
                            {
                                name: 'Lasma Marince H',
                                quote: 'Alhamdulillah, prosesnya mudah dan dari awal saya dibantu sampai selesai. Pelayanannya juga ramah.',
                            },
                            {
                                name: 'Kusnadi',
                                quote: 'Terima kasih Kopjas ABM sudah membantu saya. Proses pengajuannya cukup mudah dan semuanya berjalan lancar.',
                            },
                        ].map((t) => (
                            <div key={t.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                                <div className="flex text-amber-400 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                                    ))}
                                </div>
                                <p className="text-sm text-slate-600 italic">"{t.quote}"</p>
                                <p className="font-bold text-slate-900 mt-4 text-sm">{t.name}</p>
                                <p className="text-xs text-slate-500">Anggota Pensiunan</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. HUBUNGI KAMI */}
            <section id="kontak" className="py-16 bg-white border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Hubungi Kami</span>
                            <h2 className="text-3xl font-bold text-slate-900 mt-1">Mari Berdiskusi</h2>
                            <p className="text-slate-600 text-sm mt-2">
                                Kunjungi kantor pusat kami atau tinggalkan pesan. Layanan kami tersebar di 20 kota di Pulau Jawa dan Sumatera.
                            </p>
                        </div>

                        <div className="space-y-4 text-sm text-slate-700">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                                <span>Komplek Ruko Duta Permai Blok G No.3, Jalan KH Nur Ali, Jakasampurna, Bekasi Barat, Jawa Barat</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-emerald-700 shrink-0" />
                                <span>(021) 5692 4105</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-emerald-700 shrink-0" />
                                <span>kjabm.official@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock className="w-5 h-5 text-emerald-700 shrink-0" />
                                <span>Senin - Jumat: 08.00 - 17.00 WIB</span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleContactSubmit} className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                        <h3 className="font-bold text-lg text-slate-900">Kirim Pesan</h3>
                        {contactSent && (
                            <div className="bg-emerald-100 text-emerald-800 p-3 rounded-lg text-sm">
                                Terima kasih! Pesan Anda telah diterima oleh tim Kopjas ABM.
                            </div>
                        )}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <input type="text" required placeholder="Nama Lengkap *" className="border rounded-lg p-2.5 text-sm bg-white" />
                            <input type="text" required placeholder="No. HP / WA *" className="border rounded-lg p-2.5 text-sm bg-white" />
                        </div>
                        <input type="text" required placeholder="Nopen (Nomor Pensiun) *" className="w-full border rounded-lg p-2.5 text-sm bg-white" />
                        <select className="w-full border rounded-lg p-2.5 text-sm bg-white">
                            <option>Informasi Pendaftaran Anggota</option>
                            <option>Pengajuan Pembiayaan / Kredit Pensiun</option>
                            <option>Konsultasi Lainnya</option>
                        </select>
                        <textarea rows="3" required placeholder="Tuliskan pertanyaan Anda..." className="w-full border rounded-lg p-2.5 text-sm bg-white" />
                        <button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition">
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </section>

            {/* 9. FOOTER */}
            <footer className="bg-slate-900 text-slate-400 py-10 text-sm">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© 2026 Koperasi Jasa Anugerah Berkah Mandiri (Kopjas ABM). Hak Cipta Dilindungi.</p>
                    <div className="flex gap-6">
                        <a href="#legalitas" className="hover:text-white">Legalitas</a>
                        <Link to="/login" className="hover:text-white">Portal Anggota</Link>
                        <a href="#kontak" className="hover:text-white">Kontak</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}