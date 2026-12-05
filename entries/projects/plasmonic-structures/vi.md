---
title: "Mô phỏng cấu trúc nano Plasmonic"
type: project
layout: case-study
lang: vi
slug: plasmonic-structures
permalink: /vi/entries/plasmonic-structures/
date: 2025-06-30
year: 2025
label: "DỰ ÁN"
role: "Trợ lý nghiên cứu / Mô hình hóa tính toán (09/2024 – 06/2025)"
technologies: [Plasmonics, Lumerical FDTD, Mô hình hóa quang nhiệt, Điện động lực học, Công nghệ nano]
code: ""
demo: ""
paper: ""
excerpt: "Mô hình hóa số cộng hưởng plasmon bề mặt định xứ (LSPR) và tiêu tán quang nhiệt ghép cặp trong mảng hạt cầu nano lõi–vỏ Au và Au@Ag bằng Lumerical FDTD và HEAT."
---

## Tổng quan dự án

Cộng hưởng plasmon bề mặt định xứ (LSPR) cho phép định xứ trường quang học dưới giới hạn nhiễu xạ và chuyển hóa quang nhiệt. Dự án này khảo sát sự tăng cường trường gần điện động học và quá trình tiêu tán nhiệt kích thước nano ghép cặp trong mảng hạt cầu nano Au và lõi–vỏ Au@Ag bằng phương pháp sai phân hữu hạn miền thời gian 3D (FDTD) kết hợp mô hình hóa nhiệt phần tử hữu hạn.

## Câu hỏi nghiên cứu cốt lõi

- Tỷ lệ thành phần lõi–vỏ và hình học khe hở giữa các hạt điều biến mức tăng cường điểm nóng trường gần (|E/E₀|²) trong mảng dime hạt cầu nano kim loại quý như thế nào?
- Mật độ công suất hấp thụ quang học ghép cặp vào quá trình tiêu tán nhiệt ở trạng thái dừng và quá độ trong môi trường điện môi xung quanh ra sao?

## Vai trò nghiên cứu & Hướng dẫn

- **Vai trò chính:** Trợ lý nghiên cứu / Mô hình hóa tính toán (09/2024 – 06/2025)
- **Đơn vị:** Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)
- **Giảng viên hướng dẫn:** TS. Hoàng Thị Hồng Cẩm, PGS. TS. Nguyễn Văn Quỳnh

---

## 1. Mô hình hóa điện động học 3D & Điểm nóng trường gần

- Xây dựng các mô hình điện động học toàn sóng 3D trong Lumerical FDTD cho dime hạt cầu nano Au đồng nhất và lõi–vỏ lưỡng kim Au@Ag.
- Áp dụng làm mịn lưới thích ứng dưới nanomet (0,2 nm) tại khe hở giữa các hạt để phân giải chính xác các điểm nóng cộng hưởng plasmon bề mặt định xứ và phân bố điện tích.

---

## 2. Điều chỉnh phổ & Tiết diện suy giảm

- Tính toán tiết diện suy giảm, tán xạ và hấp thụ phụ thuộc bước sóng (*C*_ext, *C*_sca, *C*_abs) theo các bề dày lớp vỏ bạc khác nhau (1–10 nm) và chiết suất môi trường xung quanh (*n* = 1,0–1,5).
- Chứng minh sự dịch xanh cộng hưởng có hệ thống và tăng cường tiết diện plasmon lưỡng cực khi phủ lớp vỏ bạc lên lõi vàng.

---

## 3. Mô hình hóa quang nhiệt ghép cặp

- Xuất phân bố mật độ công suất tiêu tán điện từ trong không gian (*P*_abs = ½ ω ε″ |E|²) từ các bộ giám sát FDTD trực tiếp sang bộ giải phần tử hữu hạn Lumerical HEAT.
- Mô phỏng phân bố nhiệt độ kích thước nano ở trạng thái dừng và quá độ dưới kích thích quang học sóng liên tục, đặc trưng hóa điện trở biên nhiệt và các đường truyền tản nhiệt.

---

## Kết quả & Khung thiết kế số

- Xây dựng các quy tắc thiết kế số đã kiểm chứng giúp dự đoán cách bề dày lớp vỏ bạc kiểm soát mức độ giam giữ điện trường gần so với hiệu suất gia nhiệt quang nhiệt.
- Cung cấp nền tảng tính toán cho việc thiết kế cảm biến quang học tăng cường plasmon và bộ chuyển đổi quang nhiệt.
