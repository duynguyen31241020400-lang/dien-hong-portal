# Diên Hồng Unified Portal

Website giới thiệu và showcase cho nền tảng quản lý chăm sóc cư dân Diên Hồng.

Được xây dựng miễn phí cho đội ngũ Diên Hồng bởi August Nguyen.

## Giới thiệu

Diên Hồng Unified Portal là website marketing và demo giao diện cho hệ thống kết nối gia đình, đối tác dịch vụ và đội ngũ quản trị. Dự án sử dụng dữ liệu mẫu để minh họa luồng làm việc thực tế mà không cần backend hay cơ sở dữ liệu thật.

## Tính năng

- Trang landing giới thiệu Diên Hồng và Unified Portal
- Demo giao diện theo 6 vai trò: Gia đình / Y tế / Phục hồi / Cộng đồng / Vận chuyển / Quản trị
- Chuyển đổi ngôn ngữ Tiếng Việt và Tiếng Anh
- Thiết kế tối ưu cho cả máy tính và điện thoại

## Cách chạy local

1. Cài đặt Node.js 18 trở lên
2. Clone hoặc mở thư mục dự án: `cd D:\dien-hong-portal`
3. Cài đặt phụ thuộc: `npm install`
4. Chạy server dev: `npm run dev` và mở http://localhost:3000

## Cách deploy

1. Đẩy mã nguồn lên GitHub
2. Kết nối repository với Vercel (Import project)
3. Deploy tự động, không cần biến môi trường cho bản demo cơ bản

## Cấu trúc thư mục

```
src/
├── app/[locale]/(public)/    # Trang landing
├── app/[locale]/(portal)/    # Demo portal theo vai trò
├── components/               # UI và layout
├── lib/mock-data/            # Dữ liệu mẫu
├── messages/                 # i18n vi.json, en.json
└── middleware.ts             # Locale routing
```

## Công nghệ sử dụng

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- next-intl
- Framer Motion
- Recharts
- Lucide React

## Lưu ý

- Đây là website demo, không có backend thực sự
- Dữ liệu hiển thị là dữ liệu mẫu phục vụ minh họa
- Để triển khai hệ thống thật, liên hệ đội ngũ kỹ thuật để tích hợp database và hệ thống xác thực

---

Xây dựng miễn phí cho Diên Hồng. Mọi đóng góp và góp ý xin gửi về lienhe@dienhong.vn.
