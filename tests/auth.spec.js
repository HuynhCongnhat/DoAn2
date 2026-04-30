const { test, expect } = require('@playwright/test');

// Helper function for login
async function login(page, username, password) {
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', username);
  await page.fill('input[name="pass"]', password);
  await page.click('button:has-text("Đăng Nhập")');
  await page.waitForTimeout(2000);
}

// ================== AUTHENTICATION TEST SUITE ==================
test.describe('Authentication Tests', () => {
  test.describe('Login', () => {
    test('Kiểm tra chức năng đăng nhập', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
      // Kiểm tra tiêu đề trang đăng nhập
      await expect(page.locator('h4:has-text("ĐĂNG NHẬP HỆ THỐNG")')).toBeVisible();
  
      // Kiểm tra các trường trong form
      await expect(page.locator('label:has-text("Tên đăng nhập")')).toBeVisible();
      await expect(page.locator('input[name="user"]')).toBeVisible();
  
      await expect(page.locator('label:has-text("Mật khẩu")')).toBeVisible();
      await expect(page.locator('input[name="pass"]')).toBeVisible();
  
      // Kiểm tra các nút
      await expect(page.locator('button:has-text("Đăng Nhập")')).toBeVisible();
      await expect(page.locator('a:has-text("Đăng ký ngay")')).toBeVisible();
    });

    test('Kiểm tra đăng nhập thành công', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
      // Nhập thông tin đăng nhập hợp lệ
      await page.fill('input[name="user"]', 'nhat'); // User có trong database
      await page.fill('input[name="pass"]', '123456');
  
      // Click nút đăng nhập
      await page.click('button:has-text("Đăng Nhập")');
  
      // Chờ xử lý
      await page.waitForTimeout(2000);
  
      // Kiểm tra chuyển hướng đến trang chủ
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
      // Kiểm tra session đã đăng nhập (hiển thị username)
      await expect(page.locator('text=/Xin chào, nhat/')).toBeVisible();
    });

    test('Kiểm tra đăng nhập sai mật khẩu', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
      // Nhập đúng username, sai password
      await page.fill('input[name="user"]', 'nhat'); // User có trong database
      await page.fill('input[name="pass"]', 'wrongpassword');
  
      // Click nút đăng nhập
      await page.click('button:has-text("Đăng Nhập")');
  
      // Chờ xử lý
      await page.waitForTimeout(2000);
  
      // Kiểm tra thông báo lỗi
      await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  
      // Vẫn ở trang đăng nhập
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
    });

    test('Kiểm tra đăng nhập sai tên người dùng', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
      // Nhập username không tồn tại
      await page.fill('input[name="user"]', 'nonexistentuser');
      await page.fill('input[name="pass"]', '123456');
  
      // Click nút đăng nhập
      await page.click('button:has-text("Đăng Nhập")');
  
      // Chờ xử lý
      await page.waitForTimeout(2000);
  
      // Kiểm tra thông báo lỗi
      await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  
      // Vẫn ở trang đăng nhập
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
    });

    test('Kiểm tra đăng nhập với trường rỗng', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
      // Để trống cả hai trường
     await page.fill('input[name="user"]', '');
     await page.fill('input[name="pass"]', '');
  
      // Click nút đăng nhập
      await page.click('button:has-text("Đăng Nhập")');
  
      // Chờ xử lý
      await page.waitForTimeout(2000);
  
      // Vẫn ở trang đăng nhập (không chuyển hướng)
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
    });

    test('Kiểm tra đăng nhập với vai trò ADMIN', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
     // Nhập thông tin admin
      await page.fill('input[name="user"]', 'admin'); // Admin có trong schema.sql
      await page.fill('input[name="pass"]', '123456');
  
      // Click nút đăng nhập
      await page.click('button:has-text("Đăng Nhập")');
  
      // Chờ xử lý
      await page.waitForTimeout(2000);
  
      // Kiểm tra chuyển hướng đến trang admin (nhưng trong code hiện tại redirect về home)
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
      // Kiểm tra session admin
      await expect(page.locator('text=/Xin chào, admin/')).toBeVisible();
    });
  });
  // // ================== LOGOUT TESTS ==================
  // test.describe('Logout', () => {
  //   test('Kiểm tra chức năng đăng xuất', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  
  //     // Đăng nhập trước để có phiên đăng xuất
  //     await page.fill('input[name="user"]', 'nhat');
  //     await page.fill('input[name="pass"]', 'newpassword123');
  //     await page.click('button:has-text("Đăng nhập")');
  
  //     // Kiểm tra đã đăng nhập thành công
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
  //     // Click vào menu người dùng và chọn đăng xuất
  //     await page.click('.dropdown-toggle');
  //     await page.click('a:has-text("Đăng xuất")');
  
  //     // Kiểm tra chuyển hướng về trang chủ
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  
  //     // Kiểm tra không còn session người dùng
  //     await expect(page.locator('text=/Xin chào,/')).not.toBeVisible();

  //     // Kiểm tra hiển thị nút Đăng nhập/Đăng ký
  //     await expect(page.locator('a:has-text("Đăng nhập")')).toBeVisible();
  //     await expect(page.locator('a:has-text("Đăng ký")')).toBeVisible();
  //     });

  //     test('Kiểm tra đăng xuất khi chưa đăng nhập', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/home');

  //     // Thử truy cập trực tiếp trang logout
  //     await page.goto('http://localhost:8080/quanlyphongtro/logout');

  //     // Kiểm tra chuyển hướng về trang chủ
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  //   });
  // });

  // // ================== CHANGE PASSWORD TESTS ==================
  // test.describe('changepassword', () => {
  //   test('Kiểm tra chức năng đổi mật khẩu', async ({ page }) => {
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
  //   await page.fill('input[name="pass"]', 'newpassword123');
  //   await page.click('button:has-text("Đăng Nhập")');
    
  //   // Chuyển đến trang đổi mật khẩu
  //   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
    
  //   // Nhập thông tin đổi mật khẩu
  //   await page.fill('input[name="oldPass"]', 'newpassword123');
  //   await page.fill('input[name="newPass"]', '123456');
  //   await page.fill('input[name="confirmPass"]', '123456');
    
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
  //   await page.fill('input[name="pass"]', 'newpassword123');
  //   await page.click('button:has-text("Đăng nhập")');
    
  //   // Chuyển đến trang đổi mật khẩu
  //   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
    
  //   // Nhập sai mật khẩu cũ
  //   await page.fill('input[name="oldPass"]', 'wrongpassword');
  //   await page.fill('input[name="newPass"]', '123456');
  //   await page.fill('input[name="confirmPass"]', '123456');
    
  //   // Click nút đổi mật khẩu
  //   await page.click('button:has-text("Lưu Thay Đổi")');
    
  //   // Kiểm tra thông báo lỗi
  //   await expect(page.locator('text=/Mật khẩu cũ không đúng/')).toBeVisible();
  // });

  // test('Kiểm tra đổi mật khẩu không khớp xác nhận', async ({ page }) => {
  //   // Đăng nhập trước
  //   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  //   await page.fill('input[name="user"]', 'nhat');
  //   await page.fill('input[name="pass"]', 'newpassword123');
  //   await page.click('button:has-text("Đăng nhập")');
    
  //   // Chuyển đến trang đổi mật khẩu
  //   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
    
  //   // Nhập mật khẩu mới không khớp xác nhận
  //   await page.fill('input[name="oldPass"]', 'newpassword123');
  //   await page.fill('input[name="newPass"]', '123456');
  //   await page.fill('input[name="confirmPass"]', '654321');
    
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

  // });

  // // ================== REGISTER TESTS ==================
  // test.describe('Register', () => {
  //   test('Kiểm tra giao diện trang đăng ký', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
      
  //     await expect(page.getByRole('heading', { name: /Đăng ký tài khoản/i })).toBeVisible();
  //     await expect(page.getByPlaceholder('Nhập tên đăng nhập')).toBeVisible();
  //     await expect(page.getByPlaceholder('Nhập mật khẩu')).toBeVisible();
  //     await expect(page.getByPlaceholder('Xác nhận mật khẩu')).toBeVisible();
  //     await expect(page.getByPlaceholder('Nguyễn Văn A')).toBeVisible();
  //     await expect(page.getByPlaceholder('09xxxxxxx')).toBeVisible();
  //     await expect(page.locator('select[name="role"]')).toBeVisible();
  //     await expect(page.getByRole('button', { name: 'Tạo tài khoản' })).toBeVisible();
  //     await expect(page.getByRole('link', { name: /Đăng nhập ngay/i })).toBeVisible();
  //   });

  //   test('Kiểm tra đăng ký thành công', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
      
  //     const timestamp = Date.now();
  //     const username = `testuser${timestamp}`;
      
  //     await page.fill('input[name="user"]', username);
  //     await page.fill('input[name="pass"]', '123456');
  //     await page.fill('input[name="re_pass"]', '123456');
  //     await page.fill('input[name="fullname"]', 'Người Test');
  //     await page.fill('input[name="phone"]', '0901234567');
  //     await page.selectOption('select[name="role"]', 'RENTER');
  //     await page.click('button:has-text("Tạo tài khoản")');
      
  //     const url = page.url();
  //     expect(url).toBe('http://localhost:8080/quanlyphongtro/login');
  //   });

  //   test('Kiểm tra đăng ký trùng tên người dùng', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
      
  //     await page.fill('input[name="user"]', 'nhat');
  //     await page.fill('input[name="pass"]', '123456');
  //     await page.fill('input[name="re_pass"]', '123456');
  //     await page.fill('input[name="fullname"]', 'nhat');
  //     await page.fill('input[name="phone"]', '0387273997');
  //     await page.selectOption('select[name="role"]', 'RENTER');
  //     await page.click('button:has-text("Tạo tài khoản")');
      
  //     await expect(page.locator('text=Tên đăng nhập này đã có người dùng!')).toBeVisible();
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/register');
  //   });

  //   test('Kiểm tra xác nhận mật khẩu không khớp', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
      
  //     await page.fill('input[name="user"]', 'testuser');
  //     await page.fill('input[name="pass"]', '123456');
  //     await page.fill('input[name="re_pass"]', '654321');
  //     await page.fill('input[name="fullname"]', 'Người Test');
  //     await page.fill('input[name="phone"]', '0901234567');
  //     await page.selectOption('select[name="role"]', 'RENTER');
  //     await page.click('button:has-text("Tạo tài khoản")');
      
  //     await expect(page.locator('text=Mật khẩu nhập lại không khớp!')).toBeVisible();
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/register');
  //   });

  //   test('Kiểm tra đăng ký làm chủ trọ', async ({ page }) => {
  //     await page.goto('http://localhost:8080/quanlyphongtro/register.jsp');
      
  //     const username = `chutro_${Date.now()}`;
      
  //     await page.fill('input[name="user"]', username);
  //     await page.fill('input[name="pass"]', '123456');
  //     await page.fill('input[name="re_pass"]', '123456');
  //     await page.fill('input[name="fullname"]', 'Chủ Trọ de thuong 1');
  //     await page.fill('input[name="phone"]', '0909876543');
  //     await page.selectOption('select[name="role"]', 'LANDLORD');
      
  //     await Promise.all([
  //       page.waitForNavigation(), 
  //       page.click('button:has-text("Tạo tài khoản")'),
  //     ]);
      
  //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
  //   });
  // });
});
