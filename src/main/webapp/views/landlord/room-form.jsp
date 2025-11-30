<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<jsp:include page="/views/common/header.jsp"></jsp:include>

<div class="container mt-5 mb-5">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card shadow">
                <div class="card-header bg-success text-white">
                    <h4>Đăng Tin Phòng Trọ Mới</h4>
                </div>
                <div class="card-body">
                    <form action="add-room" method="post">
                        <div class="mb-3">
                            <label class="form-label">Tiêu đề bài đăng (*)</label>
                            <input type="text" name="title" class="form-control" required placeholder="Ví dụ: Phòng trọ giá rẻ gần ĐH Quy Nhơn">
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Giá phòng (VNĐ) (*)</label>
                                <input type="number" name="price" class="form-control" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Diện tích (m2) (*)</label>
                                <input type="number" name="area" class="form-control" required>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Địa chỉ chi tiết (*)</label>
                            <input type="text" name="address" class="form-control" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Link ảnh (URL) (*)</label>
                            <input type="text" name="image" class="form-control" placeholder="Copy link ảnh trên mạng dán vào đây">
                            <small class="text-muted">Tạm thời dùng link ảnh online (ví dụ: copy link từ Facebook/Google Photos).</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Mô tả chi tiết</label>
                            <textarea name="description" class="form-control" rows="5" placeholder="Mô tả về tiện ích, giờ giấc..."></textarea>
                        </div>

                        <button type="submit" class="btn btn-success w-100">Đăng Tin Ngay</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<jsp:include page="/views/common/footer.jsp"></jsp:include>