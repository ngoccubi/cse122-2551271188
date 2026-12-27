# CSE122 — Phát triển ứng dụng Web cơ bản

- **Sinh viên:** Nguyễn Thanh Ngọc
- **Mã sinh viên:** `2551271188`
- **Repository:** `cse122-2551271188`

## Danh sách bài tập đã hoàn thành

| Thư mục | Tên bài tập | Kỹ thuật trọng tâm |
|---|---|---|
| `ex01/` | Bài 01: Trang thơ “Bốn mùa” | HTML5 ngữ nghĩa (`<article>`, `<h1>`, `<p>`, `<br>`, `<hr>`), `:root`, Flexbox |
| `ex02/` | Bài 02: Quảng cáo tour du lịch “Hành trình Trung Hoa” | `linear-gradient`, `text-shadow`, `text-align: justify`, `float: right`, `@media` |
| `ex03/` | Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long | Nền biển chuyển sắc, hộp Sapo, Drop Cap (`::first-letter`), ảnh nổi bên phải, `@media` |
| `ex04/` | Bài 04: Trang giới thiệu thành phố Đà Nẵng | Tiêu đề 2 dòng `<h1>` + `<span>`, `object-fit: cover`, Drop Cap màu đỏ, thanh tiêu đề phụ căn phải, `<strong>` |
| `ex05/` | Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột (`220px 1fr`), danh sách `square` & `circle`, nhãn mục hồng, liên kết bản quyền |
| `ex06/` | Bài 06: Bảng danh sách “Các món ngon Hà Nội” | Bảng ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`), `border-collapse: collapse`, zebra `nth-child(even)`, CSS Grid |
| `ex07/` | Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich | Dải tiêu đề kép, CSS Grid `1fr 1px 1fr` với `.than-bai::before` ngăn dọc, ảnh nổi `float: right` |
| `ex08/` | Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | Bố cục Sidebar Menu + Nội dung (`210px 1fr`), neo nội bộ `#top`, `scroll-behavior: smooth`, lưới bài viết `1fr 140px` |
| `ex09/` | Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online) | Thẻ CV 2 cột (`280px 1fr`), Avatar tròn Flexbox (`border-radius: 50%`), chip kỹ năng (`border-radius: 999px`) |
| `ex10/` | Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | Biểu mẫu `<form>`, `<label for>`, `input` (`text`/`email`/`tel`/`checkbox`), `<select>`, `<textarea>`, nút `submit`/`reset` |
| `ex11/` | Bài 11: Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) | Lưới 3 cột (`repeat(3, 1fr)`), `<figure>` / `<figcaption>`, `height: 170px; object-fit: cover;`, giao diện tối `#0f172a` |
| `ex12/` | Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat('vi-VN')`, `submit` & `event.preventDefault()`, kiểm tra ngày hợp lệ |
| `ex13/` | Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`) | Tách chữ số `Math.floor(n / 10)` & `n % 10`, ánh xạ `00.gif`–`09.gif` & `haicham.gif`, `setInterval(capNhat, 1000)` |
| `ex14/` | Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Kết xuất DOM động từ mảng đối tượng JS (`DocumentFragment`), CSS Grid `repeat(3, 1fr)`, viền nhấn `#2E7D32` |
| `ex15/` | Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | Bàn phím Grid `repeat(4, 1fr)`, nút `0` (`span 2`), bộ phân tích biểu thức toán học an toàn (không dùng `eval`), hỗ trợ bàn phím |
| `ex16/` | Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List) | Quản lý mảng trạng thái JS, thêm/xoá/bật tắt `done`, event delegation an toàn XSS, bộ đếm tự động |
| `ex17/` | Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) | Client-side validation (`submit` + `input`), Regex Email, đối chiếu mật khẩu, phản hồi `input.ok` / `input.loi` |
| `ex18/` | Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | Lưới 2 cột `2fr 1fr`, Drop Cap chỉ đoạn 1 (`:first-of-type::first-letter`), `<aside>` chia 2 cột bằng `columns: 2` |
| `ex19/` | Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Lưới 2 cột `300px 1fr`, ảnh bo góc & `box-shadow`, tiêu đề vàng đồng `text-shadow` kép, khung viền nét đứt `#E07B00`, tô nổi bật từ khóa địa danh |
| `ex20/` | Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | 13 hiệu ứng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `contrast`, `opacity`), `transform` (`scaleX`/`scaleY`/`skewX`), SVG `<filter id="song">`, chữ ánh kim `background-clip: text` |
| `ex21/` | Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas | Bản đồ lưới `grid-template-areas` (`banner`, `menu`, `main`, `qc`), cột `200px 1fr 160px`, menu chuyển sắc đỏ, hộp vàng `#FFE082`, `@media` gộp 1 cột trên di động |
| `ex22/` | Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | 5 biến màu CSS `:root` & `body.toi`, nút gạt `.cong-gat` (`64px × 32px`, `::after` + `translateX`), `transition` mượt, lưu trạng thái `localStorage` |
| `ex23/` | Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | Lưới ảnh 3 cột `repeat(3, 1fr)`, cắt tràn `overflow: hidden`, phóng to `.o-anh:hover img` (`scale(1.12)`), lớp phủ gradient đáy ảnh |
| `ex24/` | Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | Lưới 3 cột `repeat(3, 1fr)`, gói nổi bật `.plan.hot` (`2px solid #4f46e5`, `translateY(-10px)`), Flexbox dọc căn đáy nút (`flex: 1`), `@media` 1 cột `≤768px` |

## Cấu trúc chuẩn mỗi bài

Mỗi bài tập được tổ chức trong một thư mục `exNN/` riêng biệt:
- `index.html`: trang chính của bài tập.
- `css/style.css`: toàn bộ định dạng CSS, liên kết qua đường dẫn tương đối `css/style.css`.
- `js/script.js`: toàn bộ mã JavaScript (với các bài tương tác).
- `images/`: tài nguyên hình ảnh của bài (nếu có).

## Cách xem bài làm

Mở trực tiếp tệp `index.html` trong từng thư mục `exNN/` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox).
