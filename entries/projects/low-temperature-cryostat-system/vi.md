---
title: "Hệ thống Cryostat nhiệt độ thấp"
type: project
layout: case-study
lang: vi
slug: low-temperature-cryostat-system
permalink: /vi/entries/low-temperature-cryostat-system/
date: 2026-02-25
year: 2026
image: "/images/projects/cryostat/cryostat_design_overview.png"
thumbnail: "/images/projects/cryostat/cryostat_design_overview.png"
cover: "/images/projects/cryostat/cryostat_design_overview.png"
cover_alt: "Tổng quan thiết kế hệ thống cryostat nhiệt độ thấp tự chế tạo"
thumbnail_alt: "Tổng quan thiết kế hệ thống cryostat nhiệt độ thấp"
label: "DỰ ÁN"
role: "Trưởng nhóm dự án (11/2025 – 02/2026)"
technologies: [Kỹ thuật lạnh sâu, SS304L, Đồng OFHC, Arduino PID, Python Tkinter, Mô phỏng FDE]
code: ""
demo: ""
paper: ""
excerpt: "Thiết kế, chế tạo và kiểm chứng hệ thống cryostat tự chế tạo chi phí thấp hướng tới dải 77–300 K với bộ điều khiển PID dùng Arduino, giao diện Python và mô phỏng nhiệt FDE 3D."
---

## Tổng quan dự án

Các hệ thống đo đạc lạnh sâu thương mại thường có chi phí hàng chục nghìn USD và kém linh hoạt cho các cấu hình thí nghiệm tùy biến. Dự án R&D nhóm này thiết kế, chế tạo và đặc trưng hóa một hệ thống cryostat biến thiên nhiệt độ chi phí thấp, hướng tới dải **77 K đến 300 K** phục vụ nghiên cứu vật liệu và phép đo điện học ở nhiệt độ thấp.

Hệ thống kết hợp vỏ chân không ngoài và trục trong bằng **thép không gỉ SS304L** với ngón lạnh và giá giữ mẫu chữ L bằng **đồng OFHC**, bộ điều khiển PID trên **Arduino UNO R3** áp dụng tự động dò tham số kiểu rơ-le **Åström–Hägglund** và quy tắc **Tyreus–Luyben**, giao diện **Python Tkinter** kết nối **Keithley** qua VISA, cùng mô hình mô phỏng nhiệt **sai phân hữu hạn hiện 3D (FDE)**.

## Nhóm thực hiện & Hướng dẫn

- **Nhóm thực hiện:** Nguyễn Xuân Tài (Trưởng nhóm), Nguyễn Tiến Đạt, Trần Phan Sang, Nguyễn Minh Tâm — Khoa Khoa học Vật liệu Tiên tiến và Công nghệ Nano (AMSN), USTH
- **Giảng viên hướng dẫn:** TS. Nguyễn Văn Quyền (Khoa AMSN, USTH) và Nguyễn Văn Huân (Công ty TNHH Thương mại và Dịch vụ An Tài Lộc)
- **Phòng thí nghiệm:** Phòng thí nghiệm Vật liệu Tiên tiến và Ứng dụng (LAMA), Trường Đại học Khoa học và Công nghệ Hà Nội (USTH)

---

## 1. Kiến trúc cơ khí & Lựa chọn vật liệu

Cryostat được thiết kế theo dạng ống chèn biến thiên nhiệt độ cách nhiệt chân không tháo lắp được, phân vùng vật liệu chặt chẽ giữa dẫn nhiệt và cách nhiệt:

1. **Vỏ chân không ngoài & Mặt bích trên (SS304L):**
   - Chế tạo từ ống rỗng **DN100** bằng **SS304L** (chọn nhờ cấu trúc f.c.c. giữ độ dẻo ở nhiệt độ lạnh sâu, độ dẫn nhiệt thấp, hàm lượng carbon thấp và điện trở suất cao), tích hợp các cổng trên mặt bích trên cho **bơm phân tử turbo**, áp kế, bình nạp khí heli và van xả khí, làm kín bằng vòng đệm O-ring và kẹp siết.
   - Kiểm tra độ kín chân không đạt mức chân không cao tới **10⁻¹² mbar**.
2. **Trục trong & Tấm chắn bức xạ (SS304L):**
   - Trục trong **SS304L** được hàn cứng vào đầu nối xuyên chân không **DB25** ở mặt bích trên và nối với giá giữ mẫu qua **ren NPT** ở đầu dưới.
   - **Ba tấm chắn bức xạ** gắn dọc theo trục nhằm giảm truyền nhiệt bức xạ từ mặt bích trên ở nhiệt độ phòng xuống vùng mẫu.
3. **Ngón lạnh & Giá giữ mẫu chữ L (Đồng OFHC):**
   - Cả **ngón lạnh** hình trụ (ở đáy vỏ chân không ngoài, ngâm trong LN₂) và **giá giữ mẫu chữ L** (ở đầu dưới trục trong) đều được gia công từ **đồng OFHC** để đạt độ dẫn nhiệt cao ở nhiệt độ thấp và khối lượng nhiệt nhỏ.
   - Các lỗ khoan chính xác trên giá giữ mẫu chứa điện trở gia nhiệt dạng cartridge và cảm biến Pt100; mỡ nhiệt chân không cao **Dow Corning** đóng vai trò cách điện và dẫn nhiệt, trong khi các **tiếp điểm lò xo chữ Z SMD** hàn ở mặt sau PCB ép lên mẫu giúp giữ cố định cơ học và tạo đường dẫn cho phép đo 4 mũi dò.
4. **Đi dây lạnh sâu & Kỹ thuật ghép nối:**
   - Dây **phosphor-bronze (PhBr)** xoắn bốn lõi cỡ **32 AWG** (gia nhiệt) và **36 AWG** (cảm biến và đo điện 4 mũi dò) được quấn xoắn ốc dọc trục trong SS304L và cố định bằng băng **Kapton** để giảm ứng suất co ngót nhiệt và hạn chế dẫn nhiệt ký sinh.
   - Vật liệu cách điện ít thoát khí gồm **Kapton** và **PTFE**; vít đồng thau siết chi tiết đồng giúp tăng lực ép tiếp xúc khi làm lạnh; mối hàn **97%In–3%Ag** được dùng cho các bề mặt mạ vàng.

![Hệ thống Cryostat lắp ráp hoàn chỉnh](/images/projects/cryostat/cryostat_system_photo.png)
*Hệ thống cryostat lắp ráp hoàn chỉnh cùng các cổng chân không và xử lý khí.*

![Giá giữ mẫu đồng OFHC](/images/projects/cryostat/cryostat_ofhc_copper_block.png)
*Giá giữ mẫu đồng OFHC chữ L đã gia công và cụm gắn mẫu.*

---

## 2. Bộ điều khiển nhiệt độ PID & Giao diện Python

Hệ thống điều chỉnh nhiệt độ chủ động gồm phần cứng và phần mềm tự thiết kế:

- **Phần cứng đo & gia nhiệt:** Hai cảm biến RTD màng mỏng **Pt100 Class A 4 dây** (trên giá giữ mẫu và mẫu) được số hóa qua mạch **MAX31865** giao tiếp SPI với **Arduino UNO R3**. Điện trở gia nhiệt **12 V, 20 W** (dây Ni80Cr20, lõi gốm, cách điện MgO, vỏ SS304L) được điều khiển PWM qua MOSFET **IRLZ44N** phía thấp (điện trở cổng 150 Ω nối chân 6) kèm nút **Dừng khẩn cấp (Emergency Stop)** vật lý trong hộp ABS.
- **Tự động dò tham số & Thuật toán điều khiển:** Tham số PID được xác định tự động bằng phương pháp rơ-le **Åström–Hägglund** ($K_u = 4d / (\pi A)$) và tính theo quy tắc bảo thủ **Tyreus–Luyben** ($K_p = K_u / 2.2$, $T_i = 2.2 T_u$, $T_d = T_u / 6.3$) phù hợp với hệ nhiệt có quán tính lớn trước khi chuyển sang điều khiển PID vòng kín rời rạc.
- **Giao diện Python Tkinter:** Kiến trúc đa luồng xử lý giao tiếp nối tiếp với Arduino và giao diện **VISA** với máy đo **Keithley**, vẽ đồ thị nhiệt độ và điện trở mẫu theo thời gian thực và xuất dữ liệu ra `.txt` và `.xlsx`.

![Giao diện Python Tkinter](/images/projects/cryostat/cryostat_gui.png)
*Giao diện Python Tkinter hiển thị ổn định nhiệt độ và điện trở mẫu theo thời gian thực.*

![Tự động dò tham số và ổn định PID](/images/projects/cryostat/cryostat_pid_stabilization.png)
*Giai đoạn tự động dò rơ-le (~150–600 s, dao động ±2,5 K quanh 310 K) chuyển sang ổn định PID vòng kín (~1500–1700 s, dao động trạng thái dừng ±0,4 K).*

---

## 3. Kiểm chứng thực nghiệm: Môi trường thường, Chân không & Lạnh sâu

1. **Thử nghiệm bước nhảy nhiệt độ & Đo điện trở 4 mũi dò tại chỗ (310 K → 350 K):**
   - Ở điều kiện môi trường tại 310 K, bộ điều khiển giữ ổn định nhiệt độ trong phạm vi **±0,4 K** (1500–1700 s).
   - Khi tăng điểm đặt từ **310 K lên 350 K** (+40 K), hệ thống có độ vọt lố kiểm soát được khoảng **~5 K (~1,4%)** lên 355 K và ổn định quanh 350 K vào khoảng 600 s.
   - Phép đo điện trở 4 mũi dò đồng thời bám sát biến thiên nhiệt độ thuận nghịch, không trễ: **0,194–0,196 Ω** tại 310 K, đạt đỉnh gần **0,212 Ω** tại 355 K và ổn định ở **0,208–0,210 Ω** tại 350 K.
2. **Điều khiển PID trong chân không (302 K → 350 K):**
   - Trong môi trường chân không (triệt tiêu đối lưu), ba chu kỳ dao động rơ-le trong ~90 s giúp nhận dạng quán tính nhiệt lớn trước khi khóa chặt vào điểm đặt **350 K**.
3. **Thử nghiệm lạnh sâu (LN₂ trong thùng xốp EPS + thổi khí He):**
   - Khi ngâm vỏ ngoài vào nitơ lỏng trong **thùng xốp EPS** tạm thời và thổi khí heli, hệ thống hạ nhiệt từ **275 K xuống ~190 K** trong **82,0 s** và duy trì cân bằng ổn định tại **190 K** suốt **619,0 s** không trôi.
   - Ngưỡng dừng 190 K bắt nguồn từ tốc độ bay hơi LN₂ nhanh và tổn thất nhiệt của thùng xốp tạm thời, không phải giới hạn của bộ điều khiển.
   - Khả năng bám điểm đặt động của PID được kiểm chứng qua các bước nhảy lớn giữa **160 K và 300 K** — gồm **190 → 200 K** (194,5 s), **200 → 220 K** (224,5 s), **220 → 287 K** (220,5 s), **287 → 300 K** (494,5 s), **300 → 250 K** (236,0 s) và **250 → 220 K** (140,5 s) — với sai số tĩnh không đáng kể và không dao động kéo dài.

![Đáp ứng PID môi trường thường và điện trở](/images/projects/cryostat/cryostat_pid_normal_resistivity.png)
*(A) Đáp ứng bước nhảy PID từ 310 K lên 350 K và (B) điện trở mẫu 4 mũi dò bám sát theo nhiệt độ, không có hiện tượng trễ.*

![Hiệu năng PID trong chân không](/images/projects/cryostat/cryostat_vacuum_curve.png)
*Quá trình tự động dò tham số và khóa ổn định điểm đặt 350 K trong điều kiện cách nhiệt chân không.*

![Đường cong làm lạnh và các bước PID lạnh sâu](/images/projects/cryostat/cryostat_cooling_curve.png)
*Hạ nhiệt xuống ~190 K trong thùng xốp LN₂ và đáp ứng các bước nhảy PID động lên tới 300 K.*

---

## 4. Mô phỏng nhiệt FDE 3D (300 K → 77 K)

Để dự đoán động học làm lạnh trước khi thử nghiệm với bình Dewar chuyên dụng, nhóm đã xây dựng bộ giải **sai phân hữu hạn hiện 3D (FDE)** bằng Python:

- Tích hợp thông số nhiệt vật lý phụ thuộc nhiệt độ của **đồng OFHC** từ cơ sở dữ liệu NIST và độ dẫn nhiệt hiệu dụng của khí trao đổi **He** và **N₂** trong chế độ Knudsen: $k_{\text{eff}} = k_{\text{bulk}}(T) / (1 + Kn \cdot \beta)$.
- Rời rạc hóa giá giữ mẫu đồng thành lưới voxel 3D với điều kiện biên đoạn nhiệt ở các mặt ngoài và trao đổi nhiệt qua khí ở mặt đáy, tạo cơ sở dự báo cho kiểm chứng thực nghiệm về ảnh hưởng của khoảng cách khe hở và áp suất khí trao đổi.

![Cơ chế làm lạnh FDE 3D](/images/projects/cryostat/cryostat_fde_cooling_mechanism.png)
*Mô hình lưới voxel 3D minh họa cơ chế trích nhiệt từ giá giữ mẫu đồng OFHC.*

![Tính chất nhiệt và mô phỏng khí](/images/projects/cryostat/cryostat_thermal_sim.png)
*Mô phỏng đặc trưng làm lạnh và ảnh hưởng của áp suất khí trao đổi.*

---

## Kết luận & Hướng phát triển

- **Kết quả đạt được:** Chứng minh độ kín chân không cao tới **10⁻¹² mbar**, độ ổn định PID **±0,4 K** ở nhiệt độ thường, đo điện trở 4 mũi dò đồng bộ không trễ và điều khiển PID ổn định trên các bước nhảy từ **160 K đến 300 K**.
- **Bước tiếp theo:** Thay thế thùng xốp EPS tạm thời bằng **bình Dewar LN₂ cách nhiệt chân không** chuyên dụng để đạt nền nhiệt **77 K**, đồng thời kiểm chứng thực nghiệm các dự báo mô phỏng FDE 3D theo áp suất khí trao đổi (He / N₂) và khoảng cách khe hở.
