const pool = require('../config/db');
const { logAudit } = require('../middlewares/auditLogger');

// Lihat riwayat & total saldo simpanan (Anggota: milik sendiri, Bendahara/Manager: semua atau filter user_id)
exports.getSavings = async (req, res) => {
    try {
        const isStaff = ['bendahara', 'manager', 'ao'].includes(req.user.role);
        const targetUserId = isStaff && req.query.user_id ? req.query.user_id : req.user.id;

        const history = await pool.query(
            `SELECT s.*, u.full_name AS member_name, r.full_name AS recorded_by_name
       FROM savings s
       JOIN users u ON s.user_id = u.id
       LEFT JOIN users r ON s.recorded_by = r.id
       WHERE s.user_id = $1
       ORDER BY s.created_at DESC`,
            [targetUserId]
        );

        const summary = await pool.query(
            `SELECT saving_type,
              SUM(CASE WHEN transaction_type = 'deposit' THEN amount ELSE -amount END) AS balance
       FROM savings
       WHERE user_id = $1
       GROUP BY saving_type`,
            [targetUserId]
        );

        res.json({ summary: summary.rows, history: history.rows });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data simpanan.' });
    }
};

// Catat transaksi simpanan (Khusus Bendahara)
exports.recordSaving = async (req, res) => {
    const { user_id, saving_type, transaction_type, amount, notes } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO savings (user_id, saving_type, transaction_type, amount, recorded_by, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
            [user_id, saving_type, transaction_type, amount, req.user.id, notes]
        );

        const trx = result.rows[0];
        await logAudit({
            userId: req.user.id,
            action: `SAVING_${transaction_type.toUpperCase()}`,
            targetTable: 'savings',
            targetId: trx.id,
            req,
            details: { member_id: user_id, saving_type, amount },
        });

        res.status(201).json({ message: 'Transaksi simpanan berhasil dicatat.', data: trx });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mencatat transaksi simpanan.' });
    }
};