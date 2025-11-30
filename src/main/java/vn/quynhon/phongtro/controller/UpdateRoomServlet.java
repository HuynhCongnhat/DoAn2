package vn.quynhon.phongtro.controller;

import vn.quynhon.phongtro.dao.RoomDao;
import vn.quynhon.phongtro.model.Room;
import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/update-room")
public class UpdateRoomServlet extends HttpServlet {

    // 1. GET: Lấy thông tin phòng cũ đổ lên Form để người dùng sửa
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String id = request.getParameter("id");
        RoomDao dao = new RoomDao();
        Room r = dao.getRoomById(id);
        
        request.setAttribute("room", r);
        request.getRequestDispatcher("update-room.jsp").forward(request, response);
    }

    // 2. POST: Nhận dữ liệu mới và Lưu vào Database
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        
        // Lấy ID (được giấu trong thẻ input hidden)
        String idStr = request.getParameter("id");
        int id = Integer.parseInt(idStr);
        
        String title = request.getParameter("title");
        String image = request.getParameter("image");
        String price = request.getParameter("price");
        String area = request.getParameter("area");
        String address = request.getParameter("address");
        String description = request.getParameter("description");

        RoomDao dao = new RoomDao();
        dao.updateRoom(id, title, description, 
                       Double.parseDouble(price), Double.parseDouble(area), 
                       address, image);
        
        // Cập nhật xong thì quay về trang quản lý
        response.sendRedirect("manage-room");
    }
}