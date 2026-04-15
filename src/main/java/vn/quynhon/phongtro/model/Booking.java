package vn.quynhon.phongtro.model;

import java.util.Date;

public class Booking {
    private int id;
    private int roomId;
    private int renterId;
    private Date bookingDate;
    private String status; // PENDING, APPROVED, REJECTED, CANCELLED
    private String message;
    private Date checkInDate;
    private Date checkOutDate;
    private double totalPrice;

    public Booking() {
    }

    public Booking(int id, int roomId, int renterId, Date bookingDate, String status, String message, Date checkInDate, Date checkOutDate, double totalPrice) {
        this.id = id;
        this.roomId = roomId;
        this.renterId = renterId;
        this.bookingDate = bookingDate;
        this.status = status;
        this.message = message;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.totalPrice = totalPrice;
    }

    // Getters và Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public int getRoomId() { return roomId; }
    public void setRoomId(int roomId) { this.roomId = roomId; }
    
    public int getRenterId() { return renterId; }
    public void setRenterId(int renterId) { this.renterId = renterId; }
    
    public Date getBookingDate() { return bookingDate; }
    public void setBookingDate(Date bookingDate) { this.bookingDate = bookingDate; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public Date getCheckInDate() { return checkInDate; }
    public void setCheckInDate(Date checkInDate) { this.checkInDate = checkInDate; }
    
    public Date getCheckOutDate() { return checkOutDate; }
    public void setCheckOutDate(Date checkOutDate) { this.checkOutDate = checkOutDate; }
    
    public double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(double totalPrice) { this.totalPrice = totalPrice; }
}
