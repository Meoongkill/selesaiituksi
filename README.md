# Sistem Informasi Simpan Pinjam & Monitoring — Kopjas ABM

Aplikasi web **Koperasi Jasa Anugerah Berkah Mandiri (Kopjas ABM)** yang terdiri dari Portal Company Profile, Kalkulator Simulasi Kredit Pensiunan, Sistem Simpan Pinjam dengan *Approval* Berjenjang (*Maker-Checker-Approver*), serta Dashboard Monitoring & Audit Trail.

## Teknologi yang Digunakan
- **Frontend:** React JS (Vite), Tailwind CSS, Axios, React Router, Lucide React
- **Backend:** Node.js, Express.js, JWT (`HttpOnly Cookie`), Helmet, Rate Limiter, AES-256 Encryption
- **Database:** PostgreSQL

---

## Prasyarat
Pastikan sudah terpasang di perangkat:
- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [PostgreSQL](https://www.postgresql.org/) lokal **atau** akun database *cloud* (Supabase / Neon)

---

## Cara Menjalankan Project

### 1. Setup Database
1. Buat database baru bernama `kopjas_abm` di PostgreSQL (atau buat project baru di Supabase/Neon).
2. Jalankan seluruh query yang ada di file `backend/database.sql` pada database tersebut.

### 2. Setup & Jalankan Backend
Buka terminal, lalu masuk ke folder `backend`:

```bash
cd backend
npm install
Buat file .env di dalam folder backend/ (atau salin dari .env.example) dan sesuaikan isinya:

Code snippet
PORT=5000
DATABASE_URL=postgresql://postgres:PASSWORD_DB_KAMU@localhost:5432/kopjas_abm
FRONTEND_URL=http://localhost:5173
JWT_SECRET=rahasia_jwt_minimal_32_karakter_acak
ENCRYPTION_KEY=0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
Jalankan seed untuk membuat 4 akun demo secara otomatis, lalu jalankan server backend:

Bash
node seed.js
npm run dev
(Backend akan berjalan di http://localhost:5000)

3. Setup & Jalankan Frontend
Buka terminal baru, lalu masuk ke folder frontend:

Bash
cd frontend
npm install
Buat file .env di dalam folder frontend/:

Code snippet
VITE_API_URL=http://localhost:5000/api
Jalankan server frontend:

Bash
npm run dev
(Buka browser dan akses http://localhost:5173)

Akun-akun
Anggota
ID: anggota@kopjasabm.com
PW: Password123!
Kegunaan: Ajukan pinjaman, lihat simpanan & cicilan sendiri

Account Officer
ID: ao@kopjasabm.com
PW: Password123!
Kegunaan: Verifikasi pengajuan (pending -> verified_ao)

Bendahara
ID: bendahara@kopjasabm.com
PW: Password123!
Kegunaan: Review pinjaman (verified_ao -> reviewed_bendahara) & catat simpanan

Manager

ID: manager@kopjasabm.com
PW: Password123!
Kegunaan: Approval final (approved), Dashboard Monitoring & Audit Trail
