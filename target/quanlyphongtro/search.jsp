<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>

<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-4">
    
    <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="home">Trang chính</a></li>
            <li class="breadcrumb-item active" aria-current="page">Tìm phòng</li>
        </ol>
    </nav>

    <div class="row">
        <!-- Form tìm kiếm nâng cao -->
        <div class="col-md-4">
            <div class="card shadow-sm mb-4">
                <div class="card-header bg-primary text-white">
                    <h5 class="mb-0"><i class="fa-solid fa-search"></i> Tìm kiếm phòng</h5>
                </div>
                <div class="card-body">
                    <form action="search" method="get">
                        <div class="mb-3">
                            <label for="keyword" class="form-label">T khóa</label>
                            <input type="text" class="form-control" id="keyword" name="keyword" 
                                   value="${lastSearch}" placeholder="Nh p tên phòng, du ng, qu n...">
                        </div>
                        
                        <div class="mb-3">
                            <label for="minPrice" class="form-label">Giá tối thiểu</label>
                            <input type="number" class="form-control" id="minPrice" name="minPrice" 
                                   placeholder="VN D/tháng">
                        </div>
                        
                        <div class="mb-3">
                            <label for="maxPrice" class="form-label">Giá tối đa</label>
                            <input type="number" class="form-control" id="maxPrice" name="maxPrice" 
                                   placeholder="VN D/tháng">
                        </div>
                        
                        <div class="mb-3">
                            <label for="minArea" class="form-label">Diện tích tối thiểu</label>
                            <input type="number" class="form-control" id="minArea" name="minArea" 
                                   placeholder="m²">
                        </div>
                        
                        <div class="mb-3">
                            <label for="maxArea" class="form-label">Diện tích tối đa</label>
                            <input type="number" class="form-control" id="maxArea" name="maxArea" 
                                   placeholder="m²">
                        </div>
                        
                        <div class="d-grid gap-2">
                            <button type="submit" class="btn btn-primary">
                                <i class="fa-solid fa-search"></i> Tìm kiếm
                            </button>
                            <a href="search" class="btn btn-outline-secondary">
                                <i class="fa-solid fa-rotate-left"></i> Xóa lựa chọn
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        <!-- K t qu tìm ki m -->
        <div class="col-md-8">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h3>
                    <c:if test="${not empty lastSearch}">
                        <i class="fa-solid fa-magnifying-glass"></i> Kết quả tìm kiếm: "${lastSearch}"
                    </c:if>
                    <c:if test="${empty lastSearch}">
                        <i class="fa-solid fa-list"></i> Tất cả phòng trọ
                    </c:if>
                </h3>
                <span class="badge bg-primary">
                    <c:if test="${not empty listRoom}">${fn:length(listRoom)} phòng</c:if>
                    <c:if test="${empty listRoom}">0 phòng</c:if>
                </span>
            </div>

            <c:if test="${empty listRoom}">
                <div class="alert alert-warning text-center">
                    <h4><i class="fa-solid fa-triangle-exclamation"></i> Không tìm thấy phòng nào!</h4>
                    <p>
                        <c:if test="${not empty lastSearch}">
                            Không có kết quả nào phù hợp với từ khóa <strong>"${lastSearch}"</strong>.
                        </c:if>
                        <c:if test="${empty lastSearch}">
                            Hiển thị không có phòng trọ nào.
                        </c:if>
                    </p>
                    <p>Thay đổi tiêu chí tìm kiếm hoặc quay lại <a href="home">trang chủ</a>.</p>
                </div>
            </c:if>

            <c:if test="${not empty listRoom}">
                <div class="row">
                    <c:forEach items="${listRoom}" var="o">
                        <div class="col-md-6 mb-4">
                            <div class="card h-100 shadow-sm">
                                <c:choose>
                                    <c:when test="${not empty o.image}">
                                        <c:choose>
                                            <c:when test="${fn:startsWith(o.image, 'http')}">
                                                <img src="${o.image}" class="card-img-top" alt=" Ảnh phòng" style="height:200px;object-fit:cover;">
                                            </c:when>
                                            <c:otherwise>
                                                <img src="<c:url value='/${o.image}'/>" class="card-img-top" alt=" Ảnh phòng" style="height:200px;object-fit:cover;">
                                            </c:otherwise>
                                        </c:choose>
                                    </c:when>
                                    <c:otherwise>
                                        <img src="https://via.placeholder.com/400x250" class="card-img-top" alt=" Ảnh mẫu" style="height: 200px; object-fit: cover;">
                                    </c:otherwise>
                                </c:choose>

                                <div class="card-body">
                                    <h5 class="card-title text-truncate" title="${o.title}">${o.title}</h5>
                                    <p class="card-text text-danger fw-bold mb-1">
                                        <fmt:formatNumber value="${o.price}" type="number" groupingUsed="true"/> VND/tháng
                                    </p>
                                    <p class="card-text text-muted small"><i class="fa-solid fa-location-dot"></i> ${o.address}</p>
                                    <p class="card-text">Diện tích: ${o.area} m²</p>
                                </div>
                                <div class="card-footer bg-white border-top-0">
                                    <a href="detail?id=${o.id}" class="btn btn-primary w-100">Xem chi tiết</a>
                                </div>
                            </div>
                        </div>
                    </c:forEach>
                </div>
            </c:if>
        </div>
    </div>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>
