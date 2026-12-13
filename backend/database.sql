-- 1. Tabel Users (Multi-Role & Enkripsi Data Sensitif)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('anggota', 'ao', 'bendahara', 'manager')),
    -- Data sensitif disimpan dalam bentuk terenkripsi (AES-256)
    nik_encrypted TEXT,
    taspen_number_encrypted TEXT,
    bank_account_encrypted TEXT,
    kyc_status VARCHAR(20) DEFAULT 'unverified' CHECK (kyc_status IN ('unverified', 'pending', 'verified', 'rejected')),
    kyc_document_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Simpanan (Pokok, Wajib, Sukarela)
CREATE TABLE savings (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE RESTRICT,
    saving_type VARCHAR(20) NOT NULL CHECK (saving_type IN ('pokok', 'wajib', 'sukarela')),
    transaction_type VARCHAR(10) NOT NULL CHECK (transaction_type IN ('deposit', 'withdraw')),
    amount NUMERIC(15, 2) NOT NULL CHECK (amount > 0),
    recorded_by INT REFERENCES users(id), -- Bendahara yang mencatat
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabel Pinjaman (Alur Maker-Checker-Approver)
CREATE TABLE loans (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE RESTRICT,
    product_type VARCHAR(30) NOT NULL CHECK (product_type IN ('platinum', 'super_platinum')),
    principal_amount NUMERIC(15, 2) NOT NULL CHECK (principal_amount > 0),
    tenor_months INT NOT NULL CHECK (tenor_months > 0),
    interest_rate NUMERIC(5, 2) NOT NULL, -- Persentase bunga per tahun
    monthly_installment NUMERIC(15, 2) NOT NULL,
    -- Status berjenjang untuk Segregation of Duties
    status VARCHAR(25) DEFAULT 'pending' CHECK (
        status IN ('pending', 'verified_ao', 'reviewed_bendahara', 'approved', 'rejected', 'paid_off')
    ),
    verified_by_ao INT REFERENCES users(id),
    reviewed_by_bendahara INT REFERENCES users(id),
    approved_by_manager INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabel Angsuran (Untuk Monitoring Kolektibilitas)
CREATE TABLE installments (
    id SERIAL PRIMARY KEY,
    loan_id INT REFERENCES loans(id) ON DELETE CASCADE,
    installment_number INT NOT NULL,
    due_date DATE NOT NULL,
    amount_due NUMERIC(15, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'unpaid' CHECK (status IN ('unpaid', 'paid', 'overdue')),
    paid_at TIMESTAMP,
    verified_by INT REFERENCES users(id)
);

-- 5. Tabel Audit Trail (Immutable Log untuk Laporan KSI)
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,      -- Contoh: 'LOGIN_FAILED', 'APPROVE_LOAN', 'VIEW_KYC'
    target_table VARCHAR(50),
    target_id INT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    details JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);