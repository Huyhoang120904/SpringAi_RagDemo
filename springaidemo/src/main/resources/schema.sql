-- Database schema for Flight Booking AI System
-- This file is optional - Spring Boot will auto-create tables with ddl-auto: update

-- Drop table if exists (for clean setup)
-- DROP TABLE IF EXISTS booking_details;

-- Create booking_details table
CREATE TABLE IF NOT EXISTS booking_details (
    id VARCHAR(36) PRIMARY KEY,
    number VARCHAR(255),
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    from_location VARCHAR(255),
    to_location VARCHAR(255),
    date VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create indexes for better query performance
CREATE INDEX idx_booking_number ON booking_details(number);
CREATE INDEX idx_first_name ON booking_details(first_name);
CREATE INDEX idx_last_name ON booking_details(last_name);
CREATE INDEX idx_date ON booking_details(date);
CREATE INDEX idx_route ON booking_details(`from`, `to`);

-- Sample data (optional)
-- INSERT INTO booking_details (id, number, first_name, last_name, `from`, `to`, date) 
-- VALUES 
--     (UUID(), 'BK001', 'John', 'Doe', 'New York', 'Los Angeles', '2025-11-15'),
--     (UUID(), 'BK002', 'Jane', 'Smith', 'Chicago', 'Miami', '2025-11-20'),
--     (UUID(), 'BK003', 'Bob', 'Johnson', 'Boston', 'Seattle', '2025-11-25');

