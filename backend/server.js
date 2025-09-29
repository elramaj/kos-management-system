const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Fix CORS - Allow frontend access
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());

// Import routes
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/payments', paymentRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Kos Management API is running!',
        endpoints: {
            auth: '/api/auth',
            rooms: '/api/rooms',
            tenants: '/api/tenants',
            payments: '/api/payments'
        }
    });
});

// Test database connection
app.get('/test-db', (req, res) => {
    const db = require('./config/database');
    db.query('SELECT 1 + 1 AS solution', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ 
            message: 'Database connection successful!',
            result: results[0].solution 
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 API URL: http://localhost:${PORT}`);
    console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
    console.log(`🏠 Room endpoints: http://localhost:${PORT}/api/rooms`);
    console.log(`👥 Tenant endpoints: http://localhost:${PORT}/api/tenants`);
    console.log(`💰 Payment endpoints: http://localhost:${PORT}/api/payments`);
    
    console.log('\n📋 Available Endpoints:');
    console.log('GET  /');
    console.log('GET  /test-db');
    console.log('POST /api/auth/register');
    console.log('POST /api/auth/login');
    console.log('GET  /api/rooms');
    console.log('GET  /api/rooms/:id');
    console.log('POST /api/rooms');
    console.log('PUT  /api/rooms/:id/status');
    console.log('DELETE /api/rooms/:id');
    console.log('GET  /api/tenants');
    console.log('POST /api/tenants');
    console.log('PUT  /api/tenants/:id');
    console.log('DELETE /api/tenants/:id');
    console.log('GET  /api/payments');
    console.log('POST /api/payments');
    console.log('PUT  /api/payments/:id/status');
});