const pool = require('../config/db');

// KPI Dashboard Eksekutif
exports.getDashboardStats = async (req, res) => {
    try {
        const totalSavings = await pool.query(
            `SELECT COALESCE(SUM(CASE WHEN transaction_type = 'deposit' THEN amount ELSE -amount END), 0) AS total
       FROM savings`
        );
        const totalActiveLoans = await pool.query(
            `SELECT COALESCE(SUM(principal_amount), 0) AS total, COUNT(*) AS count
       FROM loans WHERE status = 'approved'`
        );
        const pendingApprovals = await pool.query(
            `SELECT COUNT(*) AS count FROM loans WHERE status IN ('pending', 'verified_ao', 'reviewed_bendahara')`
        );
        const overdueInstallments = await pool.query(
            `SELECT COUNT(*) AS count FROM installments WHERE status = 'overdue' OR (status = 'unpaid' AND due_date < CURRENT_DATE)`
        );

        res.json({
            total_savings: Number(totalSavings.rows[0].total),
            total_active_loans: Number(totalActiveLoans.rows[0].total),
            active_loan_count: Number(totalActiveLoans.rows[0].count),
            pending_approvals: Number(pendingApprovals.rows[0].count),
            overdue_installments: Number(overdueInstallments.rows[0].count),
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data monitoring.' });
    }
};

// Tabel Audit Trail (Read-Only untuk Manager)
exports.getAuditLogs = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT a.id, a.action, a.target_table, a.target_id, a.ip_address, a.details, a.created_at,
              u.full_name, u.role
       FROM audit_logs a
       LEFT JOIN users u ON a.user_id = u.id
       ORDER BY a.created_at DESC
       LIMIT 100`
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil audit logs.' });
    }
};