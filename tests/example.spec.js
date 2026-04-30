// const { test, expect } = require('@playwright/test');

// test('Kiểm tra chức năng đăng nhập', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Kiểm tra tiêu đề trang đăng nhập
//   await expect(page.locator('h4:has-text("ĐĂNG NHẬP HỆ THỐNG")')).toBeVisible();
  
//   // Kiểm tra các trường trong form
//   await expect(page.locator('label:has-text("Tên đăng nhập")')).toBeVisible();
//   await expect(page.locator('input[name="user"]')).toBeVisible();
  
//   await expect(page.locator('label:has-text("Mật khẩu")')).toBeVisible();
//   await expect(page.locator('input[name="pass"]')).toBeVisible();
  
//   // Kiểm tra các nút
//   await expect(page.locator('button:has-text("Đăng Nhập")')).toBeVisible();
//   await expect(page.locator('a:has-text("Đăng ký ngay")')).toBeVisible();
// });

// test('Kiểm tra đăng nhập thành công', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Nhập thông tin đăng nhập hợp lệ
//   await page.fill('input[name="user"]', 'nhat'); // User có trong database
//   await page.fill('input[name="pass"]', '123456');
  
//   // Click nút đăng nhập
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Kiểm tra chuyển hướng đến trang chủ
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
//   // Kiểm tra session đã đăng nhập (hiển thị username)
//   await expect(page.locator('text=/Xin chào, nhat/')).toBeVisible();
// });

// test('Kiểm tra đăng nhập sai mật khẩu', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Nhập đúng username, sai password
//   await page.fill('input[name="user"]', 'nhat'); // User có trong database
//   await page.fill('input[name="pass"]', 'wrongpassword');
  
//   // Click nút đăng nhập
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Kiểm tra thông báo lỗi
//   await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  
//   // Vẫn ở trang đăng nhập
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
// });

// test('Kiểm tra đăng nhập sai tên người dùng', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Nhập username không tồn tại
//   await page.fill('input[name="user"]', 'nonexistentuser');
//   await page.fill('input[name="pass"]', '123456');
  
//   // Click nút đăng nhập
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Kiểm tra thông báo lỗi
//   await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  
//   // Vẫn ở trang đăng nhập
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
// });

// test('Kiểm tra đăng nhập với trường rỗng', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Để trống cả hai trường
//   await page.fill('input[name="user"]', '');
//   await page.fill('input[name="pass"]', '');
  
//   // Click nút đăng nhập
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Vẫn ở trang đăng nhập (không chuyển hướng)
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
// });

// test('Kiểm tra đăng nhập với vai trò ADMIN', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Nhập thông tin admin
//   await page.fill('input[name="user"]', 'admin'); // Admin có trong schema.sql
//   await page.fill('input[name="pass"]', '123456');
  
//   // Click nút đăng nhập
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Kiểm tra chuyển hướng đến trang admin (nhưng trong code hiện tại redirect về home)
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
//   // Kiểm tra session admin
//   await expect(page.locator('text=/Xin chào, admin/')).toBeVisible();
// });
// // ------------------------------------------------------------------
// test('Kiểm tra chức năng đăng xuất', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
//   // Đăng nhập trước để có phiên đăng xuất
//   await page.fill('input[name="user"]', 'nhat');
//   await page.fill('input[name="pass"]', '123456');
//   await page.click('button:has-text("Đăng nhập")');
  
//   // Kiểm tra đã đăng nhập thành công
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
//   // Click vào menu người dùng và chọn đăng xuất
//   await page.click('.dropdown-toggle');
//   await page.click('a:has-text("Đăng xuất")');
  
//   // Kiểm tra chuyển hướng về trang chủ
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
//   // Kiểm tra không còn session người dùng
//   await expect(page.locator('text=/Xin chào,/')).not.toBeVisible();
  
//   // Kiểm tra hiển thị nút Đăng nhập/Đăng ký
//   await expect(page.locator('a:has-text("Đăng nhập")')).toBeVisible();
//   await expect(page.locator('a:has-text("Đăng ký")')).toBeVisible();
// });

// test('Kiểm tra đăng xuất khi chưa đăng nhập', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/home');
  
//   // Thử truy cập trực tiếp trang logout
//   await page.goto('http://localhost:8080/quanlyphongtro/logout');
  
//   // Kiểm tra chuyển hướng về trang chủ
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
// });
// // -------------------------------------------------------------

// test('Kiểm tra chức năng đổi mật khẩu', async ({ page }) => {
//   // Đăng nhập trước để có thể đổi mật khẩu
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
//   await page.getByPlaceholder('Nhập username...').fill('nhat');
//   await page.getByPlaceholder('Nhập password...').fill('123456');

//   await page.getByRole('button', { name: /đăng nhập/i }).click();

//   // Đảm bảo login thành công
//   await expect(page).toHaveURL(/home/);
  
//   // Click vào menu người dùng và chọn đổi mật khẩu
//   await page.click('.dropdown-toggle');
//   await page.click('a:has-text("Đổi mật khẩu")');
  
//   // Kiểm tra chuyển hướng đến trang đổi mật khẩu
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/change-password');
  
//   await expect(page.getByLabel('Mật khẩu cũ')).toBeVisible();
//   await expect(page.getByLabel('Mật khẩu mới')).toBeVisible();
//   await expect(page.getByLabel('Nhập lại mật khẩu mới')).toBeVisible();

//   await expect(page.getByRole('button', { name: /lưu/i })).toBeVisible();
// });

// test('Kiểm tra đổi mật khẩu thành công', async ({ page }) => {
//   // Đăng nhập trước
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
//   await page.fill('input[name="user"]', 'nhat');
//   await page.fill('input[name="pass"]', '123456');
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Chuyển đến trang đổi mật khẩu
//   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
  
//   // Nhập thông tin đổi mật khẩu
//   await page.fill('input[name="oldPass"]', '123456');
//   await page.fill('input[name="newPass"]', 'newpassword123');
//   await page.fill('input[name="confirmPass"]', 'newpassword123');
  
//   // Click nút đổi mật khẩu
//   await page.click('button:has-text("Lưu Thay Đổi")');
  
//   // Chờ xử lý
//   await page.waitForTimeout(2000);
  
//   // Kiểm tra thông báo thành công
//   await expect(page.locator('text=/Đổi mật khẩu thành công/')).toBeVisible();
// });

// test('Kiểm tra đổi mật khẩu sai mật khẩu cũ', async ({ page }) => {
//   // Đăng nhập trước
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
//   await page.fill('input[name="user"]', 'nhat');
//   await page.fill('input[name="pass"]', '123456');
//   await page.click('button:has-text("Đăng nhập")');
  
//   // Chuyển đến trang đổi mật khẩu
//   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
  
//   // Nhập sai mật khẩu cũ
//   await page.fill('input[name="oldPass"]', 'wrongpassword');
//   await page.fill('input[name="newPass"]', 'newpassword123');
//   await page.fill('input[name="confirmPass"]', 'newpassword123');
  
//   // Click nút đổi mật khẩu
//   await page.click('button:has-text("Lưu Thay Đổi")');
  
//   // Kiểm tra thông báo lỗi
//   await expect(page.locator('text=/Mật khẩu cũ không đúng/')).toBeVisible();
// });

// test('Kiểm tra đổi mật khẩu không khớp xác nhận', async ({ page }) => {
//   // Đăng nhập trước
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
//   await page.fill('input[name="user"]', 'nhat');
//   await page.fill('input[name="pass"]', '123456');
//   await page.click('button:has-text("Đăng nhập")');
  
//   // Chuyển đến trang đổi mật khẩu
//   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
  
//   // Nhập mật khẩu mới không khớp xác nhận
//   await page.fill('input[name="oldPass"]', '123456');
//   await page.fill('input[name="newPass"]', 'newpassword123');
//   await page.fill('input[name="confirmPass"]', 'differentpassword');
  
//   // Click nút đổi mật khẩu
//   await page.click('button:has-text("Lưu Thay Đổi")');
  
//   // Kiểm tra thông báo lỗi
//   await expect(page.locator('text=/Mật khẩu xác nhận không khớp/')).toBeVisible();
// });

// test('Kiểm tra truy cập trang đổi mật khẩu khi chưa đăng nhập', async ({ page }) => {
//   // Truy cập trực tiếp trang đổi mật khẩu
//   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
  
//   // Kiểm tra chuyển hướng về trang đăng nhập
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
// });
// // ------------------------------------------------------------------

// test('Kiểm tra chức năng đăng ký', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
  
//   // Kiểm tra tiêu đề trang đăng ký
//   await expect(page.getByRole('heading', { name: /Đăng ký tài khoản/i })).toBeVisible();
  

//   await expect(page.getByPlaceholder('Nhập tên đăng nhập')).toBeVisible();
//   await expect(page.getByPlaceholder('Nhập mật khẩu')).toBeVisible();
//   await expect(page.getByPlaceholder('Xác nhận mật khẩu')).toBeVisible();
//   await expect(page.getByPlaceholder('Nguyễn Văn A')).toBeVisible();
//   await expect(page.getByPlaceholder('09xxxxxxx')).toBeVisible();

//   // Select
//   await expect(page.locator('select[name="role"]')).toBeVisible();

//   // Button + link
//   await expect(page.getByRole('button', { name: 'Tạo tài khoản' })).toBeVisible();
//   await expect(page.getByRole('link', { name: /Đăng nhập ngay/i })).toBeVisible();
// });

// test('Kiểm tra đăng ký thành công', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
  
//   // Nhập thông tin đăng ký
//   const timestamp = Date.now();
//   const username = `testuser${timestamp}`;
  
//   await page.fill('input[name="user"]', username);
//   await page.fill('input[name="pass"]', '123456');
//   await page.fill('input[name="re_pass"]', '123456');
//   await page.fill('input[name="fullname"]', 'Người Test');
//   await page.fill('input[name="phone"]', '0901234567');
//   await page.selectOption('select[name="role"]', 'RENTER');
  
//   // Click nút đăng ký
//   await page.click('button:has-text("Tạo tài khoản")');
  
//   // Kiểm tra chuyển hướng về trang chủ (hoặc login)
//   const url = page.url();
//   expect(url).toBe('http://localhost:8080/quanlyphongtro/login');
// });

// test('Kiểm tra đăng ký trùng tên người dùng', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
  
//   // Sử dụng tên người dùng đã có trong database
//   await page.fill('input[name="user"]', 'nhat'); // Tên có trong schema.sql
//   await page.fill('input[name="pass"]', '123456');
//   await page.fill('input[name="re_pass"]', '123456');
//   await page.fill('input[name="fullname"]', 'nhat');
//   await page.fill('input[name="phone"]', '0901234567');
//   await page.selectOption('select[name="role"]', 'RENTER');
  
//   // Click nút người đăng ký
//   await page.click('button:has-text("Tạo tài khoản")');
  
//   // Kiểm tra lỗi trùng tên người dùng
//   await expect(page.locator('text=Tên đăng nhập này đã có người dùng!')).toBeVisible();
  
//   // Vẫn là trang đăng ký
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/register');
// });

// test('Kiểm tra xác nhận mật khẩu không khớp', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
  
//   // Nhập mật khẩu không khớp
//   await page.fill('input[name="user"]', 'testuser');
//   await page.fill('input[name="pass"]', '123456');
//   await page.fill('input[name="re_pass"]', '654321'); // Không khớp
//   await page.fill('input[name="fullname"]', 'Người Test');
//   await page.fill('input[name="phone"]', '0901234567');
//   await page.selectOption('select[name="role"]', 'RENTER');
  
//   // Click nút người đăng ký
//   await page.click('button:has-text("Tạo tài khoản")');
  
//   // Kiểm tra lỗi mật khẩu xác nhận không khớp
//   await expect(page.locator('text=Mật khẩu nhập lại không khớp!')).toBeVisible();
  
//   // Vẫn là trang đăng ký
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/register');
// });

// test('Kiểm tra đăng ký làm chủ trọ', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
  
//   // Nhập thông tin đăng ký làm chủ trọ
//   const timestamp = Date.now();
//   // const username = `landlord${timestamp}`;
//   const username = `chutro_${Date.now()}`;
  
//   await page.fill('input[name="user"]', username);
//   await page.fill('input[name="pass"]', '123456');
//   await page.fill('input[name="re_pass"]', '123456');
//   await page.fill('input[name="fullname"]', 'Chủ Trọ de thuong 1');
//   await page.fill('input[name="phone"]', '0909876543');
//   await page.selectOption('select[name="role"]', 'LANDLORD');
  
//   // Click nút đăng ký
//   await Promise.all([
//     page.waitForNavigation(), 
//     page.click('button:has-text("Tạo tài khoản")'),
//   ]);

  
//   // Kiểm tra chuyển hướng về trang login
//   const url = page.url();
//   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
// });
// // ------------------------------------------------------------------

// test('Kiểm tra chức năng tìm kiếm', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/search.jsp');
  
//   // Kiểm tra form tìm kiếm
//   // await expect(page.locator('label:has-text("Từ khóa")')).toBeVisible();
//   await expect(page.locator('input[name="keyword"]')).toBeVisible();
//   await expect(page.locator('input[name="minPrice"]')).toBeVisible();
//   await expect(page.locator('input[name="maxPrice"]')).toBeVisible();
  
//   // Nhập từ khóa và tìm kiếm
//   await page.fill('input[name="keyword"]', 'phòng');
//   await page.click('button:has-text("Tìm kiếm")');
  
//   // Chờ kết quả tải
//   // await page.waitForTimeout(2000);
  
//   // Kiểm tra có kết quả tìm kiếm
//   await expect(page.locator('text=/Kết quả tìm kiếm/i')).toBeVisible();
// });
//------------------------------------------------------------
// test('Kiểm tra chi tiết phòng', async ({ page }) => {
//   await page.goto('http://localhost:8080/quanlyphongtro/home');
  
//   // Wait for the page to load and rooms to be visible
//   await page.waitForSelector('a[href*="detail?id="]');

//   // Click vào phòng đầu tiên
//   await page.click('a[href*="detail?id="]:first-child');
  
//   // Chờ trang chi tiết tải
//   await page.waitForLoadState('networkidle');
  
//   // Kiểm tra các thông tin phòng
//   await expect(page.locator('h3')).toBeVisible();
//   await expect(page.locator('text=/VNĐ\/tháng/')).toBeVisible();
//   await expect(page.locator('text=/Diện tích:/')).toBeVisible();
//   await expect(page.locator('text=/Địa chỉ:/')).toBeVisible();
  
//   // Kiểm tra nút "Đặt Phòng Ngay" (nếu đã đăng nhập)
//   await expect(page.locator('a:has-text("Đăng nhập để đặt phòng")')).toBeVisible();
// });
// // ------------------------------------------------------------------
// async function login(page, username, password) {
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');

//   await page.fill('input[name="user"]', username);
//   await page.fill('input[name="pass"]', password);

//   await Promise.all([
//     page.waitForURL('**/home', { timeout: 10000 }),
//     page.click('button:has-text("Đăng Nhập")'),
//   ]);

//   // confirm login success by stable UI element (NOT input count)
//   await expect(page.locator('text=Trang chủ')).toBeVisible();
// }

// test('Chủ trọ có thể đăng phòng mới', async ({ page }) => {
//   await login(page, 'chutro1', '123456');
//   await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
//   await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trọ Của Bạn');

//   await page.click('a:has-text("Đăng Phòng Mới")');

//   await expect(page).toHaveURL(/add-room/);

//   const timestamp = Date.now();
//   const title = `Phòng test ${timestamp}`;

//   await page.fill('input[name="title"]', title);
//   await page.fill('input[name="price"]', '2500000');
//   await page.fill('input[name="area"]', '28');
//   await page.fill('input[name="address"]', 'Quy Nhơn');
//   await page.fill('input[name="image"]', 'https://via.placeholder.com/300');
//   await page.fill('textarea[name="description"]', 'Test Playwright');

//   await page.click('button:has-text("Đăng Tin Ngay")');

//   // KHÔNG dùng waitForNavigation
//   await expect(page).toHaveURL(/manage-room/);

//   await expect(page.locator('table')).toContainText(title);
// });

// test('Đăng phòng thiếu dữ liệu', async ({ page }) => {
//   await login(page, 'chutro1', '123456');

//   await page.goto('http://localhost:8080/quanlyphongtro/add-room');

//   await page.click('button:has-text("Đăng Tin Ngay")');

//   // vẫn ở lại trang form
//   await expect(page).toHaveURL(/add-room/);

//   // optional: check validation message
//   await expect(page.locator('text=/không|bắt buộc|required/i')).toBeVisible();
// });

// // ------------------------------------------------------------------

// ================== TEST SỬA PHÒNG THÀNH CÔNG ==================

// test('Chủ trọ có thể sửa phòng thành công', async ({ page }) => {
//   // 1. Login với landlord
//   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
//   await page.fill('input[name="user"]', 'admin');
//   await page.fill('input[name="pass"]', '123456');
//   await page.click('button:has-text("Đăng Nhập")');
  
//   // Check if login successful or failed
//   try {
//     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home', { timeout: 2000 });
//   } catch (e) {
//     // Login failed, check for error message
//     const errorVisible = await page.locator('.alert.alert-danger').isVisible();
//     if (errorVisible) {
//       console.log('Login failed with error message visible');
//     }
//     throw new Error('Login failed - check credentials or database');
//   }

//   // 2. Vào quản lý phòng
//   await page.goto('http://localhost:8080/manage-room');
//   await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trọ');

//   // 3. Click nút sửa phòng đầu tiên
//   await page.click('a:has-text("Sửa"):first-child');

//   // 4. Kiểm tra đã vào trang cập nhật
//   await expect(page).toHaveURL(/update-room\?id=\d+/);
//   await expect(page.locator('h4')).toContainText('Cập Nhật Thông Tin Phòng');

//   // 5. Lưu dữ liệu gốc để test sau
//   const originalTitle = await page.inputValue('input[name="title"]');

//   // 6. Cập nhật thông tin phòng
//   const timestamp = Date.now();
//   const newTitle = `Phòng đã sửa ${timestamp}`;

//   await page.fill('input[name="title"]', newTitle);
//   await page.fill('input[name="price"]', '3500000');
//   await page.fill('input[name="area"]', '40');
//   await page.fill('input[name="address"]', 'Quy Nhơn - Bình Định - Việt Nam');
//   await page.fill('textarea[name="description"]', 'Mô tả phòng đã được cập nhật bởi Playwright test');

//   // 7. Click nút lưu thay đổi
//   await page.click('button:has-text("Lưu Thay Đổi")');

//   // 8. Kiểm tra chuyển hướng về trang quản lý phòng
//   await expect(page).toHaveURL('http://localhost:8080/manage-room');

//   // 9. Kiểm tra phòng đã được cập nhật trong danh sách
//   await expect(page.locator('table')).toContainText(newTitle);

//   // 10. Test validation: sửa lại với dữ liệu không hợp lệ
//   await page.click('a:has-text("Sửa"):first-child');
//   await expect(page).toHaveURL(/update-room\?id=\d+/);

//   // Điền tiêu đề trống
//   await page.fill('input[name="title"]', '');
//   await page.click('button:has-text("Lưu Thay Đổi")');

//   // Vẫn ở trang cập nhật (không chuyển hướng)
//   await expect(page).toHaveURL(/update-room\?id=\d+/);

//   // Điền lại tiêu đề hợp lệ
//   await page.fill('input[name="title"]', originalTitle);
//   await page.click('button:has-text("Lưu Thay Đổi")');

//   // Quay về manage-room
//   await expect(page).toHaveURL('http://localhost:8080/manage-room');
// });

// // ================== XÓA PHÒNG ==================

test('Chủ trọ có thể xóa phòng', async ({ page }) => {
  // 1. Login với landlord
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', 'chutro1');
  await page.fill('input[name="pass"]', '123456');
  await page.click('button:has-text("Đăng Nhập")');
  // 2. Vào quản lý phòng
  await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
  await expect(page.locator('h2:has-text("Quản Lý Phòng Trọ Của Bạn")')).toBeVisible();
  // 3. Lấy số lượng phòng trước khi xóa
  const roomsBefore = await page.locator('table tbody tr').count();
  // 4. Click nút xóa phòng đầu tiên
  await page.click('a:has-text("Xóa"):first-child');
  // 5. Xác nhận trong dialog
  await page.on('dialog', async dialog => {
    await dialog.accept();
  });
  
  // 6. Chờ xử lý
  await page.waitForTimeout(2000);
  
  // 7. Kiểm tra vẫn ở trang quản lý phòng
  await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/manage-room');
  
  // 8. Kiểm tra số lượng phòng giảm đi 1
  const roomsAfter = await page.locator('table tbody tr').count();
  expect(roomsAfter).toBe(roomsBefore - 1);
});

test('Hủy xóa phòng', async ({ page }) => {
  // 1. Login với landlord
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', 'chutro1');
  await page.fill('input[name="pass"]', '123456');
  await page.click('button:has-text("Đăng Nhập")');

  
  // 2. Vào quản lý phòng
  await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
  
  // 3. Lấy số lượng phòng trước khi xóa
  const roomsBefore = await page.locator('table tbody tr').count();
  
  // 4. Click nút xóa phòng đầu tiên
  await page.click('a:has-text("Xóa"):first-child');
  
  // 5. Hủy trong dialog
  await page.on('dialog', async dialog => {
    await dialog.dismiss();
  });
  
  // 6. Chờ xử lý
  await page.waitForTimeout(2000);
  
  // 7. Kiểm tra số lượng phòng không đổi
  const roomsAfter = await page.locator('table tbody tr').count();
  expect(roomsAfter).toBe(roomsBefore);
});

test('Người dùng không phải chutro không thể xóa phòng', async ({ page }) => {
  // 1. Login với renter
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', 'nhat');
  await page.fill('input[name="pass"]', '123456');
  await page.click('button:has-text("Đăng Nhập")');
  await page.waitForTimeout(2000);
  
  // 2. Truy cập trực tiếp trang xóa phòng
  await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=1');
  
  // 3. Kiểm tra chuyển hướng về trang chủ (hoặc 403)
  await expect(page).not.toHaveURL('http://localhost:8080/quanlyphongtro/delete-room');
  // Có thể chuyển về trang chủ hoặc hiển thị thông báo truy cập bị từ chối
});

test('Truy cập trang xóa phòng khi chưa đăng nhập', async ({ page }) => {
  // 1. Truy cập trực tiếp trang xóa phòng
  await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=1');
  
  // 2. Kiểm tra chuyển hướng về trang đăng nhập
  await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
});

test('Xóa phòng không tồn tại', async ({ page }) => {
  // 1. Login với landlord
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', 'chutro1');
  await page.fill('input[name="pass"]', '123456');
  await page.click('button:has-text("Đăng Nhập")');
  await page.waitForTimeout(2000);
  
  // 2. Truy cập trang xóa phòng với ID không tồn tại
  await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=99999');
  
  // 3. Kiểm tra hiển thị thông báo lỗi hoặc chuyển hướng
  await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/manage-room');
  // Có thể hiển thị alert hoặc message lỗi
});
// //------------------------------------------------------------------
