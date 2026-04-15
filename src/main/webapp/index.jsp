<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-4">
    <div class="p-5 mb-4 bg-light rounded-3 shadow-sm text-center">
        <h1 class="display-5 fw-bold">Tìm phòng trọ nhanh chóng</h1>
        <p class="fs-4">Hàng trăm phòng trọ mới được cập nhật mỗi ngày tại Quy Nhơn.</p>
    </div>

    
    <!-- Phòng Mới Nhất -->
    <section class="mb-5">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 class="text-primary border-bottom pb-2">
                <i class="fa-solid fa-sparkles"></i> Phòng Mới Nhất
            </h2>
            <a href="search" class="btn btn-outline-primary">Xem thêm</a>
        </div>
        
        <c:if test="${empty newestRooms}">
            <div class="alert alert-info text-center">
                <i class="fa-solid fa-info-circle"></i> Chưa có phòng mới nào.
            </div>
        </c:if>
        
        <div class="row">
            <c:forEach items="${newestRooms}" var="o">
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <c:choose>
                            <c:when test="${not empty o.image}">
                                <c:choose>
                                    <c:when test="${fn:startsWith(o.image, 'http')}">
                                        <img src="${o.image}" class="card-img-top" alt="Ảnh phòng" style="height:200px;object-fit:cover;">
                                    </c:when>
                                    <c:otherwise>
                                        <img src="<c:url value='/${o.image}'/>" class="card-img-top" alt="Ảnh phòng" style="height:200px;object-fit:cover;">
                                    </c:otherwise>
                                </c:choose>
                            </c:when>
                            <c:otherwise>
                                <img src="https://via.placeholder.com/300x200" class="card-img-top" alt="Ảnh mẫu" style="height: 200px; object-fit: cover;">
                            </c:otherwise>
                        </c:choose>

                        <div class="card-body">
                            <h5 class="card-title text-truncate" title="${o.title}">${o.title}</h5>
                            <p class="card-text text-danger fw-bold mb-1">
                                <fmt:formatNumber value="${o.price}" type="number" groupingUsed="true"/> VNĐ/tháng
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
    </section>
    
    <!-- Phòng Được Tìm Nhiều Nhất -->
    <section class="mb-5">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 class="text-success border-bottom pb-2">
                <i class="fa-solid fa-fire"></i> Phòng Hot Nhất
            </h2>
            <a href="search" class="btn btn-outline-success">Xem thêm</a>
        </div>
        
        <c:if test="${empty mostBookedRooms}">
            <div class="alert alert-info text-center">
                <i class="fa-solid fa-info-circle"></i> Chưa có phòng nào được quan tâm.
            </div>
        </c:if>
        
        <div class="row">
            <c:forEach items="${mostBookedRooms}" var="o">
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm border-success">
                        <div class="position-relative">
                            <c:choose>
                                <c:when test="${not empty o.image}">
                                    <c:choose>
                                        <c:when test="${fn:startsWith(o.image, 'http')}">
                                            <img src="${o.image}" class="card-img-top" alt="Ảnh phòng" style="height:200px;object-fit:cover;">
                                        </c:when>
                                        <c:otherwise>
                                            <img src="<c:url value='/${o.image}'/>" class="card-img-top" alt="Ảnh phòng" style="height:200px;object-fit:cover;">
                                        </c:otherwise>
                                    </c:choose>
                                </c:when>
                                <c:otherwise>
                                    <img src="https://via.placeholder.com/300x200" class="card-img-top" alt="Ảnh mẫu" style="height: 200px; object-fit: cover;">
                                </c:otherwise>
                            </c:choose>
                            <span class="position-absolute top-0 end-0 m-2 badge bg-danger">
                                <i class="fa-solid fa-fire"></i> Hot
                            </span>
                        </div>

                        <div class="card-body">
                            <h5 class="card-title text-truncate" title="${o.title}">${o.title}</h5>
                            <p class="card-text text-danger fw-bold mb-1">
                                <fmt:formatNumber value="${o.price}" type="number" groupingUsed="true"/> VNĐ/tháng
                            </p>
                            <p class="card-text text-muted small"><i class="fa-solid fa-location-dot"></i> ${o.address}</p>
                            <p class="card-text">Diện tích: ${o.area} m²</p>
                        </div>
                        <div class="card-footer bg-white border-top-0">
                            <a href="detail?id=${o.id}" class="btn btn-success w-100">Xem chi tiết</a>
                        </div>
                    </div>
                </div>
            </c:forEach>
        </div>
    </section>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>