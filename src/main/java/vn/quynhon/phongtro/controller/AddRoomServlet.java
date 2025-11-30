package vn.quynhon.phongtro.controller;

import vn.quynhon.phongtro.dao.RoomDao;
import vn.quynhon.phongtro.model.User;
import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebServlet("/add-room")
public class AddRoomServlet extends HttpServlet {

    // 1. GET: Hiện form nhập liệu
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.getRequestDispatcher("room-form.jsp").forward(request, response);
    }

    // 2. POST: Nhận dữ liệu và Lưu vào DB
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8"); // Xử lý tiếng Việt

        // Lấy thông tin người đăng (Chủ trọ)
        HttpSession session = request.getSession();
        User acc = (User) session.getAttribute("account");
        
        // Lấy dữ liệu từ Form
        String title = request.getParameter("title");
        String image = request.getParameter("image"); // Tạm thời nhập Link ảnh
        String price = request.getParameter("price");
        String area = request.getParameter("area");
        String address = request.getParameter("address");
        String description = request.getParameter("description");

        // Gọi DAO lưu lại
        RoomDao dao = new RoomDao();
        dao.insertRoom(acc.getId(), title, description, 
                       Double.parseDouble(price), Double.parseDouble(area), 
                       address, image);
        
        // Lưu xong thì quay về trang quản lý
        response.sendRedirect("manage-room");
    }
}