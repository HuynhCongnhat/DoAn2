package vn.quynhon.phongtro.controller;

import vn.quynhon.phongtro.dao.BookingDao;
import vn.quynhon.phongtro.model.Booking;
import vn.quynhon.phongtro.model.User;
import java.io.IOException;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebServlet(name = "MyBookingServlet", urlPatterns = {"/my-booking"})
public class MyBookingServlet extends HttpServlet {

    private BookingDao bookingDao = new BookingDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        HttpSession session = request.getSession();
        User account = (User) session.getAttribute("account");
        
        if (account == null) {
            response.sendRedirect("login");
            return;
        }
        
        // Chỉ người thuê (RENTER) mới được xem lịch sử đặt phòng của mình
        if (!account.getRole().equals("RENTER")) {
            response.sendRedirect("home");
            return;
        }
        
        List<Booking> bookings = bookingDao.getBookingsByRenter(account.getId());
        request.setAttribute("myBookings", bookings);
        
        request.getRequestDispatcher("my-booking.jsp").forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        HttpSession session = request.getSession();
        User account = (User) session.getAttribute("account");
        
        if (account == null) {
            response.sendRedirect("login");
            return;
        }
        
        // Xử lý hủy đặt phòng
        try {
            int bookingId = Integer.parseInt(request.getParameter("bookingId"));
            
            // Chỉ được hủy khi trạng thái là PENDING
            Booking booking = bookingDao.getBookingById(bookingId);
            if (booking != null && booking.getRenterId() == account.getId() 
                && booking.getStatus().equals("PENDING")) {
                
                bookingDao.updateBookingStatus(bookingId, "CANCELLED");
                request.setAttribute("success", "Đã hủy yêu cầu đặt phòng thành công!");
            } else {
                request.setAttribute("error", "Không thể hủy đặt phòng này!");
            }
            
        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("error", "Đã xảy ra lỗi! Vui lòng thử lại.");
        }
        
        // Load lại danh sách
        List<Booking> bookings = bookingDao.getBookingsByRenter(account.getId());
        request.setAttribute("myBookings", bookings);
        request.getRequestDispatcher("my-booking.jsp").forward(request, response);
    }
}
