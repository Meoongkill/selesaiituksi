const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { encryptPII, decryptPII, maskSensitive } = require('../utils/encryption');
const { logAudit } = require('../middlewares/auditLogger');

// REGISTER
exports.register = async (req, res) => {
    const { full_name, email, password, role = 'anggota', nik, taspen_number, bank_account } = req.body;

    try {
        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(409).json({ message: 'Email sudah terdaftar.' });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const nikEnc = encryptPII(nik);
        const taspenEnc = encryptPII(taspen_number);
        const bankEnc = encryptPII(bank_account);

        const result = await pool.query(
            `INSERT INTO users (full_name, email, password_hash, role, nik_encrypted, taspen_number_encrypted, bank_account_encrypted)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, full_name, email, role, kyc_status`,
            [full_name, email, passwordHash, role, nikEnc, taspenEnc, bankEnc]
        );

        const newUser = result.rows[0];
        await logAudit({
            userId: newUser.id,
            action: 'USER_REGISTERED',
            targetTable: 'users',
            targetId: newUser.id,
            req,
            details: { role: newUser.role },
        });

        res.status(201).json({ message: 'Registrasi berhasil.', user: newUser });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
    }
};

// LOGIN
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            await logAudit({
                userId: user ? user.id : null,
                action: 'LOGIN_FAILED',
                targetTable: 'users',
                req,
                details: { attempted_email: email },
            });
            return res.status(401).json({ message: 'Email atau password salah.' });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.cookie('access_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 2 * 60 * 60 * 1000, // 2 jam
        });

        await logAudit({
            userId: user.id,
            action: 'LOGIN_SUCCESS',
            targetTable: 'users',
            targetId: user.id,
            req,
        });

        res.json({
            message: 'Login berhasil.',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                kyc_status: user.kyc_status,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
    }
};

// LOGOUT
exports.logout = async (req, res) => {
    await logAudit({
        userId: req.user?.id || null,
        action: 'LOGOUT',
        targetTable: 'users',
        req,
    });

    res.clearCookie('access_token');
    res.json({ message: 'Logout berhasil.' });
};

// GET PROFILE (Dengan Data Masking untuk PII)
exports.getProfile = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, full_name, email, role, nik_encrypted, taspen_number_encrypted, bank_account_encrypted, kyc_status, created_at
       FROM users WHERE id = $1`,
            [req.user.id]
        );

        const user = result.rows[0];
        if (!user) return res.status(404).json({ message: 'User tidak ditemukan.' });

        res.json({
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            kyc_status: user.kyc_status,
            nik_masked: maskSensitive(decryptPII(user.nik_encrypted)),
            taspen_masked: maskSensitive(decryptPII(user.taspen_number_encrypted)),
            bank_account_masked: maskSensitive(decryptPII(user.bank_account_encrypted)),
            created_at: user.created_at,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil profil.' });
    }
};