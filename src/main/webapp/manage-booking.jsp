<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-5 mb-5">
    
    <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="home">Trang chủ</a></li>
            <li class="breadcrumb-item active" aria-current="page">Quản lý đặt phòng</li>
        </ol>
    </nav>

    <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="fa-solid fa-calendar-check"></i> Quản lý Đặt phòng</h2>
        <a href="manage-room" class="btn btn-primary">
            <i class="fa-solid fa-house"></i> Quản lý phòng trọ
        </a>
    </div>

    <c:if test="${empty bookings}">
        <div class="alert alert-info text-center">
            <h4><i class="fa-solid fa-info-circle"></i> Chưa có yêu cầu đặt phòng nào</h4>
            <p>Hiện tại chưa có người nào đặt phòng của bạn.</p>
        </div>
    </c:if>

    <c:if test="${not empty bookings}">
        <div class="row">
            <c:forEach items="${bookings}" var="booking">
                <div class="col-md-6 mb-4">
                    <div class="card shadow-sm">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h6 class="mb-0">
                                <i class="fa-solid fa-hashtag"></i> Mã đặt: #${booking.id}
                            </h6>
                            <span class="badge 
                                <c:choose>
                                    <c:when test="${booking.status == 'PENDING'}">bg-warning</c:when>
                                    <c:when test="${booking.status == 'APPROVED'}">bg-success</c:when>
                                    <c:when test="${booking.status == 'REJECTED'}">bg-danger</c:when>
                                    <c:otherwise>bg-secondary</c:otherwise>
                                </c:choose>
                            ">
                                <c:choose>
                                    <c:when test="${booking.status == 'PENDING'}">Chờ xác nhận</c:when>
                                    <c:when test="${booking.status == 'APPROVED'}">Đã duyệt</c:when>
                                    <c:when test="${booking.status == 'REJECTED'}">Đã từ chối</c:when>
                                    <c:otherwise>Đã hủy</c:otherwise>
                                </c:choose>
                            </span>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-8">
                                    <p class="mb-1"><strong>Phòng ID:</strong> ${booking.roomId}</p>
                                    <p class="mb-1"><strong>Người thuê ID:</strong> ${booking.renterId}</p>
                                    <p class="mb-1"><strong>Ngày đặt:</strong> 
                                        <fmt:formatDate value="${booking.bookingDate}" pattern="dd/MM/yyyy"/>
                                    </p>
                                    <p class="mb-1"><strong>Nhận phòng:</strong> 
                                        <fmt:formatDate value="${booking.checkInDate}" pattern="dd/MM/yyyy"/>
                                    </p>
                                    <p class="mb-1"><strong>Trả phòng:</strong> 
                                        <fmt:formatDate value="${booking.checkOutDate}" pattern="dd/MM/yyyy"/>
                                    </p>
                                    <p class="mb-2"><strong>Tổng tiền:</strong> 
                                        <span class="text-danger fw-bold">
                                            <fmt:formatNumber value="${booking.totalPrice}" type="number" groupingUsed="true"/> VNĐ
                                        </span>
                                    </p>
                                    
                                    <c:if test="${not empty booking.message}">
                                        <div class="alert alert-light small">
                                            <strong>Lời nhắn:</strong> ${booking.message}
                                        </div>
                                    </c:if>
                                </div>
                                <div class="col-md-4">
                                    <div class="d-grid gap-2">
                                        <c:if test="${booking.status == 'PENDING'}">
                                            <form action="update-booking" method="post" class="d-inline">
                                                <input type="hidden" name="bookingId" value="${booking.id}">
                                                <input type="hidden" name="status" value="APPROVED">
                                                <button type="submit" class="btn btn-success btn-sm w-100" 
                                                        onclick="return confirm('Bạn có chắc chắn muốn duyệt yêu cầu này?')">
                                                    <i class="fa-solid fa-check"></i> Duyệt
                                                </button>
                                            </form>
                                            
                                            <form action="update-booking" method="post" class="d-inline">
                                                <input type="hidden" name="bookingId" value="${booking.id}">
                                                <input type="hidden" name="status" value="REJECTED">
                                                <button type="submit" class="btn btn-danger btn-sm w-100"
                                                        onclick="return confirm('Bạn có chắc chắn muốn từ chối yêu cầu này?')">
                                                    <i class="fa-solid fa-times"></i> Từ chối
                                                </button>
                                            </form>
                                        </c:if>
                                        
                                        <c:if test="${booking.status == 'APPROVED'}">
                                            <button class="btn btn-outline-success btn-sm w-100" disabled>
                                                <i class="fa-solid fa-check-circle"></i> Đã duyệt
                                            </button>
                                        </c:if>
                                        
                                        <c:if test="${booking.status == 'REJECTED'}">
                                            <button class="btn btn-outline-danger btn-sm w-100" disabled>
                                                <i class="fa-solid fa-times-circle"></i> Đã từ chối
                                            </button>
                                        </c:if>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </c:forEach>
        </div>
    </c:if>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>
