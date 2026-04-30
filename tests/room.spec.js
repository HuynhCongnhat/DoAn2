const { test, expect } = require('@playwright/test');

// Helper function for login
async function login(page, username, password) {
  await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  await page.fill('input[name="user"]', username);
  await page.fill('input[name="pass"]', password);
  await page.click('button:has-text("Đăng Nhập")');
  await page.waitForTimeout(2000);
}

// ================== ROOM MANAGEMENT TEST SUITE ==================
test.describe('Room Management Tests', () => {
  test.describe('Search & View Room', () => {
    test('Kiểm tra chức năng tìm kiếm', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/search.jsp');
      
      await expect(page.locator('input[name="keyword"]')).toBeVisible();
      await expect(page.locator('input[name="minPrice"]')).toBeVisible();
      await expect(page.locator('input[name="maxPrice"]')).toBeVisible();
      
      await page.fill('input[name="keyword"]', 'phòng');
      await page.click('button:has-text("Tìm kiếm")');
      
      await expect(page.locator('text=/Kết quả tìm kiếm/i')).toBeVisible();
    });

    test('Kiểm tra chi tiết phòng', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/home');
      await page.waitForSelector('a[href*="detail?id="]');
      await page.click('a[href*="detail?id="]:first-child');
      await page.waitForLoadState('networkidle');
      
      await expect(page.locator('h3')).toBeVisible();
      await expect(page.locator('text=/VNĐ\/tháng/')).toBeVisible();
      await expect(page.locator('text=/Diện tích:/')).toBeVisible();
      await expect(page.locator('text=/Địa chỉ:/')).toBeVisible();
      await expect(page.locator('a:has-text("Đăng nhập để đặt phòng")')).toBeVisible();
    });
  });

  test.describe('Add Room', () => {
    test('Chủ trọ có thể đăng phòng mới', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
      await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trọ Của Bạn');

      await page.click('a:has-text("Đăng Phòng Mới")');
      await expect(page).toHaveURL(/add-room/);

      const timestamp = Date.now();
      const title = `Phòng test ${timestamp}`;

      await page.fill('input[name="title"]', title);
      await page.fill('input[name="price"]', '2500000');
      await page.fill('input[name="area"]', '28');
      await page.fill('input[name="address"]', 'Quy Nhơn');
      await page.fill('input[name="image"]', 'https://via.placeholder.com/300');
      await page.fill('textarea[name="description"]', 'Test Playwright');
      await page.click('button:has-text("Đăng Tin Ngay")');

      await expect(page).toHaveURL(/manage-room/);
      await expect(page.locator('table')).toContainText(title);
    });

    test('Đăng phòng thiếu dữ liệu', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/add-room');
      await page.click('button:has-text("Đăng Tin Ngay")');
      
      await expect(page).toHaveURL(/add-room/);
      await expect(page.locator('text=/không|bắt buộc|required/i')).toBeVisible();
    });
  });

  test.describe('Update Room', () => {
    test('Chủ trọ có thể sửa phòng thành công', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
      await page.fill('input[name="user"]', 'admin');
      await page.fill('input[name="pass"]', '123456');
      await page.click('button:has-text("Đăng Nhập")');
      
      try {
        await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home', { timeout: 2000 });
      } catch (e) {
        const errorVisible = await page.locator('.alert.alert-danger').isVisible();
        if (errorVisible) {
          console.log('Login failed with error message visible');
        }
        throw new Error('Login failed - check credentials or database');
      }

      await page.goto('http://localhost:8080/manage-room');
      await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trô');

      await page.click('a:has-text("Sửa"):first-child');
      await expect(page).toHaveURL(/update-room\?id=\d+/);
      await expect(page.locator('h4')).toContainText('Cập Nhật Thông Tin Phòng');

      const originalTitle = await page.inputValue('input[name="title"]');
      const timestamp = Date.now();
      const newTitle = `Phòng đã sửa ${timestamp}`;

      await page.fill('input[name="title"]', newTitle);
      await page.fill('input[name="price"]', '3500000');
      await page.fill('input[name="area"]', '40');
      await page.fill('input[name="address"]', 'Quy Nhơn - Bình Định - Việt Nam');
      await page.fill('textarea[name="description"]', 'Mô tả phòng đã được cập nhật bởi Playwright test');
      await page.click('button:has-text("Lưu Thay Đổi")');

      await expect(page).toHaveURL('http://localhost:8080/manage-room');
      await expect(page.locator('table')).toContainText(newTitle);

      await page.click('a:has-text("Sửa"):first-child');
      await expect(page).toHaveURL(/update-room\?id=\d+/);
      await page.fill('input[name="title"]', '');
      await page.click('button:has-text("Lưu Thay Đổi")');
      await expect(page).toHaveURL(/update-room\?id=\d+/);

      await page.fill('input[name="title"]', originalTitle);
      await page.click('button:has-text("Lưu Thay Đổi")');
      await expect(page).toHaveURL('http://localhost:8080/manage-room');
    });
  });

  test.describe('Delete Room', () => {
    test('Chủ trọ có thể xóa phòng', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
      await expect(page.locator('h2:has-text("Quản Lý Phòng Trọ Của Bạn")')).toBeVisible();
      
      const roomsBefore = await page.locator('table tbody tr').count();
      await page.click('a:has-text("Xóa"):first-child');
      
      page.on('dialog', async dialog => {
        await dialog.accept();
      });
      
      await page.waitForTimeout(2000);
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/manage-room');
      
      const roomsAfter = await page.locator('table tbody tr').count();
      expect(roomsAfter).toBe(roomsBefore - 1);
    });

    test('Hủy xóa phòng', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
      
      const roomsBefore = await page.locator('table tbody tr').count();
      await page.click('a:has-text("Xóa"):first-child');
      
      page.on('dialog', async dialog => {
        await dialog.dismiss();
      });
      
      await page.waitForTimeout(2000);
      const roomsAfter = await page.locator('table tbody tr').count();
      expect(roomsAfter).toBe(roomsBefore);
    });

    test('Người dùng không phải landlord không thể xóa phòng', async ({ page }) => {
      await login(page, 'renter1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=1');
      await expect(page).not.toHaveURL('http://localhost:8080/quanlyphongtro/delete-room');
    });

    test('Truy cập trang xóa phòng khi chưa đăng nhập', async ({ page }) => {
      await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=1');
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
    });

    test('Xóa phòng không tồn tại', async ({ page }) => {
      await login(page, 'chutro1', '123456');
      await page.goto('http://localhost:8080/quanlyphongtro/delete-room?id=99999');
      await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/manage-room');
    });
  });
});
