-- Database Schema for QuanLyPhongTro
-- Create database if not exists
CREATE DATABASE IF NOT EXISTS quanlyphongtro;
USE quanlyphongtro;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('ADMIN', 'LANDLORD', 'RENTER') NOT NULL DEFAULT 'RENTER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rooms table
CREATE TABLE IF NOT EXISTS rooms (
    id INT PRIMARY KEY AUTO_INCREMENT,
    landlord_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    area DECIMAL(8,2) NOT NULL,
    address VARCHAR(255) NOT NULL,
    image_url VARCHAR(500),
    status ENUM('AVAILABLE', 'RENTED', 'MAINTENANCE') DEFAULT 'AVAILABLE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (landlord_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    room_id INT NOT NULL,
    renter_id INT NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED') DEFAULT 'PENDING',
    message TEXT,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
    FOREIGN KEY (renter_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample data
INSERT INTO users (username, password, full_name, phone, role) VALUES
('admin', '123456', 'Administrator', '0901234567', 'ADMIN'),
('landlord1', '123456', 'Nguyen Van A', '0909876543', 'LANDLORD'),
('renter1', '123456', 'Tran Van B', '0905556667', 'RENTER');

INSERT INTO rooms (landlord_id, title, description, price, area, address, image_url, status) VALUES
(2, 'Phòng trọ gần trường Đại học', 'Phòng trọ sạch sẽ, yên tĩnh, có wifi, máy lạnh, đầy đủ tiện nghi', 2500000, 20, '123 Nguyễn Huệ, Quy Nhơn', 'https://via.placeholder.com/400x300', 'AVAILABLE'),
(2, 'Phòng trọ trung tâm thành phố', 'Vị trí đắc địa, gần chợ, bệnh viện, trường học', 3000000, 25, '456 Trần Phú, Quy Nhơn', 'https://via.placeholder.com/400x300', 'AVAILABLE');

-- Thêm User (Mật khẩu mặc định là: 123456)
INSERT INTO users (username, password, full_name, role, phone) VALUES 
('admin', '123456', 'Quản Trị Viên', 'ADMIN', '0900000001'),
('chutro1', '123456', 'Nguyễn Văn Chủ', 'LANDLORD', '0912345678'),
('chutro2', '123456', 'Trần Thị Chủ', 'LANDLORD', '0987654321'),
('nguoithue1', '123456', 'Lê Văn Thuê', 'RENTER', '0999888777');

-- Thêm Phòng trọ (Cho ông chutro1)
INSERT INTO rooms (landlord_id, title, description, price, area, address, status, image_url) VALUES 
(2, 'Phòng trọ giá rẻ gần ĐH Quy Nhơn', 'Phòng thoáng mát, có wifi, điện nước giá dân.', 1500000, 20, '170 An Dương Vương, Quy Nhơn', 'AVAILABLE', 'room1.jpg'),
(2, 'Chung cư mini full nội thất', 'Có điều hòa, nóng lạnh, giường tủ.', 3000000, 35, 'Ngô Mây, Quy Nhơn', 'AVAILABLE', 'room2.jpg');

-- Thêm Phòng trọ (Cho bà chutro2)
INSERT INTO rooms (landlord_id, title, description, price, area, address, status, image_url) VALUES 
(3, 'Phòng trọ sinh viên Ngô Mây', 'Gần chợ, an ninh tốt, giờ giấc tự do.', 1200000, 15, 'Hẻm 22 Ngô Mây', 'RENTED', 'room3.jpg');

-- Thêm một yêu cầu đặt phòng (Người thuê 1 đặt phòng số 1)
INSERT INTO bookings (room_id, renter_id, start_date, status, note) VALUES 
(1, 4, '2023-12-01', 'PENDING', 'Em muốn xem phòng vào chiều nay ạ.');