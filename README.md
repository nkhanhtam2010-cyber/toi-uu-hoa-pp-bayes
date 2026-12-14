# AdaptiveBayes — Không gian nghiên cứu

Website tĩnh về hướng nghiên cứu "Tối ưu thiết kế thí nghiệm thích ứng theo phương pháp Bayesian".

## Cấu trúc

- `src/pages/` — 3 trang chính: Giới thiệu, Học, Cộng đồng
- `src/content/posts/` — bài viết Markdown (blog)
- `src/components/` — điều hướng, footer, hiệu ứng nền

## Thêm bài viết mới

1. Viết bài trong Notion, export ra `.md`.
2. Đặt file vào `src/content/posts/` với tên `YYYY-MM-DD-slug-bai-viet.md`.
3. Mở `src/lib/posts.ts`, thêm một dòng import cho file mới và thêm mục tương ứng vào đối tượng `sources` (key là slug dùng trong URL).

Frontmatter đầu mỗi file hỗ trợ các trường: `title`, `excerpt`, `date`, `tags` (phân tách bằng dấu phẩy), `readingTime`.

## Chạy & đóng gói

- `npm run dev` — chạy bản phát triển
- `npm run build` — đóng gói production vào `dist/`
