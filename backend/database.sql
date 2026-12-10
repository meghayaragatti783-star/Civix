CREATE DATABASE IF NOT EXISTS karnataka_seva_mitra
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE karnataka_seva_mitra;

CREATE TABLE IF NOT EXISTS complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference_id VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    category_id VARCHAR(60) NOT NULL,
    category_name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    audio_file_path VARCHAR(255) DEFAULT NULL,
    language VARCHAR(10) DEFAULT 'en',
    status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
