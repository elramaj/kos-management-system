const express = require('express');
const router = express.Router();
const Tenant = require('../models/Tenant');

// GET /api/tenants - Get all tenants
router.get('/', async (req, res) => {
    try {
        const tenants = await Tenant.getAll();
        res.json({ success: true, data: tenants });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/tenants/:id - Get tenant by ID
router.get('/:id', async (req, res) => {
    try {
        const tenant = await Tenant.getById(req.params.id);
        if (!tenant) {
            return res.status(404).json({ success: false, error: 'Tenant not found' });
        }
        res.json({ success: true, data: tenant });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/tenants - Create new tenant
router.post('/', async (req, res) => {
    try {
        const tenantId = await Tenant.create(req.body);
        res.status(201).json({ 
            success: true, 
            message: 'Tenant created successfully',
            data: { id: tenantId }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT /api/tenants/:id - Update tenant
router.put('/:id', async (req, res) => {
    try {
        const affectedRows = await Tenant.update(req.params.id, req.body);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Tenant not found' });
        }
        res.json({ success: true, message: 'Tenant updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// DELETE /api/tenants/:id - Delete tenant
router.delete('/:id', async (req, res) => {
    try {
        const affectedRows = await Tenant.delete(req.params.id);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Tenant not found' });
        }
        res.json({ success: true, message: 'Tenant deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;