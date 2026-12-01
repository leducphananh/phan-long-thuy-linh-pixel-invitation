# Hành Trình Nhỏ Của Chúng Mình — Thiệp Cưới Pixel (Phan Long & Thuỳ Linh)

Thiệp cưới tương tác phong cách game nhập vai pixel 16-bit (**Next.js App Router**), kể lại hành trình tình yêu của **Lê Đức Phan Long & Nguyễn Thị Thuỳ Linh** qua 5 màn chơi cho đến ngày chung đôi (**24/12/2026**).

## Tính năng chính

- **5 màn chơi cốt truyện tương tác**: Màn hình khởi đầu, Lần đầu gặp gỡ, Buổi hẹn hò đầu tiên (khám phá địa điểm kỷ niệm), Lời cầu hôn và Ngày chung đôi.
- **Nhân vật & hiệu ứng pixel đồng nhất**: Sprite cô dâu – chú rể, trái tim sưu tầm (`localStorage`), hội thoại kiểu RPG gõ chữ từng ký tự, chuyển cảnh và âm thanh retro 16-bit + nhạc nền (`public/audio/mot-doi.mp3`).
- **Song ngữ Việt / Anh**: Mặc định Tiếng Việt, nút chuyển đổi `🇻🇳 VI` / `🇬🇧 EN` ở góc phải trên cùng, giữ nguyên tiến trình chơi khi đổi ngôn ngữ.
- **SEO & Chia sẻ link Zalo / Messenger / Facebook**: Render SSR qua Next.js App Router cùng đầy đủ `Metadata`, `OpenGraph` (`og:image`, `og:title`, `og:description`) và `Twitter Card`.
- **Đầy đủ thông tin & tương tác lễ cưới**:
  - Thiệp mời chính thức & thông tin hai bên gia đình (Nhà Trai · Nhà Gái) kèm liên kết Google Maps.
  - Bộ sưu tập ảnh cưới kèm lightbox.
  - Đồng hồ đếm ngược tới ngày cưới **24/12/2026**.
  - **Xác nhận tham dự (RSVP)** có chọn khách mời Nhà Trai / Nhà Gái / Cả Hai, kết nối API Route `/api/rsvp` ghi trực tiếp vào **Google Sheets (Service Account v4 API)** và dự phòng **Supabase**.
  - **Sổ Lưu Bút & Gửi Lời Chúc** có chọn mối quan hệ, thả tim (`♥`) và đồng bộ Realtime qua **Supabase**.
  - **Hộp Mừng Cưới** tách riêng thông tin ngân hàng & mã VietQR của Chú Rể và Cô Dâu.

## Cài đặt & Chạy thử

Yêu cầu: **Node.js** (khuyến nghị bản 20 trở lên).

1. Cài đặt thư viện:
   ```bash
   npm install
   ```
2. Sao chép file biến môi trường (nếu dùng Google Sheets / Supabase):
   ```bash
   cp .env.example .env.local
   ```
3. Khởi chạy môi trường phát triển:
   ```bash
   npm run dev
   ```
   Mở trình duyệt tại `http://localhost:3000/`.
4. Build production & chạy thử:
   ```bash
   npm run build
   npm run start
   ```

## Tùy chỉnh thông tin & kết nối dữ liệu

- **Thông tin cô dâu, chú rể, sự kiện, ảnh cưới, nhạc nền, tài khoản mừng cưới**: chỉnh sửa tại `src/config/weddingConfig.ts`.
- **Nội dung song ngữ Việt / Anh**: chỉnh sửa tại `src/i18n/locales/vi.ts` và `src/i18n/locales/en.ts`.
- **Google Sheets (`/api/rsvp`)**: điền `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_NAME` trong `.env.local` (hoặc Vercel Environment Variables).
- **Supabase (`rsvp` & `guestbook`)**: điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Nếu chưa cấu hình, ứng dụng tự động dùng bộ nhớ cục bộ trình duyệt ở chế độ xem trước.
