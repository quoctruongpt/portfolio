# Wireframe — Portfolio Mobile Developer

Wireframe low-fidelity, tự chứa. Mở trực tiếp: `open wireframe/index.html`.

- Tone: sáng / trẻ trung / năng động (indigo + coral + teal).
- Layout: single-page scroll, nav cố định, responsive về 1 cột < 768px.
- Khối xám = placeholder nội dung. Ô viền nét đứt `[ LOTTIE: ... ]` = chỗ đặt animation Lottie.

## Mapping section → component React (Next.js + Tailwind)

| # | Section | Component | Lottie cần chuẩn bị |
|---|---------|-----------|---------------------|
| — | Nav cố định | `Navbar.tsx` | — |
| 01 | Hero | `Hero.tsx` | dev + phone (hero), scroll cue |
| 02 | Giới thiệu bản thân | `About.tsx` | avatar/illustration (tùy chọn) |
| 03 | Điểm nổi bật | `Highlights.tsx` | — (counter animate) |
| 04 | Tôi làm gì? | `Services.tsx` | iOS / Android / Cross-platform icon |
| 05 | Kỹ năng & công nghệ | `Skills.tsx` | — (logo tĩnh) |
| 06 | Triết lý phát triển | `Philosophy.tsx` | — |
| 07 | Dự án nổi bật | `Projects.tsx` | — (screenshot/phone mockup) |
| 08 | Case study | `CaseStudy.tsx` | minh hoạ (tùy chọn) |
| 09 | Kiến trúc hệ thống | `Architecture.tsx` | — (diagram) |
| 10 | Hành trình sự nghiệp | `Timeline.tsx` | — |
| 11 | Bài viết kỹ thuật | `Blog.tsx` | — (thumbnail) |
| 12 | Dự án mã nguồn mở | `OpenSource.tsx` | — |
| 13 | CV | `CV.tsx` | document |
| 14 | Liên hệ | `Contact.tsx` | mail/contact |
| 15 | Footer | `Footer.tsx` | — |

## Gợi ý triển khai bản thật
- `npx create-next-app@latest` + Tailwind.
- Lottie: `npm i lottie-react`, tải animation từ [LottieFiles](https://lottiefiles.com).
- Scroll animation: `framer-motion` (whileInView) hoặc Intersection Observer.
- Class trong wireframe (`grid-2`, `cards-3`, `stack`, `chip`...) map gần như 1-1 sang Tailwind utility.
