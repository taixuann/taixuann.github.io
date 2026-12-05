---
title: "Vì sao tôi tự xây dựng các công cụ nghiên cứu nhỏ"
type: article
layout: article
lang: vi
slug: why-i-build
permalink: /vi/entries/why-i-build/
date: 2026-10-18
category: "Ghi chú nghiên cứu"
read_time: 3
excerpt: "Cách tôi sử dụng AI làm trợ lý cho các tác vụ dữ liệu và quy trình thường nhật, trong khi giữ toàn quyền quyết định câu hỏi khoa học, thiết kế thực nghiệm và diễn giải kết quả."
---

Tôi là một nhà nghiên cứu khoa học vật liệu tại Hà Nội, tốt nghiệp ngành Khoa học Vật liệu Tiên tiến và Công nghệ Nano tại Trường Đại học Khoa học và Công nghệ Hà Nội (USTH). Tôi không phải là lập trình viên được đào tạo bài bản—tôi tự xây dựng các công cụ nhỏ phục vụ trực tiếp cho nghiên cứu của mình với AI làm trợ lý đồng hành, còn tôi luôn là người cầm lái.

## Tư duy khoa học và Tác vụ thường nhật

Công việc nghiên cứu gồm hai phần tách biệt:

- **Phần tư duy:** xác định câu hỏi cần đặt ra, cách thiết kế thực nghiệm và ý nghĩa vật lý thực sự đằng sau mỗi phép đo.
- **Phần tác vụ lặp lại:** đọc và tách dữ liệu thô từ máy đo, vẽ đồ thị, căn chỉnh định dạng hình ảnh và sắp xếp ghi chú dự án.

Tôi xây dựng những công cụ nhỏ, tập trung để AI có thể đảm nhận nhiều hơn phần tác vụ lặp lại, giúp tôi dành thời gian cho phần tư duy. Mọi quyết định khoa học đều do tôi đưa ra; công cụ chỉ giúp dọn đường.

## Thể hiện trong thực tế

- **[RawView](/vi/entries/raw-viewer/):** đọc tệp dữ liệu từ thiết bị phòng thí nghiệm ở chế độ ngoại tuyến và chỉ đọc tuyệt đối, giúp việc kiểm tra và vẽ đồ thị không còn là nút thắt thủ công.
- **[rstack](/vi/entries/rstack/):** giữ cho dự án nghiên cứu vận hành mạch lạc từ giai đoạn khám phá ý tưởng, thiết kế thực nghiệm đến phân tích dữ liệu và viết bản thảo, với truy xuất nguồn gốc rõ ràng cho từng hình vẽ.

Hướng tiếp cận này cũng phản ánh xu thế chung trong khoa học thực nghiệm: trong một nghiên cứu trên *Nature Chemical Engineering* về phòng thí nghiệm tự hành, mô hình "cố vấn AI" giữ các nhà khoa học ở vị trí ra quyết định trong khi AI xử lý dữ liệu, tạo ra vật liệu polyme có hiệu năng cao hơn 150% so với phương pháp tốt nhất trước đó.

## Các hướng nghiên cứu hiện tại

Song song với việc xây dựng công cụ, nghiên cứu thực nghiệm và tính toán của tôi tập trung vào vận chuyển điện tích tại bề mặt tiếp xúc—cách các trạng thái dẫn điện hình thành, hồi phục và được điều khiển:

- **[Chuyển tiếp bất đối xứng Polydopamine proton hóa](/vi/entries/pcet-polydopamine-crossbars/):** nghiên cứu cơ chế dịch chuyển proton tại bề mặt tiếp xúc và chuyển mạch khả biến dưới tác dụng điện trường trong linh kiện `ITO/PDA–H⁺/eC/Cu`.
- **[Hệ thống Cryostat nhiệt độ thấp](/vi/entries/low-temperature-cryostat-system/):** phát triển hệ thống cryostat mô-đun 77 K–350 K phục vụ đặc trưng hóa vận chuyển điện tích ở nhiệt độ lạnh sâu.
- **[Mô phỏng cấu trúc nano Plasmonic](/vi/entries/plasmonic-structures/):** mô hình hóa số FDTD và quang nhiệt cho các cấu trúc nano plasmonic.
