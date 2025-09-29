const db = require('../config/database');

class Room {
    // Get all rooms
    static async getAll() {
        const [rows] = await db.promise().query('SELECT * FROM rooms ORDER BY room_number');
        return rows;
    }

    // Get room by ID
    static async getById(id) {
        const [rows] = await db.promise().query('SELECT * FROM rooms WHERE id = ?', [id]);
        return rows[0];
    }

    // Create new room
    static async create(roomData) {
        const { room_number, price_monthly, facilities, status = 'kosong' } = roomData;
        const [result] = await db.promise().query(
            'INSERT INTO rooms (room_number, price_monthly, facilities, status) VALUES (?, ?, ?, ?)',
            [room_number, price_monthly, facilities, status]
        );
        return result.insertId;
    }

    // Update room status
    static async updateStatus(id, status) {
        const [result] = await db.promise().query(
            'UPDATE rooms SET status = ? WHERE id = ?',
            [status, id]
        );
        return result.affectedRows;
    }

    // Delete room
    static async delete(id) {
        const [result] = await db.promise().query('DELETE FROM rooms WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = Room;