require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');
const { encryptPII } = require('./src/utils/encryption');

const demoUsers = [
    {
        full_name: 'Ahmad Muhayar (Anggota)',
        email: 'anggota@kopjasabm.com',
        role: 'anggota',
        nik: '3275011203580001',
        taspen: '195803121982031001',
        bank: '123456789012345',
    },
    {
        full_name: 'Budi Santoso (AO)',
        email: 'ao@kopjasabm.com',
        role: 'ao',
        nik: '3275011505920002',
        taspen: '0000000000000002',
        bank: '223456789012345',
    },
    {
        full_name: 'Abdul Hopiatna (Bendahara)',
        email: 'bendahara@kopjasabm.com',
        role: 'bendahara',
        nik: '3275012008850003',
        taspen: '0000000000000003',
        bank: '323456789012345',
    },
    {
        full_name: 'Solihin (Manager)',
        email: 'manager@kopjasabm.com',
        role: 'manager',
        nik: '3275010101750004',
        taspen: '0000000000000004',
        bank: '423456789012345',
    },
];

async function seed() {
    try {
        const passwordHash = await bcrypt.hash('Password123!', 12);

        for (const u of demoUsers) {
            await pool.query(
                `INSERT INTO users (full_name, email, password_hash, role, nik_encrypted, taspen_number_encrypted, bank_account_encrypted, kyc_status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'verified')
         ON CONFLICT (email) DO NOTHING`,
                [
                    u.full_name,
                    u.email,
                    passwordHash,
                    u.role,
                    encryptPII(u.nik),
                    encryptPII(u.taspen),
                    encryptPII(u.bank),
                ]
            );
        }

        console.log('4 akun demo berhasil dibuat! Password semuanya: Password123!');
    } catch (err) {
        console.error('Gagal seeding:', err.message);
    } finally {
        await pool.end();
    }
}

seed();