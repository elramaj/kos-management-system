const db = require('../config/database');

class User {
    // Get all users
    static async getAll() {
        const [rows] = await db.promise().query('SELECT id, username, role, created_at FROM users');
        return rows;
    }

    // Get user by username
    static async getByUsername(username) {
        const [rows] = await db.promise().query('SELECT * FROM users WHERE username = ?', [username]);
        return rows[0];
    }

    // Create new user
    static async create(userData) {
        const { username, password, role = 'penjaga' } = userData;
        const [result] = await db.promise().query(
            'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
            [username, password, role]
        );
        return result.insertId;
    }

    // Delete user
    static async delete(id) {
        const [result] = await db.promise().query('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = User;