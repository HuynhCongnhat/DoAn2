# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.js >> Chủ trọ có thể sửa phòng thành công
- Location: tests\example.spec.js:473:1

# Error details

```
Error: Login failed - check credentials or database
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link " PHONGTRO.VN" [ref=e4]:
        - /url: home
        - generic [ref=e5]: 
        - text: PHONGTRO.VN
      - generic [ref=e6]:
        - list [ref=e7]:
          - listitem [ref=e8]:
            - link "Trang chủ" [ref=e9]:
              - /url: home
          - listitem [ref=e10]:
            - link "Tìm phòng" [ref=e11]:
              - /url: search
          - listitem [ref=e12]:
            - link "Hướng dẫn" [ref=e13]:
              - /url: "#"
        - generic [ref=e14]:
          - link "Đăng nhập" [ref=e15] [cursor=pointer]:
            - /url: login.jsp
          - link "Đăng ký" [ref=e16] [cursor=pointer]:
            - /url: register.jsp
  - generic [ref=e20]:
    - heading "ĐĂNG NHẬP HỆ THỐNG" [level=4] [ref=e22]
    - generic [ref=e23]:
      - generic [ref=e24]: Sai tên đăng nhập hoặc mật khẩu!
      - generic [ref=e25]:
        - generic [ref=e26]:
          - generic [ref=e27]: Tên đăng nhập
          - textbox "Nhập username..." [ref=e28]
        - generic [ref=e29]:
          - generic [ref=e30]: Mật khẩu
          - textbox "Nhập password..." [ref=e31]
        - button "Đăng Nhập" [ref=e33] [cursor=pointer]
    - generic [ref=e35]:
      - text: Chưa có tài khoản?
      - link "Đăng ký ngay" [ref=e36]:
        - /url: register.jsp
  - contentinfo [ref=e37]:
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e40]:
          - heading "Về chúng tôi" [level=5] [ref=e41]
          - paragraph [ref=e42]: Hệ thống quản lý phòng trọ số 1 Quy Nhơn. Giúp bạn tìm được nơi ở ưng ý nhất.
        - generic [ref=e43]:
          - heading "Liên hệ" [level=5] [ref=e44]
          - paragraph [ref=e45]:
            - generic [ref=e46]: 
            - text: 0905.123.456
          - paragraph [ref=e47]:
            - generic [ref=e48]: 
            - text: admin@phongtro.vn
        - generic [ref=e49]:
          - heading "Theo dõi" [level=5] [ref=e50]
          - link "" [ref=e51]:
            - /url: "#"
            - generic [ref=e52]: 
          - link "" [ref=e53]:
            - /url: "#"
            - generic [ref=e54]: 
      - separator [ref=e55]
      - paragraph [ref=e57]: © 2023 QuanLyPhongTro. Developed by Huynh Cong Nhat.
```

# Test source

```ts
  389 | // });
  390 | //------------------------------------------------------------
  391 | // test('Kiểm tra chi tiết phòng', async ({ page }) => {
  392 | //   await page.goto('http://localhost:8080/quanlyphongtro/home');
  393 |   
  394 | //   // Wait for the page to load and rooms to be visible
  395 | //   await page.waitForSelector('a[href*="detail?id="]');
  396 | 
  397 | //   // Click vào phòng đầu tiên
  398 | //   await page.click('a[href*="detail?id="]:first-child');
  399 |   
  400 | //   // Chờ trang chi tiết tải
  401 | //   await page.waitForLoadState('networkidle');
  402 |   
  403 | //   // Kiểm tra các thông tin phòng
  404 | //   await expect(page.locator('h3')).toBeVisible();
  405 | //   await expect(page.locator('text=/VNĐ\/tháng/')).toBeVisible();
  406 | //   await expect(page.locator('text=/Diện tích:/')).toBeVisible();
  407 | //   await expect(page.locator('text=/Địa chỉ:/')).toBeVisible();
  408 |   
  409 | //   // Kiểm tra nút "Đặt Phòng Ngay" (nếu đã đăng nhập)
  410 | //   await expect(page.locator('a:has-text("Đăng nhập để đặt phòng")')).toBeVisible();
  411 | // });
  412 | // // ------------------------------------------------------------------
  413 | // async function login(page, username, password) {
  414 | //   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  415 | 
  416 | //   await page.fill('input[name="user"]', username);
  417 | //   await page.fill('input[name="pass"]', password);
  418 | 
  419 | //   await Promise.all([
  420 | //     page.waitForURL('**/home', { timeout: 10000 }),
  421 | //     page.click('button:has-text("Đăng Nhập")'),
  422 | //   ]);
  423 | 
  424 | //   // confirm login success by stable UI element (NOT input count)
  425 | //   await expect(page.locator('text=Trang chủ')).toBeVisible();
  426 | // }
  427 | 
  428 | // test('Chủ trọ có thể đăng phòng mới', async ({ page }) => {
  429 | //   await login(page, 'chutro1', '123456');
  430 | //   await page.goto('http://localhost:8080/quanlyphongtro/manage-room');
  431 | //   await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trọ Của Bạn');
  432 | 
  433 | //   await page.click('a:has-text("Đăng Phòng Mới")');
  434 | 
  435 | //   await expect(page).toHaveURL(/add-room/);
  436 | 
  437 | //   const timestamp = Date.now();
  438 | //   const title = `Phòng test ${timestamp}`;
  439 | 
  440 | //   await page.fill('input[name="title"]', title);
  441 | //   await page.fill('input[name="price"]', '2500000');
  442 | //   await page.fill('input[name="area"]', '28');
  443 | //   await page.fill('input[name="address"]', 'Quy Nhơn');
  444 | //   await page.fill('input[name="image"]', 'https://via.placeholder.com/300');
  445 | //   await page.fill('textarea[name="description"]', 'Test Playwright');
  446 | 
  447 | //   await page.click('button:has-text("Đăng Tin Ngay")');
  448 | 
  449 | //   // KHÔNG dùng waitForNavigation
  450 | //   await expect(page).toHaveURL(/manage-room/);
  451 | 
  452 | //   await expect(page.locator('table')).toContainText(title);
  453 | // });
  454 | 
  455 | // test('Đăng phòng thiếu dữ liệu', async ({ page }) => {
  456 | //   await login(page, 'chutro1', '123456');
  457 | 
  458 | //   await page.goto('http://localhost:8080/quanlyphongtro/add-room');
  459 | 
  460 | //   await page.click('button:has-text("Đăng Tin Ngay")');
  461 | 
  462 | //   // vẫn ở lại trang form
  463 | //   await expect(page).toHaveURL(/add-room/);
  464 | 
  465 | //   // optional: check validation message
  466 | //   await expect(page.locator('text=/không|bắt buộc|required/i')).toBeVisible();
  467 | // });
  468 | 
  469 | // // ------------------------------------------------------------------
  470 | 
  471 | // ================== TEST SỬA PHÒNG THÀNH CÔNG ==================
  472 | 
  473 | test('Chủ trọ có thể sửa phòng thành công', async ({ page }) => {
  474 |   // 1. Login với landlord
  475 |   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  476 |   await page.fill('input[name="user"]', 'admin');
  477 |   await page.fill('input[name="pass"]', '123456');
  478 |   await page.click('button:has-text("Đăng Nhập")');
  479 |   
  480 |   // Check if login successful or failed
  481 |   try {
  482 |     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home', { timeout: 2000 });
  483 |   } catch (e) {
  484 |     // Login failed, check for error message
  485 |     const errorVisible = await page.locator('.alert.alert-danger').isVisible();
  486 |     if (errorVisible) {
  487 |       console.log('Login failed with error message visible');
  488 |     }
> 489 |     throw new Error('Login failed - check credentials or database');
      |           ^ Error: Login failed - check credentials or database
  490 |   }
  491 | 
  492 |   // 2. Vào quản lý phòng
  493 |   await page.goto('http://localhost:8080/manage-room');
  494 |   await expect(page.locator('h2')).toContainText('Quản Lý Phòng Trọ');
  495 | 
  496 |   // 3. Click nút sửa phòng đầu tiên
  497 |   await page.click('a:has-text("Sửa"):first-child');
  498 | 
  499 |   // 4. Kiểm tra đã vào trang cập nhật
  500 |   await expect(page).toHaveURL(/update-room\?id=\d+/);
  501 |   await expect(page.locator('h4')).toContainText('Cập Nhật Thông Tin Phòng');
  502 | 
  503 |   // 5. Lưu dữ liệu gốc để test sau
  504 |   const originalTitle = await page.inputValue('input[name="title"]');
  505 | 
  506 |   // 6. Cập nhật thông tin phòng
  507 |   const timestamp = Date.now();
  508 |   const newTitle = `Phòng đã sửa ${timestamp}`;
  509 | 
  510 |   await page.fill('input[name="title"]', newTitle);
  511 |   await page.fill('input[name="price"]', '3500000');
  512 |   await page.fill('input[name="area"]', '40');
  513 |   await page.fill('input[name="address"]', 'Quy Nhơn - Bình Định - Việt Nam');
  514 |   await page.fill('textarea[name="description"]', 'Mô tả phòng đã được cập nhật bởi Playwright test');
  515 | 
  516 |   // 7. Click nút lưu thay đổi
  517 |   await page.click('button:has-text("Lưu Thay Đổi")');
  518 | 
  519 |   // 8. Kiểm tra chuyển hướng về trang quản lý phòng
  520 |   await expect(page).toHaveURL('http://localhost:8080/manage-room');
  521 | 
  522 |   // 9. Kiểm tra phòng đã được cập nhật trong danh sách
  523 |   await expect(page.locator('table')).toContainText(newTitle);
  524 | 
  525 |   // 10. Test validation: sửa lại với dữ liệu không hợp lệ
  526 |   await page.click('a:has-text("Sửa"):first-child');
  527 |   await expect(page).toHaveURL(/update-room\?id=\d+/);
  528 | 
  529 |   // Điền tiêu đề trống
  530 |   await page.fill('input[name="title"]', '');
  531 |   await page.click('button:has-text("Lưu Thay Đổi")');
  532 | 
  533 |   // Vẫn ở trang cập nhật (không chuyển hướng)
  534 |   await expect(page).toHaveURL(/update-room\?id=\d+/);
  535 | 
  536 |   // Điền lại tiêu đề hợp lệ
  537 |   await page.fill('input[name="title"]', originalTitle);
  538 |   await page.click('button:has-text("Lưu Thay Đổi")');
  539 | 
  540 |   // Quay về manage-room
  541 |   await expect(page).toHaveURL('http://localhost:8080/manage-room');
  542 | });
  543 | 
  544 | // // ================== XÓA PHÒNG ==================
  545 | 
  546 | // test('Chủ trọ có thể xóa phòng', async ({ page }) => {
  547 | //   // 1. Login với landlord
  548 | //   await page.goto('http://localhost:8080/login.jsp');
  549 | //   await page.fill('input[name="username"]', 'landlord1');
  550 | //   await page.fill('input[name="password"]', '123456');
  551 | //   await page.click('button:has-text("Đăng nhập")');
  552 | //   await page.waitForTimeout(2000);
  553 |   
  554 | //   // 2. Vào quản lý phòng
  555 | //   await page.goto('http://localhost:8080/manage-room');
  556 | //   await expect(page.locator('h2:has-text("Quản Lý Phòng Trọ Của Bạn")')).toBeVisible();
  557 |   
  558 | //   // 3. Lấy số lượng phòng trước khi xóa
  559 | //   const roomsBefore = await page.locator('table tbody tr').count();
  560 |   
  561 | //   // 4. Click nút xóa phòng đầu tiên
  562 | //   await page.click('a:has-text("Xóa"):first-child');
  563 |   
  564 | //   // 5. Xác nhận trong dialog
  565 | //   await page.on('dialog', async dialog => {
  566 | //     await dialog.accept();
  567 | //   });
  568 |   
  569 | //   // 6. Chờ xử lý
  570 | //   await page.waitForTimeout(2000);
  571 |   
  572 | //   // 7. Kiểm tra vẫn ở trang quản lý phòng
  573 | //   await expect(page).toHaveURL('http://localhost:8080/manage-room');
  574 |   
  575 | //   // 8. Kiểm tra số lượng phòng giảm đi 1
  576 | //   const roomsAfter = await page.locator('table tbody tr').count();
  577 | //   expect(roomsAfter).toBe(roomsBefore - 1);
  578 | // });
  579 | 
  580 | // test('Hủy xóa phòng', async ({ page }) => {
  581 | //   // 1. Login với landlord
  582 | //   await page.goto('http://localhost:8080/login.jsp');
  583 | //   await page.fill('input[name="username"]', 'landlord1');
  584 | //   await page.fill('input[name="password"]', '123456');
  585 | //   await page.click('button:has-text("Đăng nhập")');
  586 | //   await page.waitForTimeout(2000);
  587 |   
  588 | //   // 2. Vào quản lý phòng
  589 | //   await page.goto('http://localhost:8080/manage-room');
```