const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// 1. Security Headers & Body Parser
app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

// 2. Strict CORS (hanya izinkan domain frontend)
app.use(
    cors({
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true,
    })
);

// 3. Global Rate Limiter (100 request per 15 menit per IP)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { message: 'Terlalu banyak permintaan, coba lagi nanti.' },
});
app.use('/api/', apiLimiter);

// 4. Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', service: 'Kopjas ABM Secure API' });
});

// Nanti routes (auth, savings, loans, monitoring) dipasang di sini

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const savingsRoutes = require('./routes/savingsRoutes');
const loanRoutes = require('./routes/loanRoutes');
const monitoringRoutes = require('./routes/monitoringRoutes');

app.use('/api/savings', savingsRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/monitoring', monitoringRoutes);