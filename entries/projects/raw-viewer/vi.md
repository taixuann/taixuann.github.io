---
title: "RawView"
type: project
layout: case-study
lang: vi
slug: raw-viewer
permalink: /vi/entries/raw-viewer/
date: 2026-04-15
year: 2026
label: "CÔNG CỤ"
role: "Tác giả & Người duy trì"
technologies: [Rust, SwiftUI, Tauri, Dữ liệu khoa học, CLI, Đồ thị chuẩn xuất bản]
code: "https://github.com/taixuann/raw-viewer"
demo: ""
paper: ""
excerpt: "Trình xem dữ liệu thô phòng thí nghiệm ngoại tuyến, chỉ đọc và CLI hỗ trợ tác nhân AI, tích hợp vẽ đồ thị chuẩn xuất bản."
---

## Tổng quan

**RawView** là trình xem dữ liệu đo đạc khoa học ngoại tuyến, chỉ đọc và công cụ CLI được xây dựng để kiểm tra trực tiếp dữ liệu thô từ thiết bị phòng thí nghiệm trên máy cục bộ. Công cụ giúp loại bỏ các thao tác thủ công rời rạc với bảng tính hoặc script tạm trước khi bước vào phân tích và vẽ đồ thị.

## Nguyên tắc thiết kế cốt lõi

- **100% Ngoại tuyến & Cục bộ:** Không thu thập dữ liệu từ xa, không phụ thuộc đám mây—dữ liệu thực nghiệm luôn nằm trên máy của nhà nghiên cứu.
- **Cam kết chỉ đọc tuyệt đối:** Không bao giờ chỉnh sửa, di chuyển hay gắn thẻ lên tệp dữ liệu gốc trong `data/raw/`. Chỉ mục và bộ nhớ đệm được lưu tách biệt bên ngoài kho lưu trữ dự án.
- **Lõi Rust + Giao diện gốc:** Kết hợp lõi phân tích bằng Rust tốc độ cao với giao diện desktop gốc (SwiftUI trên macOS, Tauri trên Windows/Linux) và CLI ưu tiên tự động hóa.
- **Bộ phân tích ngữ pháp tên tệp:** Tự động trích xuất siêu dữ liệu có cấu trúc (`date`, `sample`, `device`, `mode`, `remarks`) từ quy ước đặt tên tệp trong phòng thí nghiệm.
- **Bộ mẫu đồ thị chuẩn xuất bản:** Các cấu hình hiển thị được hiệu chỉnh theo kích thước và kiểu chữ của Nature, Science, ACS và IEEE.
- **CLI sẵn sàng cho tác nhân AI:** Hỗ trợ đầu ra `--json`, mã thoát xác định và bộ kỹ năng tích hợp (`set-grammar`, `set-profile`, `setup-rawviewer`) cho Claude Code, Codex và Antigravity.

## Quy trình hỗ trợ

- Kiểm kê thư mục `data/raw/` và đối khớp tệp đo với hồ sơ thiết bị của từng dự án (Keithley 2400, Autolab CV/EIS, Keysight, v.v.) sau khi được người dùng phê duyệt.
- Kiểm tra và xuất dữ liệu có cấu trúc qua các lệnh `raw-viewer doctor`, `raw-viewer grammar test`, `raw-viewer profiles list`, `raw-viewer files scan` và `raw-viewer files inspect`.
