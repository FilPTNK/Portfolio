# Portfolio của Ha Quoc Thinh

Next.js, TypeScript, Tailwind CSS. Không có database: mọi nội dung nằm trong `data/` và `content/`.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra trước khi deploy
```

## Sửa nội dung

| Muốn sửa | Mở file |
| --- | --- |
| Link Code / Live, mô tả project | `data/projects.ts` |
| Câu giới thiệu, skills, liên hệ | `data/profile.ts` |
| Bài research | `content/research/*.mdx` |

- Link để trống (`""`) sẽ hiện "Coming soon". Muốn bỏ hẳn nút Live thì xóa dòng `live`.
- CV: đặt file vào `public/cv.pdf`, nút "Download CV" tự xuất hiện sau lần build tiếp theo.

## Thêm bài research

1. Copy `content/research/_template.mdx` và đổi tên. Tên file là đường dẫn: `my-note.mdx` thành `/research/my-note`.
2. Sửa phần thông tin ở đầu file. `type` là `paper`, `report` hoặc `note`. Ngày phải nằm trong ngoặc kép.
3. Nút Code lấy từ `code`, nút Report lấy từ `pdf` hoặc `externalUrl`. Để trống thì hiện "Coming soon". PDF và ảnh đặt trong `public/research/`, rồi ghi `pdf: "/research/ten-file.pdf"`. Bài ở trang khác thì dùng `externalUrl`.

`featured: true` đưa bài lên đầu. `listOnly: true` chỉ hiện trong danh sách, không có trang riêng.

## Deploy

Trang đang chạy tại https://thinh-portfolio-alpha.vercel.app (project `thinh-portfolio` trên Vercel). Để cập nhật, chạy `vercel deploy --prod` trong thư mục này.

## Hình ảnh

- Màu và font: phần đầu `app/globals.css`.
- Mạng lưới chuyển động ở nền: `components/network.tsx`.
- Ảnh project: `public/shots/`. Đổi ảnh thì sửa `image` trong `data/projects.ts`.
- Ảnh hiện khi chia sẻ link: `app/opengraph-image.png` (1200 x 630).
