package vn.quynhon.phongtro.dao;

import vn.quynhon.phongtro.config.DBConnection;
import vn.quynhon.phongtro.model.Booking;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import java.util.Date;

public class BookingDao {
    
    // 1. Tạo booking mới
    public void createBooking(int roomId, int renterId, String message, Date checkInDate, Date checkOutDate, double totalPrice) {
        String query = "INSERT INTO bookings (room_id, renter_id, booking_date, status, message, check_in_date, check_out_date, total_price) VALUES (?, ?, NOW(), 'PENDING', ?, ?, ?, ?)";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setInt(1, roomId);
            ps.setInt(2, renterId);
            ps.setString(3, message);
            ps.setDate(4, new java.sql.Date(checkInDate.getTime()));
            ps.setDate(5, new java.sql.Date(checkOutDate.getTime()));
            ps.setDouble(6, totalPrice);
            ps.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    // 2. Lấy danh sách booking của một chủ trọ
    public List<Booking> getBookingsByLandlord(int landlordId) {
        List<Booking> list = new ArrayList<>();
        String query = "SELECT b.* FROM bookings b " +
                      "JOIN rooms r ON b.room_id = r.id " +
                      "WHERE r.landlord_id = ? ORDER BY b.booking_date DESC";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setInt(1, landlordId);
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new Booking(
                    rs.getInt("id"),
                    rs.getInt("room_id"),
                    rs.getInt("renter_id"),
                    rs.getDate("booking_date"),
                    rs.getString("status"),
                    rs.getString("message"),
                    rs.getDate("check_in_date"),
                    rs.getDate("check_out_date"),
                    rs.getDouble("total_price")
                ));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return list;
    }
    
    // 3. Lấy danh sách booking của một người thuê
    public List<Booking> getBookingsByRenter(int renterId) {
        List<Booking> list = new ArrayList<>();
        String query = "SELECT * FROM bookings WHERE renter_id = ? ORDER BY booking_date DESC";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setInt(1, renterId);
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new Booking(
                    rs.getInt("id"),
                    rs.getInt("room_id"),
                    rs.getInt("renter_id"),
                    rs.getDate("booking_date"),
                    rs.getString("status"),
                    rs.getString("message"),
                    rs.getDate("check_in_date"),
                    rs.getDate("check_out_date"),
                    rs.getDouble("total_price")
                ));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return list;
    }
    
    // 4. Cập nhật trạng thái booking (APPROVE/REJECT)
    public void updateBookingStatus(int bookingId, String status) {
        String query = "UPDATE bookings SET status = ? WHERE id = ?";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setString(1, status);
            ps.setInt(2, bookingId);
            ps.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    // 5. Lấy chi tiết một booking
    public Booking getBookingById(int bookingId) {
        String query = "SELECT * FROM bookings WHERE id = ?";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setInt(1, bookingId);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                return new Booking(
                    rs.getInt("id"),
                    rs.getInt("room_id"),
                    rs.getInt("renter_id"),
                    rs.getDate("booking_date"),
                    rs.getString("status"),
                    rs.getString("message"),
                    rs.getDate("check_in_date"),
                    rs.getDate("check_out_date"),
                    rs.getDouble("total_price")
                );
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
    
    // 6. Kiểm tra phòng đã được đặt chưa trong khoảng thời gian
    public boolean isRoomAvailable(int roomId, Date checkInDate, Date checkOutDate) {
        String query = "SELECT COUNT(*) FROM bookings " +
                      "WHERE room_id = ? AND status IN ('PENDING', 'APPROVED') " +
                      "AND ((check_in_date <= ? AND check_out_date >= ?) " +
                      "OR (check_in_date <= ? AND check_out_date >= ?) " +
                      "OR (check_in_date >= ? AND check_out_date <= ?))";
        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(query);
            ps.setInt(1, roomId);
            ps.setDate(2, new java.sql.Date(checkInDate.getTime()));
            ps.setDate(3, new java.sql.Date(checkInDate.getTime()));
            ps.setDate(4, new java.sql.Date(checkOutDate.getTime()));
            ps.setDate(5, new java.sql.Date(checkOutDate.getTime()));
            ps.setDate(6, new java.sql.Date(checkInDate.getTime()));
            ps.setDate(7, new java.sql.Date(checkOutDate.getTime()));
            
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                return rs.getInt(1) == 0;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }
}
