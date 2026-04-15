package vn.quynhon.phongtro.controller;

import vn.quynhon.phongtro.dao.BookingDao;
import vn.quynhon.phongtro.dao.RoomDao;
import vn.quynhon.phongtro.model.Booking;
import vn.quynhon.phongtro.model.Room;
import vn.quynhon.phongtro.model.User;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebServlet(name = "BookingServlet", urlPatterns = {"/booking", "/manage-booking", "/update-booking"})
public class BookingServlet extends HttpServlet {

    private BookingDao bookingDao = new BookingDao();
    private RoomDao roomDao = new RoomDao();
    private SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        String path = request.getServletPath();
        HttpSession session = request.getSession();
        User account = (User) session.getAttribute("account");
        
        if (account == null) {
            response.sendRedirect("login");
            return;
        }
        
        if (path.equals("/manage-booking")) {
            // Quản lý booking cho chủ trọ
            if (!account.getRole().equals("LANDLORD")) {
                response.sendRedirect("home");
                return;
            }
            
            List<Booking> bookings = bookingDao.getBookingsByLandlord(account.getId());
            request.setAttribute("bookings", bookings);
            request.getRequestDispatcher("manage-booking.jsp").forward(request, response);
            
        } else if (path.equals("/booking")) {
            // Hiển thị form đặt phòng
            String roomId = request.getParameter("roomId");
            if (roomId != null) {
                Room room = roomDao.getRoomById(roomId);
                if (room != null) {
                    request.setAttribute("room", room);
                    request.getRequestDispatcher("booking-form.jsp").forward(request, response);
                } else {
                    response.sendRedirect("home");
                }
            } else {
                response.sendRedirect("home");
            }
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        String path = request.getServletPath();
        HttpSession session = request.getSession();
        User account = (User) session.getAttribute("account");
        
        if (account == null) {
            response.sendRedirect("login");
            return;
        }
        
        if (path.equals("/booking")) {
            // Xử lý đặt phòng
            try {
                int roomId = Integer.parseInt(request.getParameter("roomId"));
                String message = request.getParameter("message");
                String checkInStr = request.getParameter("checkInDate");
                String checkOutStr = request.getParameter("checkOutDate");
                
                Date checkInDate = dateFormat.parse(checkInStr);
                Date checkOutDate = dateFormat.parse(checkOutStr);
                
                // Lấy thông tin phòng để tính giá
                Room room = roomDao.getRoomById(String.valueOf(roomId));
                if (room == null) {
                    request.setAttribute("error", "Phòng không tồn tại!");
                    request.getRequestDispatcher("booking-form.jsp").forward(request, response);
                    return;
                }
                
                // Kiểm tra phòng có sẵn không
                if (!bookingDao.isRoomAvailable(roomId, checkInDate, checkOutDate)) {
                    request.setAttribute("error", "Phòng đã được đặt trong khoảng thời gian này!");
                    request.setAttribute("room", room);
                    request.getRequestDispatcher("booking-form.jsp").forward(request, response);
                    return;
                }
                
                // Tính tổng giá (số ngày * giá phòng)
                long diffInMillis = checkOutDate.getTime() - checkInDate.getTime();
                long diffInDays = diffInMillis / (1000 * 60 * 60 * 24);
                double totalPrice = diffInDays * room.getPrice();
                
                // Tạo booking
                bookingDao.createBooking(roomId, account.getId(), message, checkInDate, checkOutDate, totalPrice);
                
                request.setAttribute("success", "Đặt phòng thành công! Vui lòng chờ chủ trọ xác nhận.");
                response.sendRedirect("my-booking");
                
            } catch (Exception e) {
                e.printStackTrace();
                request.setAttribute("error", "Đã xảy ra lỗi! Vui lòng thử lại.");
                request.getRequestDispatcher("booking-form.jsp").forward(request, response);
            }
            
        } else if (path.equals("/update-booking")) {
            // Cập nhật trạng thái booking (chỉ chủ trọ)
            if (!account.getRole().equals("LANDLORD")) {
                response.sendRedirect("home");
                return;
            }
            
            try {
                int bookingId = Integer.parseInt(request.getParameter("bookingId"));
                String status = request.getParameter("status");
                
                bookingDao.updateBookingStatus(bookingId, status);
                response.sendRedirect("manage-booking");
                
            } catch (Exception e) {
                e.printStackTrace();
                response.sendRedirect("manage-booking");
            }
        }
    }
}
