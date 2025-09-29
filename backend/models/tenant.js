const db = require('../config/database');

class Tenant {
    // Get all tenants dengan data room
    static async getAll() {
        const [rows] = await db.promise().query(`
            SELECT t.*, r.room_number, r.price_monthly 
            FROM tenants t 
            LEFT JOIN rooms r ON t.room_id = r.id 
            ORDER BY t.name
        `);
        return rows;
    }

    // Get tenant by ID
    static async getById(id) {
        const [rows] = await db.promise().query(`
            SELECT t.*, r.room_number, r.price_monthly 
            FROM tenants t 
            LEFT JOIN rooms r ON t.room_id = r.id 
            WHERE t.id = ?
        `, [id]);
        return rows[0];
    }

    // Create new tenant
    static async create(tenantData) {
        const { room_id, name, phone, email, contract_start, contract_end } = tenantData;
        const [result] = await db.promise().query(
            'INSERT INTO tenants (room_id, name, phone, email, contract_start, contract_end) VALUES (?, ?, ?, ?, ?, ?)',
            [room_id, name, phone, email, contract_start, contract_end]
        );
        return result.insertId;
    }

    // Update tenant
    static async update(id, tenantData) {
        const { room_id, name, phone, email, contract_start, contract_end } = tenantData;
        const [result] = await db.promise().query(
            'UPDATE tenants SET room_id = ?, name = ?, phone = ?, email = ?, contract_start = ?, contract_end = ? WHERE id = ?',
            [room_id, name, phone, email, contract_start, contract_end, id]
        );
        return result.affectedRows;
    }

    // Delete tenant
    static async delete(id) {
        const [result] = await db.promise().query('DELETE FROM tenants WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = Tenant;