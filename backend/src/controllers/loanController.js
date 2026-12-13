const pool = require('../config/db');
const { logAudit } = require('../middlewares/auditLogger');

// Pengajuan pinjaman (Khusus Anggota)
exports.applyLoan = async (req, res) => {
    const { product_type, principal_amount, tenor_months } = req.body;

    try {
        // Bunga contoh: Platinum 12%/tahun, Super Platinum 14%/tahun
        const interestRate = product_type === 'super_platinum' ? 14.0 : 12.0;
        const totalInterest = principal_amount * (interestRate / 100) * (tenor_months / 12);
        const monthlyInstallment = ((Number(principal_amount) + totalInterest) / tenor_months).toFixed(2);

        const result = await pool.query(
            `INSERT INTO loans (user_id, product_type, principal_amount, tenor_months, interest_rate, monthly_installment)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
            [req.user.id, product_type, principal_amount, tenor_months, interestRate, monthlyInstallment]
        );

        const loan = result.rows[0];
        await logAudit({
            userId: req.user.id,
            action: 'LOAN_APPLIED',
            targetTable: 'loans',
            targetId: loan.id,
            req,
            details: { product_type, principal_amount, tenor_months },
        });

        res.status(201).json({ message: 'Pengajuan pinjaman berhasil dikirim.', data: loan });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengajukan pinjaman.' });
    }
};

// Lihat daftar pinjaman (Anggota: milik sendiri, Staff/Manager: semua)
exports.getLoans = async (req, res) => {
    try {
        const isStaff = ['ao', 'bendahara', 'manager'].includes(req.user.role);
        const query = isStaff
            ? `SELECT l.*, u.full_name AS member_name FROM loans l JOIN users u ON l.user_id = u.id ORDER BY l.created_at DESC`
            : `SELECT * FROM loans WHERE user_id = $1 ORDER BY created_at DESC`;
        const params = isStaff ? [] : [req.user.id];

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data pinjaman.' });
    }
};

// Proses Approval Berjenjang (Segregation of Duties)
exports.updateLoanStatus = async (req, res) => {
    const { id } = req.params;
    const { decision } = req.body; // 'approve' atau 'reject'
    const role = req.user.role;

    try {
        const loanRes = await pool.query('SELECT * FROM loans WHERE id = $1', [id]);
        const loan = loanRes.rows[0];
        if (!loan) return res.status(404).json({ message: 'Pinjaman tidak ditemukan.' });

        let nextStatus = null;
        let roleColumn = null;

        if (decision === 'reject') {
            nextStatus = 'rejected';
        } else if (role === 'ao' && loan.status === 'pending') {
            nextStatus = 'verified_ao';
            roleColumn = 'verified_by_ao';
        } else if (role === 'bendahara' && loan.status === 'verified_ao') {
            nextStatus = 'reviewed_bendahara';
            roleColumn = 'reviewed_by_bendahara';
        } else if (role === 'manager' && loan.status === 'reviewed_bendahara') {
            nextStatus = 'approved';
            roleColumn = 'approved_by_manager';
        } else {
            return res.status(400).json({
                message: `Aksi tidak valid untuk peran '${role}' pada status pinjaman '${loan.status}'.`,
            });
        }

        const updateQuery = roleColumn
            ? `UPDATE loans SET status = $1, ${roleColumn} = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *`
            : `UPDATE loans SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`;
        const updateParams = roleColumn ? [nextStatus, req.user.id, id] : [nextStatus, id];

        const updated = await pool.query(updateQuery, updateParams);

        // Jika disetujui Manager, generate jadwal angsuran otomatis
        if (nextStatus === 'approved') {
            for (let i = 1; i <= loan.tenor_months; i++) {
                await pool.query(
                    `INSERT INTO installments (loan_id, installment_number, due_date, amount_due)
           VALUES ($1, $2, CURRENT_DATE + ($2 * INTERVAL '1 month'), $3)`,
                    [loan.id, i, loan.monthly_installment]
                );
            }
        }

        await logAudit({
            userId: req.user.id,
            action: `LOAN_${nextStatus.toUpperCase()}`,
            targetTable: 'loans',
            targetId: loan.id,
            req,
            details: { previous_status: loan.status, new_status: nextStatus, role },
        });

        res.json({ message: `Status pinjaman diperbarui menjadi ${nextStatus}.`, data: updated.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal memperbarui status pinjaman.' });
    }
};