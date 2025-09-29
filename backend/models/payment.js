const db = require('../config/database');

class Payment {
    // Get all payments dengan data tenant & room
    static async getAll() {
        const [rows] = await db.promise().query(`
            SELECT p.*, t.name as tenant_name, r.room_number 
            FROM payments p 
            JOIN tenants t ON p.tenant_id = t.id 
            JOIN rooms r ON t.room_id = r.id 
            ORDER BY p.month DESC, t.name
        `);
        return rows;
    }

    // Create new payment
    static async create(paymentData) {
        const { tenant_id, amount, month, status = 'pending' } = paymentData;
        const [result] = await db.promise().query(
            'INSERT INTO payments (tenant_id, amount, month, status) VALUES (?, ?, ?, ?)',
            [tenant_id, amount, month, status]
        );
        return result.insertId;
    }

    // Update payment status
    static async updateStatus(id, status, paid_at = null) {
        const [result] = await db.promise().query(
            'UPDATE payments SET status = ?, paid_at = ? WHERE id = ?',
            [status, paid_at, id]
        );
        return result.affectedRows;
    }
}

module.exports = Payment;