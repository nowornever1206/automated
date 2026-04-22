# Workflow 03 — Visual + Motion System (Sections 04-06)

## Mục đích
Chuyển observations từ Video Log thành reusable rules cho Visual System, Color/Typography, và Motion.

## Quy tắc chuyển đổi

### Observation → Rule formula
```
Observation: "Tất cả 3 videos đều dùng Impact font"
Inference: "Channel có intent rõ ràng về typography"
Rule: "ALWAYS use Impact or equivalent — never switch fonts"
```

```
Observation: "Text luôn ALL CAPS trong 3/3 videos"
Inference: "Case = brand identity, not accident"
Rule: "All text MUST be uppercase — zero exceptions"
```

## Section 04 — Visual System

Điền dựa trên Video Log:

### Layout patterns (từ frames hoặc infer)
- Padding: Đo khoảng cách text từ edge trong frames
- Focal point: Xác định element nào lớn nhất trong mỗi frame
- Visual density: Đếm số elements trong frame trung bình

### 5 Core Visual Rules
Mỗi rule phải:
1. Bắt đầu bằng ALWAYS / NEVER / ONLY / MUST
2. Cụ thể (không dùng từ "appropriate", "suitable")
3. Áp dụng được ngay vào code

## Section 05 — Color + Typography

### Color Detection
Từ frames: sample màu background, text màu chính, accent
Từ inference: map màu → semantic meaning

Template:
```
Color: #XXXXXX
Name: [yellow / red / white / etc]
Semantic role: [what this color MEANS in this channel]
Usage rule: USE for [A], NEVER for [B]
```

### Typography Detection
Từ frames: identify font family bằng visual comparison
Thông thường Dark Needle style = Impact / Arial Black / Bebas Neue

Template:
```
Element: [title / subtitle / number / body]
Font: [family]
Size: [px approximate]
Weight: [numeric]
Case: [UPPER / lower / Title]
Color: [hex]
Special: [glow / shadow / outline?]
```

## Section 06 — Motion System

### Motion Atom Identification
Từ sequence of frames, identify:
1. **BlurReveal** — nếu text appears progressively sharper
2. **ScalePunch** — nếu text appears large then settles
3. **WordByWord** — nếu words appear sequentially
4. **FadeUp** — nếu element moves up while fading in
5. **Counter** — nếu number increments
6. **StrikeThrough** — nếu line appears across text

### Pacing Analysis
- Đếm số scene per video
- Chia total duration → average scene duration
- Identify nhanh/chậm pattern

## Output

```
═══ GATE 03 PASSED ═══
Phase: Visual + Motion System
Deliverables:
- Section 04: Visual system với 5 rules
- Section 05: Color hex values + Typography specs
- Section 06: Motion atoms identified + 5 motion rules
Status: ✅ READY FOR WORKFLOW 04 — ASSET LIBRARY
════════════════════════
```

## Risks nếu bỏ qua
- Motion atoms không có name → sẽ bị reinvent mỗi video → inconsistency
- Color không có semantic mapping → agents dùng sai màu → brand drift
- Typography không locked → font substitution phá vỡ style
