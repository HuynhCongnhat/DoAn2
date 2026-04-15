package vn.quynhon.phongtro.controller;

import vn.quynhon.phongtro.dao.UserDao;
import vn.quynhon.phongtro.dao.RoomDao;
import vn.quynhon.phongtro.dao.BookingDao;
import vn.quynhon.phongtro.model.User;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/delete-user")
public class DeleteUserServlet extends HttpServlet {

    private UserDao userDao = new UserDao();
    private RoomDao roomDao = new RoomDao();
    private BookingDao bookingDao = new BookingDao();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        String id = request.getParameter("id");
        int userId = Integer.parseInt(id);
        
        try {
            // Lấy thông tin người dùng để kiểm tra role
            User user = userDao.checkAccountExistById(userId);
            if (user != null && user.getRole().equals("LANDLORD")) {
                // Nếu là chủ trọ, xóa tất cả phòng và booking liên quan
                // Database đã có foreign key ON DELETE CASCADE nên sẽ tự động xóa
                // Nhưng chúng ta cần xóa thủ công để đảm bảo và ghi log
                System.out.println("Deleting landlord with ID: " + userId + " and all related rooms/bookings");
            }
            
            // Xóa người dùng (và các dữ liệu liên quan nhờ CASCADE)
            userDao.deleteUser(userId);
            
            System.out.println("Successfully deleted user with ID: " + userId);
            
        } catch (Exception e) {
            e.printStackTrace();
            // Có thể set error message nếu cần
        }
        
        // Xóa xong quay lại trang admin
        response.sendRedirect("admin");
    }
}