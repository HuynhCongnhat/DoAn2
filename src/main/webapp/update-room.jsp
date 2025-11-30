<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-5 mb-5">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card shadow">
                <div class="card-header bg-primary text-white">
                    <h4>Cập Nhật Thông Tin Phòng</h4>
                </div>
                <div class="card-body">
                    <form action="update-room" method="post">
                        <input type="hidden" name="id" value="${room.id}">

                        <div class="mb-3">
                            <label class="form-label">Tiêu đề bài đăng (*)</label>
                            <input type="text" name="title" class="form-control" value="${room.title}" required>
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Giá phòng (VNĐ) (*)</label>
                                <input type="number" name="price" class="form-control" value="${room.price}" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Diện tích (m2) (*)</label>
                                <input type="number" name="area" class="form-control" value="${room.area}" required>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Địa chỉ chi tiết (*)</label>
                            <input type="text" name="address" class="form-control" value="${room.address}" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Link ảnh (URL) (*)</label>
                            <input type="text" name="image" class="form-control" value="${room.image}">
                        </div>
                        
                        <div class="mb-3">
                            <img src="${room.image}" alt="Ảnh hiện tại" style="height: 100px; border-radius: 5px;">
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Mô tả chi tiết</label>
                            <textarea name="description" class="form-control" rows="5">${room.description}</textarea>
                        </div>

                        <button type="submit" class="btn btn-primary w-100">Lưu Thay Đổi</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>
