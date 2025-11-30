<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-4">
    <div class="p-5 mb-4 bg-light rounded-3 shadow-sm text-center">
        <h1 class="display-5 fw-bold">Tìm phòng trọ nhanh chóng</h1>
        <p class="fs-4">Hàng trăm phòng trọ mới được cập nhật mỗi ngày tại Quy Nhơn.</p>
    </div>

    <div class="row justify-content-center mb-5">
        <div class="col-md-8">
            <div class="card p-4 shadow-sm bg-primary bg-gradient text-white rounded-3">
                <h4 class="text-center mb-3">Bạn muốn tìm phòng ở đâu?</h4>
                <form action="search" method="get" class="d-flex">
                    <input class="form-control form-control-lg me-2" 
                           type="search" 
                           name="keyword" 
                           placeholder="Nhập tên phòng, tên đường, quận huyện..." 
                           value="${lastSearch}" 
                           aria-label="Search">
                    <button class="btn btn-warning btn-lg fw-bold" type="submit">
                        <i class="fa-solid fa-magnifying-glass"></i> Tìm
                    </button>
                </form>
            </div>
        </div>
    </div>
    
    <h2 class="text-primary mb-3 border-bottom pb-2">
        <c:if test="${not empty lastSearch}">Kết quả tìm kiếm cho: "${lastSearch}"</c:if>
        <c:if test="${empty lastSearch}">Danh sách phòng mới nhất</c:if>
    </h2>

    <c:if test="${empty listRoom}">
        <div class="alert alert-warning text-center mt-4 shadow-sm">
            <h4><i class="fa-solid fa-triangle-exclamation"></i> Không tìm thấy phòng trọ nào!</h4>
            <p>Rất tiếc, hệ thống không tìm thấy kết quả phù hợp với từ khóa <strong>"${lastSearch}"</strong>.</p>
            <p>Vui lòng thử lại với từ khóa khác hoặc quay lại <a href="home">Trang chủ</a>.</p>
        </div>
    </c:if>
    <div class="row">
        <c:forEach items="${listRoom}" var="o">
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <c:choose>
                        <c:when test="${not empty o.image}">
                            <img src="${o.image}" class="card-img-top" alt="Ảnh phòng" style="height: 200px; object-fit: cover;">
                        </c:when>
                        <c:otherwise>
                            <img src="https://via.placeholder.com/300x200" class="card-img-top" alt="Ảnh mẫu" style="height: 200px; object-fit: cover;">
                        </c:otherwise>
                    </c:choose>

                    <div class="card-body">
                        <h5 class="card-title text-truncate" title="${o.title}">${o.title}</h5>
                        <p class="card-text text-danger fw-bold mb-1">
                            <fmt:formatNumber value="${o.price}" type="currency" currencySymbol=""/> VNĐ/tháng
                        </p>
                        <p class="card-text text-muted small"><i class="fa-solid fa-location-dot"></i> ${o.address}</p>
                        <p class="card-text">Diện tích: ${o.area} m²</p>
                    </div>
                    <div class="card-footer bg-white border-top-0">
                        <a href="detail?id=${o.id}" class="btn btn-outline-primary w-100">Xem chi tiết</a>
                    </div>
                </div>
            </div>
        </c:forEach>
    </div>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>