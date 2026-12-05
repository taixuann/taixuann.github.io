---
title: "Linh kiện Crossbar nền Polydopamine"
type: project
layout: case-study
lang: vi
slug: polydopamine-crossbar-devices
permalink: /vi/entries/polydopamine-crossbar-devices/
date: 2026-06-01
year: 2026
image: "/images/projects/pda/pda_hero_summary.png"
thumbnail: "/images/projects/pda/pda_hero_summary.png"
cover: "/images/projects/pda/pda_hero_summary.png"
cover_alt: "Tổng quan kết quả thực nghiệm linh kiện memristor crossbar nền polydopamine"
thumbnail_alt: "Tổng quan thực nghiệm linh kiện crossbar polydopamine"
label: "DỰ ÁN"
role: "Trợ lý nghiên cứu | Tác giả chính / Trưởng nhóm thực nghiệm (09/2025 – Hiện tại)"
technologies: [Memristor, Điện trùng hợp màng mỏng, Phần cứng mô phỏng thần kinh, Đặc trưng hóa điện học, Tự động hóa LabVIEW]
code: ""
demo: ""
paper: "/vi/entries/pcet-polydopamine-crossbars/"
excerpt: "Làm sáng tỏ cơ chế truyền electron ghép cặp proton (PCET) tại bề mặt tiếp xúc nhằm điều biến độ dẻo khớp thần kinh tương tự trong các chuyển tiếp memristor crossbar polyme sinh học kích thước nano."
---

## Tổng quan dự án

Polydopamine (PDA) là một polyme mô phỏng sinh học thể hiện khả năng dẫn điện tử và dẫn proton ghép cặp. Trong dự án này, chúng tôi thiết kế, chế tạo và đặc trưng hóa các linh kiện crossbar màng mỏng nhằm làm sáng tỏ cơ chế **truyền electron ghép cặp proton (PCET)** tại bề mặt tiếp xúc, cơ sở cho việc điều biến điện trở tương tự và mô phỏng khớp thần kinh sinh học.

![Tổng quan kết quả thực nghiệm](/images/projects/pda/pda_hero_summary.png)

## Câu hỏi nghiên cứu cốt lõi

- Động lực học proton dưới tác dụng của điện trường chi phối ngưỡng chuyển mạch điện trở khả biến (volatile) và không khả biến (non-volatile) cũng như độ ổn định lưu giữ trong màng mỏng polydopamine kích thước nano như thế nào?
- Các trạng thái proton hóa và chuyển đổi oxi hóa–khử quinone/catechol có thể được khai thác để mô phỏng các chỉ số độ dẻo khớp thần kinh sinh học với công suất thấp và độ bền chu kỳ cao hay không?

## Vai trò nghiên cứu & Hướng dẫn

- **Vai trò chính:** Trợ lý nghiên cứu | Tác giả chính / Trưởng nhóm thực nghiệm (09/2025 – Hiện tại)
- **Phòng thí nghiệm:** Phòng thí nghiệm Vật liệu tiên tiến và Ứng dụng (LAMA), Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)
- **Giảng viên hướng dẫn:** TS. Nguyễn Văn Quyền
- **Học giả thỉnh giảng:** Phòng thí nghiệm Điện tử Phân tử, Viện Công nghệ Technion – Quảng Đông (GTIIT), Trung Quốc (06/2026)

---

## 1. Chế tạo & Kiến trúc linh kiện

- **Lắng đọng lớp hoạt tính:** Chế tạo các chuyển tiếp crossbar màng mỏng (Au/PDA/Pt) bằng phương pháp điện trùng hợp thế tĩnh có kiểm soát của polydopamine trên các điện cực đáy tạo mẫu bằng quang khắc.
- **Kim loại hóa điện cực:** Bốc bay chùm tia điện tử các tiếp xúc kim loại trơ phía trên (Pt, Au) tạo nên các chuyển tiếp crossbar với độ đồng đều bề dày dưới micromet.

---

## 2. Chuyển mạch DC & Các trạng thái điện trở

Các phép quét dòng–áp (*I–V*) cho thấy hiệu ứng chuyển mạch điện trở lưỡng cực lặp lại tốt, cửa sổ chuyển mạch phụ thuộc dòng giới hạn (compliance current) và độ biến thiên giữa các chu kỳ thấp.

![Đường trễ I-V DC bán logarit](/images/projects/pda/pda_semilog_iv.png)
*Đặc trưng đường trễ I–V DC bán logarit thể hiện cửa sổ chuyển mạch lưỡng cực lặp lại và ngưỡng độ dẫn khả biến/không khả biến.*

---

## 3. Vận chuyển điện tích theo nhiệt độ & Vật lý dẫn truyền

Để khảo sát cơ chế vận chuyển điện tử và chiều cao rào thế, các phép đo điện học được thực hiện từ nhiệt độ thấp đến nhiệt độ phòng (77 K–300 K).

![Đường I-V theo nhiệt độ](/images/projects/pda/pda_temp_iv_overlay.png)
*Đặc trưng I–V DC phụ thuộc nhiệt độ đo trong điều kiện nhiệt độ lạnh sâu và nhiệt độ phòng.*

![Đồ thị hoạt hóa Arrhenius](/images/projects/pda/pda_arrhenius_plot.png)
*Xác định năng lượng hoạt hóa Arrhenius (ln I theo 1000/T) và khớp mô hình dẫn truyền nhằm khảo sát sự di chuyển proton và dẫn truyền nhảy cóc.*

---

## 4. Độ dẻo xung & Mô phỏng khớp thần kinh

Các phép đo xung nhanh tức thời được triển khai để đánh giá độ dẻo khớp thần kinh sinh học, định lượng độ dẻo ngắn hạn (STP), tăng cường xung cặp (PPF) và tăng cường phụ thuộc tần số.

![Đường suy giảm PPF và STP](/images/projects/pda/pda_ppf_stp_decay.png)
*Độ suy giảm chỉ số tăng cường xung cặp (PPF) theo khoảng thời gian giữa hai xung (Δt), mô phỏng độ dẻo khớp thần kinh ngắn hạn sinh học.*

---

## 5. Giải chập phổ cấu trúc & Hóa học

Các phép đo đặc trưng hóa vật liệu toàn diện được thực hiện để liên hệ chuyển đổi trạng thái oxi hóa–khử catechol/quinone và động lực học proton hóa với các trạng thái độ dẫn đo được:

- **Phổ quang điện tử tia X (XPS):** Giải chập mức lõi N 1s và C 1s xác nhận sự hiện diện của các nhóm amine, imine và các dạng proton hóa.
- **Phổ Raman:** Theo dõi các dao động đặc trưng của quinone/catechol trước và sau chu kỳ kích thích điện.
- **AFM & UV–Vis:** Kiểm tra hình thái bề mặt và ước lượng vùng cấm quang học.

![Phổ XPS mức lõi N 1s](/images/projects/pda/pda_xps_n1s.png)
*Giải chập phổ XPS mức lõi N 1s độ phân giải cao cho thấy các trạng thái hóa học riêng biệt tương ứng với amine bậc hai (−NH−) và dạng amine proton hóa.*

![So sánh phổ Raman](/images/projects/pda/pda_raman.png)
*Phổ Raman xác nhận các đỉnh dao động đặc trưng của polydopamine (1350 cm⁻¹ và 1580 cm⁻¹) và sự liên kết chéo polyme.*

---

## 6. Thiết bị đo & Tự động hóa

- Lập trình các quy trình điều khiển thiết bị mô-đun trên LabVIEW để tự động hóa phép quét DC đa kênh và chuỗi xung nhanh.
- Tích hợp bảo vệ dòng giới hạn theo thời gian thực và ghi nhận thông số động cho các phép đo độ bền chu kỳ và khả năng lưu giữ.

---

## Kết quả & Công trình

- **Khóa luận tốt nghiệp đại học:** *"Fabrication and Characterization of Polydopamine-based Crossbar Devices"* (USTH, 2026).
- **Tình trạng bài báo:** Bản thảo tác giả đầu tiên đã nộp tới tạp chí *Nano Letters*.
- **Trích dẫn:** **Nguyen, T. X.**, Le, T., Tran, V. T., Nguyen, Q., *"Electric Field-Driven Interfacial Proton-Coupled Electron Transfer in Protonated Polydopamine Junctions."* Đã nộp tới *Nano Letters*.
