<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-5 mb-5">
    
    <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="home">Trang chủ</a></li>
            <li class="breadcrumb-item"><a href="detail?id=${room.id}">Chi tiết phòng</a></li>
            <li class="breadcrumb-item active" aria-current="page">Đặt phòng</li>
        </ol>
    </nav>

    <div class="row">
        <div class="col-md-8">
            <div class="card shadow-sm">
                <div class="card-header bg-primary text-white">
                    <h4 class="mb-0"><i class="fa-regular fa-calendar-check"></i> Thông tin đặt phòng</h4>
                </div>
                <div class="card-body">
                    <c:if test="${not empty error}">
                        <div class="alert alert-danger alert-dismissible fade show" role="alert">
                            <i class="fa-solid fa-triangle-exclamation"></i> ${error}
                            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                        </div>
                    </c:if>
                    
                    <c:if test="${not empty success}">
                        <div class="alert alert-success alert-dismissible fade show" role="alert">
                            <i class="fa-solid fa-check-circle"></i> ${success}
                            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                        </div>
                    </c:if>

                    <form action="booking" method="post">
                        <input type="hidden" name="roomId" value="${room.id}">
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label for="checkInDate" class="form-label">Ngày nhận phòng *</label>
                                    <input type="date" class="form-control" id="checkInDate" name="checkInDate" required>
                                    <small class="text-muted">Chọn ngày bạn muốn nhận phòng</small>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label for="checkOutDate" class="form-label">Ngày trả phòng *</label>
                                    <input type="date" class="form-control" id="checkOutDate" name="checkOutDate" required>
                                    <small class="text-muted">Chọn ngày bạn dự kiến trả phòng</small>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mb-3">
                            <label for="message" class="form-label">Lời nhắn cho chủ trọ</label>
                            <textarea class="form-control" id="message" name="message" rows="4" 
                                      placeholder="Nhập lời nhắn hoặc yêu cầu đặc biệt cho chủ trọ..."></textarea>
                        </div>
                        
                        <div class="alert alert-info">
                            <i class="fa-solid fa-info-circle"></i> 
                            <strong>Lưu ý:</strong> Đặt phòng chỉ có hiệu lực khi được chủ trọ xác nhận. 
                            Chủ trọ sẽ liên hệ với bạn trong vòng 24 giờ.
                        </div>
                        
                        <div class="d-flex gap-2">
                            <button type="submit" class="btn btn-success btn-lg">
                                <i class="fa-regular fa-calendar-check"></i> Xác nhận đặt phòng
                            </button>
                            <a href="detail?id=${room.id}" class="btn btn-outline-secondary btn-lg">
                                <i class="fa-solid fa-arrow-left"></i> Quay lại
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        <div class="col-md-4">
            <div class="card shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">Thông tin phòng</h5>
                    <hr>
                    
                    <c:choose>
                        <c:when test="${not empty room.image}">
                            <img src="${room.image}" class="img-fluid rounded mb-3" alt="Ảnh phòng">
                        </c:when>
                        <c:otherwise>
                            <img src="https://via.placeholder.com/400x250" class="img-fluid rounded mb-3" alt="Ảnh mẫu">
                        </c:otherwise>
                    </c:choose>
                    
                    <h6 class="text-primary">${room.title}</h6>
                    <p class="text-danger fw-bold">
                        <fmt:formatNumber value="${room.price}" type="number" groupingUsed="true"/> VNĐ/tháng
                    </p>
                    <p class="mb-1"><i class="fa-solid fa-ruler-combined"></i> Diện tích: ${room.area} m²</p>
                    <p class="mb-0"><i class="fa-solid fa-location-dot"></i> ${room.address}</p>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkInDate').setAttribute('min', today);
    document.getElementById('checkOutDate').setAttribute('min', today);
    
    // Ensure check-out date is after check-in date
    document.getElementById('checkInDate').addEventListener('change', function() {
        document.getElementById('checkOutDate').setAttribute('min', this.value);
    });
});
</script>

<jsp:include page="/views/common/footer.jsp"></jsp:include>
