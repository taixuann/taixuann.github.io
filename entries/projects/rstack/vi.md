---
title: "rstack"
type: project
layout: case-study
lang: vi
slug: rstack
permalink: /vi/entries/rstack/
date: 2026-04-01
year: 2026
label: "CÔNG CỤ"
role: "Tác giả & Người duy trì"
technologies: [Quy trình nghiên cứu, Claude Code, Codex, Antigravity, Truy xuất nguồn gốc, Python]
code: "https://github.com/taixuann/rstack"
demo: ""
paper: ""
excerpt: "Plugin quy trình nghiên cứu đa nền tảng dẫn dắt dự án khoa học từ khám phá ban đầu, thiết kế thực nghiệm đến phân tích dữ liệu và viết bài báo."
---

## Tổng quan

**rstack** là phiên bản dành cho nghiên cứu khoa học tương ứng với các plugin kỹ thuật phần mềm như pstack. Công cụ giúp vận hành dự án nghiên cứu một cách chặt chẽ: phát biểu rõ câu hỏi nghiên cứu, chọn playbook phù hợp với trạng thái dự án, phân công các bước tác vụ có kiểm soát và đối chiếu mọi con số với script hoặc tệp nguồn.

## Kiến trúc & Khả năng

rstack tổ chức quy trình nghiên cứu theo các pha có cổng kiểm soát (`explore → design → analysis → write → closed`), gồm 20 playbook, 27 nguyên tắc, tác nhân phản biện `critic` và các kỹ năng chuyên ngành:

- **1. Phân tích:** `analysis-plan`, `analysis-run`, `analysis-review` và `package-results`, trong đó mỗi hình vẽ đều có thư mục truy xuất nguồn gốc riêng (dữ liệu đầu vào kèm mã băm, script, môi trường, nhật ký và kiểm tra).
- **2. Thiết kế thực nghiệm:** `experimental-design`, `statistical-power`, `hypotheses` và `what-if-oracle` để xác định phép đo, cỡ mẫu và phương pháp kiểm chứng.
- **3. Quản trị dự án:** `project-admin`, `init` và `setup-research` để đồng bộ `tasks.md`, cổng chuyển pha và rà soát đầu ra.
- **4. Tổng quan tài liệu, Tiếp nhận dữ liệu & Viết bài:** `literature-review`, `inquiry`, `raw-intake` và các playbook pha viết (`paper-preparation`, `paper-critique`, `presentation`, `peer-review`), trong đó nhà nghiên cứu luôn là người trực tiếp viết mọi đoạn văn.

## Hỗ trợ đa nền tảng

Mã nguồn mở tại `taixuann/rstack` trên GitHub, cài đặt được trên **Claude Code**, **Codex**, **Antigravity** và **Hermes**, tích hợp với các công cụ như `raw-viewer`, `figrecipe`, `zotero-cli`, `qmd` và `hyperresearch`.
