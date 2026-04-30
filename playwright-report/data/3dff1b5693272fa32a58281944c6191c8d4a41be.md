# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.js >> Authentication Tests >> Login >> Kiểm tra đăng nhập với vai trò ADMIN
- Location: tests\auth.spec.js:110:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "http://localhost:8080/quanlyphongtro/home"
Received: "http://localhost:8080/quanlyphongtro/login"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    9 × unexpected value "http://localhost:8080/quanlyphongtro/login"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link " PHONGTRO.VN" [ref=e4] [cursor=pointer]:
        - /url: home
        - generic [ref=e5]: 
        - text: PHONGTRO.VN
      - generic [ref=e6]:
        - list [ref=e7]:
          - listitem [ref=e8]:
            - link "Trang chủ" [ref=e9] [cursor=pointer]:
              - /url: home
          - listitem [ref=e10]:
            - link "Tìm phòng" [ref=e11] [cursor=pointer]:
              - /url: search
          - listitem [ref=e12]:
            - link "Hướng dẫn" [ref=e13] [cursor=pointer]:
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
      - link "Đăng ký ngay" [ref=e36] [cursor=pointer]:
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
          - link "" [ref=e51] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e52]: 
          - link "" [ref=e53] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e54]: 
      - separator [ref=e55]
      - paragraph [ref=e57]: © 2023 QuanLyPhongTro. Developed by Huynh Cong Nhat.
```

# Test source

```ts
  24  |   
  25  |       await expect(page.locator('label:has-text("Mật khẩu")')).toBeVisible();
  26  |       await expect(page.locator('input[name="pass"]')).toBeVisible();
  27  |   
  28  |       // Kiểm tra các nút
  29  |       await expect(page.locator('button:has-text("Đăng Nhập")')).toBeVisible();
  30  |       await expect(page.locator('a:has-text("Đăng ký ngay")')).toBeVisible();
  31  |     });
  32  | 
  33  |     test('Kiểm tra đăng nhập thành công', async ({ page }) => {
  34  |       await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  35  |   
  36  |       // Nhập thông tin đăng nhập hợp lệ
  37  |       await page.fill('input[name="user"]', 'nhat'); // User có trong database
  38  |       await page.fill('input[name="pass"]', '123456');
  39  |   
  40  |       // Click nút đăng nhập
  41  |       await page.click('button:has-text("Đăng Nhập")');
  42  |   
  43  |       // Chờ xử lý
  44  |       await page.waitForTimeout(2000);
  45  |   
  46  |       // Kiểm tra chuyển hướng đến trang chủ
  47  |       await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  48  |   
  49  |       // Kiểm tra session đã đăng nhập (hiển thị username)
  50  |       await expect(page.locator('text=/Xin chào, nhat/')).toBeVisible();
  51  |     });
  52  | 
  53  |     test('Kiểm tra đăng nhập sai mật khẩu', async ({ page }) => {
  54  |       await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  55  |   
  56  |       // Nhập đúng username, sai password
  57  |       await page.fill('input[name="user"]', 'nhat'); // User có trong database
  58  |       await page.fill('input[name="pass"]', 'wrongpassword');
  59  |   
  60  |       // Click nút đăng nhập
  61  |       await page.click('button:has-text("Đăng Nhập")');
  62  |   
  63  |       // Chờ xử lý
  64  |       await page.waitForTimeout(2000);
  65  |   
  66  |       // Kiểm tra thông báo lỗi
  67  |       await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  68  |   
  69  |       // Vẫn ở trang đăng nhập
  70  |       await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
  71  |     });
  72  | 
  73  |     test('Kiểm tra đăng nhập sai tên người dùng', async ({ page }) => {
  74  |       await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  75  |   
  76  |       // Nhập username không tồn tại
  77  |       await page.fill('input[name="user"]', 'nonexistentuser');
  78  |       await page.fill('input[name="pass"]', '123456');
  79  |   
  80  |       // Click nút đăng nhập
  81  |       await page.click('button:has-text("Đăng Nhập")');
  82  |   
  83  |       // Chờ xử lý
  84  |       await page.waitForTimeout(2000);
  85  |   
  86  |       // Kiểm tra thông báo lỗi
  87  |       await expect(page.locator('text=/Sai tên đăng nhập hoặc mật khẩu!/')).toBeVisible();
  88  |   
  89  |       // Vẫn ở trang đăng nhập
  90  |       await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login');
  91  |     });
  92  | 
  93  |     test('Kiểm tra đăng nhập với trường rỗng', async ({ page }) => {
  94  |       await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  95  |   
  96  |       // Để trống cả hai trường
  97  |      await page.fill('input[name="user"]', '');
  98  |      await page.fill('input[name="pass"]', '');
  99  |   
  100 |       // Click nút đăng nhập
  101 |       await page.click('button:has-text("Đăng Nhập")');
  102 |   
  103 |       // Chờ xử lý
  104 |       await page.waitForTimeout(2000);
  105 |   
  106 |       // Vẫn ở trang đăng nhập (không chuyển hướng)
  107 |       await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/login.jsp');
  108 |     });
  109 | 
  110 |     test('Kiểm tra đăng nhập với vai trò ADMIN', async ({ page }) => {
  111 |       await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  112 |   
  113 |      // Nhập thông tin admin
  114 |       await page.fill('input[name="user"]', 'admin'); // Admin có trong schema.sql
  115 |       await page.fill('input[name="pass"]', '123456');
  116 |   
  117 |       // Click nút đăng nhập
  118 |       await page.click('button:has-text("Đăng Nhập")');
  119 |   
  120 |       // Chờ xử lý
  121 |       await page.waitForTimeout(2000);
  122 |   
  123 |       // Kiểm tra chuyển hướng đến trang admin (nhưng trong code hiện tại redirect về home)
> 124 |       await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
      |                          ^ Error: expect(page).toHaveURL(expected) failed
  125 |   
  126 |       // Kiểm tra session admin
  127 |       await expect(page.locator('text=/Xin chào, admin/')).toBeVisible();
  128 |     });
  129 |   });
  130 |   // // ================== LOGOUT TESTS ==================
  131 |   // test.describe('Logout', () => {
  132 |   //   test('Kiểm tra chức năng đăng xuất', async ({ page }) => {
  133 |   //     await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  134 |   
  135 |   //     // Đăng nhập trước để có phiên đăng xuất
  136 |   //     await page.fill('input[name="user"]', 'nhat');
  137 |   //     await page.fill('input[name="pass"]', 'newpassword123');
  138 |   //     await page.click('button:has-text("Đăng nhập")');
  139 |   
  140 |   //     // Kiểm tra đã đăng nhập thành công
  141 |   //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  142 |   
  143 |   //     // Click vào menu người dùng và chọn đăng xuất
  144 |   //     await page.click('.dropdown-toggle');
  145 |   //     await page.click('a:has-text("Đăng xuất")');
  146 |   
  147 |   //     // Kiểm tra chuyển hướng về trang chủ
  148 |   //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  149 |   
  150 |   //     // Kiểm tra không còn session người dùng
  151 |   //     await expect(page.locator('text=/Xin chào,/')).not.toBeVisible();
  152 | 
  153 |   //     // Kiểm tra hiển thị nút Đăng nhập/Đăng ký
  154 |   //     await expect(page.locator('a:has-text("Đăng nhập")')).toBeVisible();
  155 |   //     await expect(page.locator('a:has-text("Đăng ký")')).toBeVisible();
  156 |   //     });
  157 | 
  158 |   //     test('Kiểm tra đăng xuất khi chưa đăng nhập', async ({ page }) => {
  159 |   //     await page.goto('http://localhost:8080/quanlyphongtro/home');
  160 | 
  161 |   //     // Thử truy cập trực tiếp trang logout
  162 |   //     await page.goto('http://localhost:8080/quanlyphongtro/logout');
  163 | 
  164 |   //     // Kiểm tra chuyển hướng về trang chủ
  165 |   //     await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/home');
  166 |   //   });
  167 |   // });
  168 | 
  169 |   // // ================== CHANGE PASSWORD TESTS ==================
  170 |   // test.describe('changepassword', () => {
  171 |   //   test('Kiểm tra chức năng đổi mật khẩu', async ({ page }) => {
  172 |   //   // Đăng nhập trước để có thể đổi mật khẩu
  173 |   //   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  174 |   //   await page.getByPlaceholder('Nhập username...').fill('nhat');
  175 |   //   await page.getByPlaceholder('Nhập password...').fill('123456');
  176 | 
  177 |   //   await page.getByRole('button', { name: /đăng nhập/i }).click();
  178 | 
  179 |   //   // Đảm bảo login thành công
  180 |   //   await expect(page).toHaveURL(/home/);
  181 |     
  182 |   //   // Click vào menu người dùng và chọn đổi mật khẩu
  183 |   //   await page.click('.dropdown-toggle');
  184 |   //   await page.click('a:has-text("Đổi mật khẩu")');
  185 |     
  186 |   //   // Kiểm tra chuyển hướng đến trang đổi mật khẩu
  187 |   //   await expect(page).toHaveURL('http://localhost:8080/quanlyphongtro/change-password');
  188 |     
  189 |   //   await expect(page.getByLabel('Mật khẩu cũ')).toBeVisible();
  190 |   //   await expect(page.getByLabel('Mật khẩu mới')).toBeVisible();
  191 |   //   await expect(page.getByLabel('Nhập lại mật khẩu mới')).toBeVisible();
  192 | 
  193 |   //   await expect(page.getByRole('button', { name: /lưu/i })).toBeVisible();
  194 |   // });
  195 | 
  196 |   // test('Kiểm tra đổi mật khẩu thành công', async ({ page }) => {
  197 |   //   // Đăng nhập trước
  198 |   //   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  199 |   //   await page.fill('input[name="user"]', 'nhat');
  200 |   //   await page.fill('input[name="pass"]', 'newpassword123');
  201 |   //   await page.click('button:has-text("Đăng Nhập")');
  202 |     
  203 |   //   // Chuyển đến trang đổi mật khẩu
  204 |   //   await page.goto('http://localhost:8080/quanlyphongtro/change-password');
  205 |     
  206 |   //   // Nhập thông tin đổi mật khẩu
  207 |   //   await page.fill('input[name="oldPass"]', 'newpassword123');
  208 |   //   await page.fill('input[name="newPass"]', '123456');
  209 |   //   await page.fill('input[name="confirmPass"]', '123456');
  210 |     
  211 |   //   // Click nút đổi mật khẩu
  212 |   //   await page.click('button:has-text("Lưu Thay Đổi")');
  213 |     
  214 |   //   // Chờ xử lý
  215 |   //   await page.waitForTimeout(2000);
  216 |     
  217 |   //   // Kiểm tra thông báo thành công
  218 |   //   await expect(page.locator('text=/Đổi mật khẩu thành công/')).toBeVisible();
  219 |   // });
  220 | 
  221 |   // test('Kiểm tra đổi mật khẩu sai mật khẩu cũ', async ({ page }) => {
  222 |   //   // Đăng nhập trước
  223 |   //   await page.goto('http://localhost:8080/quanlyphongtro/login.jsp');
  224 |   //   await page.fill('input[name="user"]', 'nhat');
```