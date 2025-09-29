-- Buat database (jalanin manual di phpMyAdmin)
CREATE DATABASE IF NOT EXISTS kos_management;

-- Pakai database
USE kos_management;

-- Tabel users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'penjaga') DEFAULT 'penjaga',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel rooms  
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(10) UNIQUE NOT NULL,
    price_monthly DECIMAL(10,2) NOT NULL,
    facilities TEXT,
    status ENUM('terisi', 'kosong', 'maintenance') DEFAULT 'kosong',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel tenants
CREATE TABLE IF NOT EXISTS tenants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_id INT,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(100),
    contract_start DATE,
    contract_end DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE SET NULL
);

-- Tabel payments
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tenant_id INT,
    amount DECIMAL(10,2) NOT NULL,
    month VARCHAR(7) NOT NULL,
    status ENUM('lunas', 'pending', 'telat') DEFAULT 'pending',
    paid_at DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
);

-- Sample data (optional)
INSERT IGNORE INTO users (username, password, role) VALUES 
('admin', 'YWRtaW4xMjM=', 'admin'),
('penjaga1', 'cGVuamFnYTEyMw==', 'penjaga');

INSERT IGNORE INTO rooms (room_number, price_monthly, facilities, status) VALUES 
('A-01', 1500000, 'AC, Kamar Mandi Dalam, WiFi', 'kosong'),
('A-02', 1200000, 'Kipas, Kamar Mandi Luar', 'terisi'),
('B-01', 1800000, 'AC, Kamar Mandi Dalam, WiFi, Lemari Besar', 'maintenance');