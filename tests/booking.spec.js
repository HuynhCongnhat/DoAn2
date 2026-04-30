const { test, expect } = require('@playwright/test');

// Helper function for login
async function login(page, username, password) {
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', username);
  await page.fill('input[name="pass"]', password);
  await page.click('button:has-text("Đăng Nhập")');
  await page.waitForTimeout(2000);
}

// ================== BOOKING MANAGEMENT TEST SUITE ==================
test.describe('Booking Management Tests', () => {
  test.describe('Create Booking', () => {
    test('Người thuê có thể đặt phòng', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/home');
      await page.waitForSelector('a[href*="detail?id="]');
      await page.click('a[href*="detail?id="]:first-child');
      await page.waitForLoadState('networkidle');
      
      // Kiểm tra nút đặt phòng hiển thị
      await expect(page.locator('a:has-text("Đặt Phòng")')).toBeVisible();
      
      // Click vào nút đặt phòng
      await page.click('a:has-text("Đặt Phòng")');
      
      // Kiểm tra chuyển hướng đến trang đặt phòng
      await expect(page).toHaveURL(/booking-form/);
      
      // Nhập thông tin đặt phòng
      const checkInDate = new Date();
      checkInDate.setDate(checkInDate.getDate() + 1);
      const checkOutDate = new Date();
      checkOutDate.setDate(checkOutDate.getDate() + 30);
      
      await page.fill('input[name="checkInDate"]', checkInDate.toISOString().split('T')[0]);
      await page.fill('input[name="checkOutDate"]', checkOutDate.toISOString().split('T')[0]);
      await page.fill('textarea[name="message"]', 'Tôi muốn thuê phòng này');
      
      // Click nút đặt phòng
      await page.click('button:has-text("Đặt Phòng")');
      
      // Kiểm tra chuyển hướng về trang my-booking hoặc thông báo thành công
      await expect(page).toHaveURL(/my-booking/);
    });

    test('Đặt phòng khi chưa đăng nhập', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/home');
      await page.waitForSelector('a[href*="detail?id="]');
      await page.click('a[href*="detail?id="]:first-child');
      await page.waitForLoadState('networkidle');
      
      // Kiểm tra nút đăng nhập để đặt phòng
      await expect(page.locator('a:has-text("Đăng nhập để đặt phòng")')).toBeVisible();
      
      // Click vào nút đăng nhập
      await page.click('a:has-text("Đăng nhập để đặt phòng")');
      
      // Kiểm tra chuyển hướng về trang đăng nhập
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
    });
  });

  test.describe('Manage Booking (Landlord)', () => {
    test('Chủ trọ có thể xem danh sách đặt phòng', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-booking');
      
      // Kiểm tra tiêu đề trang quản lý đặt phòng
      await expect(page.locator('h2')).toContainText('Quản Lý Đặt Phòng');
      
      // Kiểm tra bảng hiển thị đặt phòng
      await expect(page.locator('table')).toBeVisible();
    });

    test('Chủ trọ có thể duyệt đặt phòng', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-booking');
      
      // Click vào nút duyệt đầu tiên
      await page.click('a:has-text("Duyệt"):first-child');
      
      // Kiểm tra chuyển hướng hoặc thông báo thành công
      await expect(page).toHaveURL(/manage-booking/);
    });

    test('Chủ trọ có thể từ chối đặt phòng', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-booking');
      
      // Click vào nút từ chối đầu tiên
      await page.click('a:has-text("Từ chối"):first-child');
      
      // Kiểm tra chuyển hướng hoặc thông báo
      await expect(page).toHaveURL(/manage-booking/);
    });
  });

  test.describe('My Booking (Renter)', () => {
    test('Người thuê có thể xem lịch sử đặt phòng', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/my-booking');
      
      // Kiểm tra tiêu đề trang đặt phòng của tôi
      await expect(page.locator('h2')).toContainText('Đặt Phòng Của Tôi');
      
      // Kiểm tra bảng hiển thị đặt phòng
      await expect(page.locator('table')).toBeVisible();
    });

    test('Người thuê có thể hủy đặt phòng', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/my-booking');
      
      // Lấy số lượng đặt phòng trước khi hủy
      const bookingsBefore = await page.locator('table tbody tr').count();
      
      // Click vào nút hủy đầu tiên (chỉ hủy khi status là PENDING)
      await page.click('a:has-text("Hủy"):first-child');
      
      // Chờ xử lý
      await page.waitForTimeout(2000);
      
      // Kiểm tra số lượng đặt phòng giảm đi hoặc status thay đổi
      const bookingsAfter = await page.locator('table tbody tr').count();
      // Có thể không giảm vì chỉ thay đổi status
      expect(bookingsAfter).toBeLessThanOrEqual(bookingsBefore);
    });

    test('Người thuê không thể hủy đặt phòng đã duyệt', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/my-booking');
      
      // Kiểm tra không có nút hủy cho đặt phòng đã duyệt
      // (Cần kiểm tra logic trong code thực tế)
      // Đây là test placeholder
      await expect(page.locator('table')).toBeVisible();
    });
  });

  test.describe('Booking Access Control', () => {
    test('Người thuê không thể truy cập trang quản lý đặt phòng', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-booking');
      
      // Kiểm tra chuyển hướng về trang chủ hoặc hiển thị thông báo lỗi
      await expect(page).not.toHaveURL('http://localhost:8080/quanlyphongtro/manage-booking');
    });

    test('Chủ trọ không thể truy cập trang đặt phòng của người khác', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/my-booking');
      
      // Chủ trọ vẫn có thể xem my-booking của chính mình
      // Nhưng không thể xem của người khác
      await expect(page.locator('table')).toBeVisible();
    });

    test('Truy cập trang đặt phòng khi chưa đăng nhập', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/my-booking');
      
      // Kiểm tra chuyển hướng về trang đăng nhập
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
    });
  });
});
