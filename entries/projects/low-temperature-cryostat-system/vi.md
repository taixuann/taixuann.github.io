---
title: "Hệ thống Cryostat nhiệt độ thấp"
type: project
layout: case-study
lang: vi
slug: low-temperature-cryostat-system
permalink: /vi/entries/low-temperature-cryostat-system/
date: 2026-03-20
year: 2026
image: "/images/projects/cryostat/cryostat_design_overview.png"
thumbnail: "/images/projects/cryostat/cryostat_design_overview.png"
cover: "/images/projects/cryostat/cryostat_design_overview.png"
cover_alt: "Tổng quan thiết kế hệ thống cryostat nhiệt độ thấp kiến trúc mở"
thumbnail_alt: "Tổng quan thiết kế hệ thống cryostat nhiệt độ thấp"
label: "DỰ ÁN"
role: "Trưởng nhóm dự án / Kỹ sư thiết bị chính (11/2025 – 03/2026)"
technologies: [Kỹ thuật lạnh sâu, Thiết bị đo đạc, Mô hình hóa nhiệt, FreeCAD, Python, PCB tùy biến]
code: ""
demo: ""
paper: ""
excerpt: "Thiết kế và chế tạo hệ thống đo đạc lạnh sâu kiến trúc mở, độ rung thấp cho các phép đo vận chuyển điện tích xuống tới 77 K."
---

## Tổng quan dự án

Nghiên cứu các cơ chế lượng tử nổi bật và hiện tượng chuyển mạch điện trở ở nhiệt độ thấp đòi hỏi hệ thống đo vận chuyển điện tích theo nhiệt độ với độ rung thấp xuống tới nhiệt độ nitơ lỏng (77 K–350 K). Dự án này phát triển một hệ thống đặc trưng hóa lạnh sâu kiến trúc mở gồm giá giữ mẫu mô-đun, chắn bức xạ nhiệt, cổng xuyên chân không kín khí và hệ thống thu thập dữ liệu nhiệt–điện tự động.

## Câu hỏi nghiên cứu cốt lõi

- Làm thế nào để một cryostat nhỏ gọn giảm thiểu rò nhiệt ký sinh và nhiễu điện từ trong khi vẫn hỗ trợ gắn mẫu PCB mô-đun cho phép đo linh kiện đa cực?
- Hình học tách nhiệt và chắn bức xạ nào giúp đạt tốc độ làm lạnh nhanh và độ ổn định nhiệt độ dưới 1 Kelvin trong điều kiện chân không cao?

## Vai trò nghiên cứu & Hướng dẫn

- **Vai trò chính:** Trưởng nhóm dự án / Kỹ sư thiết bị chính (11/2025 – 03/2026)
- **Phòng thí nghiệm:** Phòng thí nghiệm Vật liệu tiên tiến và Ứng dụng (LAMA), Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)
- **Giảng viên hướng dẫn:** TS. Nguyễn Văn Quyền

---

## 1. Cụm cơ khí & Lựa chọn vật liệu

Kiến trúc cryostat được thiết kế bằng mô hình CAD 3D tham số, phân chia thành năm phân hệ chức năng tách biệt với quy hoạch vật liệu chặt chẽ:

1. **Mặt bích xuyên chân không & Giá đỡ kết cấu (AISI 304 & Vàng):**
   - Mặt bích trên Ø 130 mm tích hợp cổng chân không KF-25 nối bơm sơ cấp/bơm turbo và đầu nối cảm biến Pirani.
   - Đầu nối xuyên chân không kín khí thủy tinh–gốm D-sub 25 chân (DB-25) mạ vàng, neo trực tiếp lên trục trung tâm.
2. **Ngón lạnh trung tâm & Cột dẫn nhiệt (Đồng OFHC 99,99%):**
   - Thanh đồng nguyên chất đặc Ø 20 mm đóng vai trò đường dẫn nhiệt lạnh sâu chính từ bể nitơ lỏng.
   - Trang bị ba đĩa chắn bức xạ bằng đồng bố trí cách đều để chặn bức xạ vật đen 300 K dọc theo cổ cột.
   - Cuộn neo đồng để tản nhiệt cho dây đo phosphor-bronze 36 AWG.
3. **Buồng chân không tháo lắp được & Vỏ bọc (Thép không gỉ AISI 304):**
   - Vỏ trụ ngoài (đường kính ngoài Ø 114 mm, thành dày 3 mm) tạo cách nhiệt chân không (< 2 × 10⁻⁵ mbar).
   - Kết nối mặt bích dưới tháo lắp được cho phép trượt vỏ ngoài xuống dưới, mở hoàn toàn khoang gắn mẫu bên trong.
4. **Giá giữ mẫu đồng OFHC chữ L (Cu-OFHC / Pt100 / Điện trở gia nhiệt):**
   - Khối đồng OFHC đặc (40 × 50 × 30 mm) gia công dạng chữ L nhằm giảm khối lượng nhiệt và vặn ren NPT trực tiếp vào đầu ngón lạnh.
   - Hốc gia công chính xác chứa cảm biến nhiệt điện trở bạch kim Pt100 4 dây tiếp xúc qua mỡ lạnh sâu Apiezon N.
   - Lỗ trụ riêng cho điện trở gia nhiệt thép không gỉ 20 W / 50 W phục vụ điều khiển PID vòng kín (77 K–350 K).
   - Mặt gắn mẫu đồng đánh bóng cho phép kẹp trực tiếp chip bằng ngàm đồng thau.
5. **Bình Dewar chứa môi chất lạnh & Lớp siêu cách nhiệt:**
   - Bình Dewar thép không gỉ hai lớp thành (Ø 384 mm, H = 600 mm) chứa 30 lớp màng cách nhiệt đa lớp Mylar tráng nhôm (MLI) trong chân không.

![Hệ thống nguyên mẫu Cryostat](/images/projects/cryostat/cryostat_system_photo.png)
*Tổng quan hệ thống cryostat lắp ráp hoàn chỉnh và bệ thử nghiệm chân không trong quá trình hiệu chuẩn thực nghiệm.*

---

## 2. Mô hình hóa nhiệt & Mô phỏng sai phân hữu hạn

Mô phỏng nhiệt sai phân hữu hạn ở trạng thái dừng và quá độ bằng Python nhằm đánh giá phân bố nhiệt độ trên bàn lạnh và bề mặt tiếp xúc mẫu.

- **Tách biệt dẫn nhiệt & bức xạ:** Mô hình hóa độ dẫn nhiệt phi tuyến *k(T)* và trao đổi bức xạ Stefan–Boltzmann.
- **Động lực học làm lạnh:** Dự đoán thời gian hạ nhiệt và gradient nhiệt độ để tối ưu khối lượng bàn mẫu và cổ cách nhiệt.

![Mô phỏng nhiệt Cryostat](/images/projects/cryostat/cryostat_thermal_sim.png)
*Mô hình hóa nhiệt sai phân hữu hạn quá độ bằng Python và biểu đồ tản nhiệt làm lạnh.*

---

## 3. Giao tiếp điện tử & Cảm biến đo đạc

Dây xoắn bốn lõi phosphor-bronze (32 AWG cho nguồn gia nhiệt, 36 AWG cho tín hiệu/cảm biến) được đi dọc theo trục trung tâm tới đầu nối DB-25 kín khí phía trên, chống nhiễu điện từ phòng thí nghiệm đồng thời hạn chế dẫn nhiệt ký sinh dọc cổ cột.

- **Tích hợp cảm biến:** Nhiệt kế Pt100 Class A 4 dây gắn trong hốc của giá giữ mẫu, cung cấp phản hồi nhiệt độ dưới 1 Kelvin.
- **Điều khiển PID vòng kín:** Mạch PWM tùy biến điều khiển điện trở gia nhiệt 20 W / 50 W để duy trì điểm đặt đẳng nhiệt chính xác từ 77 K đến 350 K.

![Cụm bàn giữ mẫu](/images/projects/cryostat/cryostat_sample_assembly.png)
*Cận cảnh cụm gắn mẫu, cảm biến Pt100 RTD tích hợp và hệ thống dây đo nhiệt độ thấp.*

---

## Kết quả & Tình trạng hiện tại

- **Tình trạng vận hành:** Hệ thống đo lạnh sâu hoàn chỉnh đã đưa vào vận hành tại Phòng thí nghiệm Vật liệu tiên tiến và Ứng dụng (USTH).
- **Ứng dụng thực nghiệm:** Sử dụng trực tiếp cho các phép đo đặc trưng điện học theo nhiệt độ (77 K–350 K) trên memristor màng mỏng, bán dẫn oxit và mảng crossbar vật liệu nano.
