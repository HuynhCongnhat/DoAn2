<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-5 mb-5">
    
    <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="home">Trang chủ</a></li>
            <li class="breadcrumb-item active" aria-current="page">Lịch sử đặt phòng</li>
        </ol>
    </nav>

    <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử Đặt phòng</h2>
        <a href="home" class="btn btn-primary">
            <i class="fa-solid fa-house"></i> Tìm phòng khác
        </a>
    </div>

    <c:if test="${not empty success}">
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <i class="fa-solid fa-check-circle"></i> ${success}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    </c:if>
    
    <c:if test="${not empty error}">
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <i class="fa-solid fa-triangle-exclamation"></i> ${error}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    </c:if>

    <c:if test="${empty myBookings}">
        <div class="alert alert-info text-center">
            <h4><i class="fa-solid fa-info-circle"></i> Chưa có lịch sử đặt phòng</h4>
            <p>Bạn chưa đặt phòng nào. Hãy tìm và đặt phòng ngay!</p>
            <a href="home" class="btn btn-primary">
                <i class="fa-solid fa-search"></i> Tìm phòng ngay
            </a>
        </div>
    </c:if>

    <c:if test="${not empty myBookings}">
        <div class="row">
            <c:forEach items="${myBookings}" var="booking">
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
                                    <c:when test="${booking.status == 'REJECTED'}">Bị từ chối</c:when>
                                    <c:otherwise>Đã hủy</c:otherwise>
                                </c:choose>
                            </span>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-8">
                                    <p class="mb-1"><strong>Phòng ID:</strong> ${booking.roomId}</p>
                                    <p class="mb-1"><strong>Ngày đặt:</strong> 
                                        <fmt:formatDate value="${booking.bookingDate}" pattern="dd/MM/yyyy HH:mm"/>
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
                                            <strong>Lời nhắn của bạn:</strong> ${booking.message}
                                        </div>
                                    </c:if>
                                </div>
                                <div class="col-md-4">
                                    <div class="d-grid gap-2">
                                        <c:if test="${booking.status == 'PENDING'}">
                                            <form action="my-booking" method="post" class="d-inline">
                                                <input type="hidden" name="bookingId" value="${booking.id}">
                                                <button type="submit" class="btn btn-danger btn-sm w-100" 
                                                        onclick="return confirm('Bạn có chắc chắn muốn hủy yêu cầu đặt phòng này?')">
                                                    <i class="fa-solid fa-times"></i> Hủy đặt phòng
                                                </button>
                                            </form>
                                            
                                            <div class="alert alert-warning small mb-0">
                                                <i class="fa-solid fa-clock"></i> Đang chờ chủ trọ xác nhận
                                            </div>
                                        </c:if>
                                        
                                        <c:if test="${booking.status == 'APPROVED'}">
                                            <button class="btn btn-success btn-sm w-100" disabled>
                                                <i class="fa-solid fa-check-circle"></i> Đã được duyệt
                                            </button>
                                            <div class="alert alert-success small mb-0">
                                                <i class="fa-solid fa-phone"></i> Chủ trọ sẽ liên hệ với bạn
                                            </div>
                                        </c:if>
                                        
                                        <c:if test="${booking.status == 'REJECTED'}">
                                            <button class="btn btn-outline-danger btn-sm w-100" disabled>
                                                <i class="fa-solid fa-times-circle"></i> Bị từ chối
                                            </button>
                                            <div class="alert alert-danger small mb-0">
                                                <i class="fa-solid fa-info-circle"></i> Vui lòng đặt phòng khác
                                            </div>
                                        </c:if>
                                        
                                        <c:if test="${booking.status == 'CANCELLED'}">
                                            <button class="btn btn-outline-secondary btn-sm w-100" disabled>
                                                <i class="fa-solid fa-ban"></i> Đã hủy
                                            </button>
                                        </c:if>
                                        
                                        <a href="detail?id=${booking.roomId}" class="btn btn-outline-primary btn-sm w-100">
                                            <i class="fa-solid fa-eye"></i> Xem lại phòng
                                        </a>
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
