const express = require('express');
const router = express.Router();
const User = require('../models/user');

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        
        console.log('Register attempt:', { username, role }); // Debug log
        
        // Cek jika username sudah ada
        const existingUser = await User.getByUsername(username);
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Username already exists' });
        }

        // Hash password sederhana
        const hashedPassword = Buffer.from(password).toString('base64');
        
        const userId = await User.create({
            username,
            password: hashedPassword,
            role
        });

        res.status(201).json({ 
            success: true, 
            message: 'User registered successfully',
            data: { id: userId }
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        console.log('Login attempt:', { username }); // Debug log
        
        const hashedPassword = Buffer.from(password).toString('base64');
        const user = await User.getByUsername(username);
        
        if (!user || user.password !== hashedPassword) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        res.json({ 
            success: true, 
            message: 'Login successful',
            data: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;