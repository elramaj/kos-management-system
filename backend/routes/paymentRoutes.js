const express = require('express');
const router = express.Router();
const Payment = require('../models/payment');

// GET /api/payments - Get all payments
router.get('/', async (req, res) => {
    try {
        const payments = await Payment.getAll();
        res.json({ success: true, data: payments });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/payments - Create new payment
router.post('/', async (req, res) => {
    try {
        const paymentId = await Payment.create(req.body);
        res.status(201).json({ 
            success: true, 
            message: 'Payment created successfully',
            data: { id: paymentId }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT /api/payments/:id/status - Update payment status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const paid_at = status === 'lunas' ? new Date() : null;
        
        const affectedRows = await Payment.updateStatus(req.params.id, status, paid_at);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Payment not found' });
        }
        res.json({ success: true, message: 'Payment status updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;