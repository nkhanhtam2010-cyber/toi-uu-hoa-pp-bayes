title: "Ký hiệu và quy ước Bayesian cơ bản"
excerpt: "Tập hợp ký hiệu nền tảng sẽ được dùng xuyên suốt trong các bài viết — xác suất tiền nghiệm, hậu nghiệm, hàm khả năng."
date: "2025-11-20"
tags: "Foundation, Notation"
readingTime: "3 phút"

---

## Quy ước chung

Trong các bài viết, các ký hiệu sau được dùng nhất quán:

- **θ** — tham số cần suy luận.
- **P(θ)** — xác suất tiền nghiệm (prior), thể hiện hiểu biết ban đầu.
- **P(D | θ)** — hàm khả năng (likelihood), mô tả khả năng sinh dữ liệu D với tham số θ.
- **P(θ | D)** — xác suất hậu nghiệm (posterior), hiểu biết cập nhật sau khi quan sát D.

## Ý nghĩa trong thí nghiệm thích ứng

Trong bối cảnh thí nghiệm thích ứng, posterior không chỉ là kết quả cuối cùng — nó là **đầu vào cho quyết định tiếp theo**. Mỗi lượt dữ liệu mới làm posterior thay đổi, và quyết định phân bổ nguồn lực tiếp theo dựa trên chính phân phối này.

## Ghi chú

Trang ký hiệu này sẽ được bổ sung dần khi các bài chuyên sâu sử dụng thêm các khái niệm mới.
