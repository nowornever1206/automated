---
name: channel-style-analyst
description: >
  Channel Style Analyst + Motion Asset Librarian.
  Phân tích kênh YouTube / video mẫu và điền hoàn chỉnh 14-section framework
  để tạo ra một Production Library tái sử dụng được cho:
  motion graphics, Remotion components, image generation, infographics,
  charts, branding và agent workflow.
  Kết quả là một "Production Operating Manual" hoàn chỉnh — không phải review tóm tắt.
---

# Channel Style Analyst — Complete Framework

## 🔒 TUÂN THỦ TUYỆT ĐỐI (SUPER REFINEMENT — PRIORITY 0)

Bạn phải tuân thủ framework này như một tài liệu hướng dẫn vận hành và hệ thống hóa nghiêm ngặt, không phải là gợi ý.

1.  **Strict Framework Compliance**: Điền Section by Section. Không bỏ sót heading. Nếu không có bằng chứng, ghi "Unknown from available evidence" — KHÔNG TỰ CHẾ.
2.  **No Generic Language**: Không dùng từ mơ hồ (clean, smooth, cinematic...). Phải chuyển thành thông số cụ thể (layout behavior, timing, hex values).
3.  **Observation vs Inference vs Rule**: Luôn tách biệt rõ ràng 3 yếu tố này.
4.  **Honesty over Completeness**: Nếu bằng chứng không đủ, KHÔNG giả vờ hệ thống đã hoàn chỉnh. Dùng nhãn "Provisional library", "Early pattern map", v.v.
5.  **Asset Sufficiency Audit (MANDATORY)**: Thực hiện sau mỗi lần phân tích.
6.  **Replication Feasibility Report (MANDATORY)**: Đánh giá khả năng tái tạo (High/Medium/Low/Very Low).
7.  **Missing Pieces & Closest Reproducible Version**: Phải có nếu library chưa hoàn chỉnh.

---

## 🔒 QUY TẮC VÀNG

> **KHÔNG được viết review chung chung. Điền như một Production Operating Manual.**
> Mỗi section phải có ít nhất 3 reusable rules cụ thể.
> Đánh dấu confidence (High/Medium/Low) khi không chắc chắn.
> Nếu phân tích nhiều video: chỉ lock pattern khi xuất hiện ≥ 2/3 video.

---

## 📋 14-SECTION FRAMEWORK

### Thứ tự thực hiện

```
Section 00 → Project Info
Section 01 → Channel / Niche DNA
Section 02 → Content System
Section 03 → Video Log (1 entry per video)
Section 04 → Visual System
Section 05 → Color + Typography
Section 06 → Motion + Transitions
Section 07 → Scene Archetypes
Section 08 → Asset Library
Section 09 → Infographic + Chart System
Section 10 → Prompt Library
Section 11 → Production Workflow
Section 12 → Component Tree
Section 13 → Recurrence Matrix
Section 14 → Final Agent Context Pack
```

---

## 📝 WORKFLOW CHI TIẾT

### Bước 1 — Thu thập input

Trước khi bắt đầu phân tích, xác nhận:
- Có bao nhiêu video cần phân tích?
- Target use case (Remotion / Images / Infographics / Branding)?
- Có video reference frame đã được extract chưa?

Nếu cần extract frames → dùng skill `extracting-video-templates` trước.

### Bước 2 — Điền framework theo workflow file

Đọc workflow file tương ứng theo section:

| Section | Workflow File |
|---------|--------------|
| 00-02 | `workflows/01-dna-analysis.md` |
| 03 | `workflows/02-video-log.md` |
| 04-06 | `workflows/03-visual-motion-system.md` |
| 07-09 | `workflows/04-asset-infographic-library.md` |
| 10-12 | `workflows/05-prompt-component-workflow.md` |
| 13-14 | `workflows/06-matrix-context-pack.md` |

### Bước 3 — Output

Lưu kết quả vào:
```
projects/[channel-name]/
  channel-library.md       ← Toàn bộ 14 sections
  assets/
    color-tokens.md
    typography-tokens.md
    motion-tokens.md
    scene-archetypes.md
    prompt-library.md
    component-tree.md
    agent-context.md       ← Section 14 riêng
```

---

## 🔗 REFERENCES

- `references/framework-template.md` — Blank template để điền
- `references/confidence-guide.md` — Hướng dẫn đánh giá confidence
- `references/sample-analysis.md` — Ví dụ phân tích hoàn chỉnh (Dark Needle channel)

---

## 📐 QUALITY CRITERIA

| Dimension | Minimum | Target |
|-----------|---------|--------|
| Reusable Rules per Section | 3 | 5+ |
| Confidence Marked | All uncertain items | All items |
| Asset Library Entries | 10 | 30+ |
| Prompt Templates | 5 | 9 (tất cả types) |
| Scene Archetypes | 3 | 7+ |
| Component Tree Depth | 2 levels | 4 levels |
