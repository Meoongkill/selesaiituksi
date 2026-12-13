const pool = require('../config/db');

async function logAudit({ userId = null, action, targetTable = null, targetId = null, req, details = {} }) {
    try {
        const ipAddress = req?.headers['x-forwarded-for']?.split(',')[0] || req?.socket?.remoteAddress || 'unknown';
        const userAgent = req?.headers['user-agent'] || 'unknown';

        await pool.query(
            `INSERT INTO audit_logs (user_id, action, target_table, target_id, ip_address, user_agent, details)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [userId, action, targetTable, targetId, ipAddress, userAgent, JSON.stringify(details)]
        );
    } catch (err) {
        console.error('Gagal mencatat audit log:', err.message);
    }
}

module.exports = { logAudit };