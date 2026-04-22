# Phase 2 — Art Direction & Visual System ⭐ CRITICAL

## Mục đích
Định nghĩa HỆ THỐNG THỊ GIÁC hoàn chỉnh cho video này.
**Art Direction phải KHỚP với Category từ Phase 1** — video tâm lý phải có mood khác video tech.

## ⚠️ CẢNH BÁO
> **KHÔNG ĐƯỢC BỎ QUA PHASE NÀY.**
> Phase 2 bị bỏ = Video trông generic, lặp lại, thiếu identity.

## Input
- Gate 1 Report (Topic, Category, Duration, Aspect Ratio)
- Script/Kịch bản nội dung

## Skill hỗ trợ
- `brainstorming` (BẮT BUỘC) — khám phá hướng visual trước khi chốt
- `ui-ux-pro-max` (TÙY CHỌN) — tham khảo palette, font pairing

## Quy trình

### Bước 1: Color Palette — THEO CHỦ ĐỀ
Bắt đầu từ DNA base, thêm **2-3 accent colors PHÙ HỢP chủ đề**:

| Category | Gợi ý accent colors | Mood |
|----------|---------------------|------|
| PSYCHOLOGY | Warm amber, deep purple | Introspective, emotional |
| BUSINESS | Cool blue, confident green | Professional, trustworthy |
| TECHNOLOGY | Cyan, electric blue | Futuristic, sharp |
| EDUCATION | Soft teal, warm orange | Friendly, approachable |
| PRODUCT | Brand colors, gold | Premium, aspirational |
| MOTIVATION | Warm gold, fire orange | Energetic, powerful |
| FINANCE | Green, dark teal | Trustworthy, data-driven |
| NARRATIVE | Deep blue, warm sunset | Cinematic, emotional |

```
COLOR PALETTE:
- Background: #0A0A0C (DNA base)
- Primary Text: #FFF
- Accent 1: #XXXXXX — [mục đích, PHÙ HỢP category]
- Accent 2: #XXXXXX — [mục đích, PHÙ HỢP category]
- Highlight: #F5E500 (DNA accent)
- Warning: #CC0000 (DNA label)
```

### Bước 2: Typography System
```
TYPOGRAPHY:
- Headline: Impact / Montserrat Black, 80-120px, 900, letterSpacing 2-4px
- Subheadline: [Font], 40-60px, 700
- Body/Label: [Font], 24-36px, 600
- Numeric/Data: [Monospace nếu FINANCE/TECH, regular nếu khác]
- Quy tắc: ALL_CAPS mặc định, glow trên keywords
```

### Bước 3: Shape Language
```
SHAPES:
- Khung chính: [Rounded rect cho EDUCATION, Sharp rect cho BUSINESS]
- Đường nối: [Animated draw cho TECH, Solid cho PSYCHOLOGY]
- Separator: [Arrow cho FLOWCHART, Line cho NARRATIVE]
- Container: [Border only cho minimal, Filled cho emphasis]
```

### Bước 4: Icon & Asset Style
```
ICON STYLE:
- Loại: Solid Pictogram (DNA default)
- Màu: White inverted + glow
- Kích thước: Small 24px, Medium 48px, Large 96px
- Chủ đề icons: [Liệt kê icons PHÙ HỢP chủ đề]
  ├── PSYCHOLOGY: brain, heart, person, mirror, mask
  ├── BUSINESS: chart, money, target, handshake, rocket
  ├── TECHNOLOGY: code, chip, screen, API, database
  ├── EDUCATION: book, lightbulb, pencil, graduate cap
  ├── PRODUCT: star, check, package, phone, camera
  ├── MOTIVATION: fire, mountain, trophy, clock, fist
  ├── FINANCE: dollar, graph, bank, coin, wallet
  └── NARRATIVE: compass, map, door, path, flag
```

### Bước 5: Background Treatment
```
BACKGROUND:
- Base: #0A0A0C (DNA)
- Gradient: [subtle warm cho MOTIVATION, none cho BUSINESS]
- Particles: [fireflies cho MOTIVATION/NARRATIVE, none cho DATA-heavy]
- Vignette: [0.5 cho minimal, 0.65 default, 0.8 cho cinematic]
- Film grain: [0.05 default]
```

### Bước 6: Component Pre-Selection — THEO CHỦ ĐỀ

> **⚠️ CRITICAL — Tra `references/component-selection-guide.md` để chọn đúng.**

```
PRE-SELECTED COMPONENTS (dựa trên Category: [X]):
CORE (mọi scene): useFadeIn, useSlideIn, Glow, FilmGrain, Vignette, HardCut
COMMON pool: [Liệt kê 5-7 atoms/templates PHÙ HỢP chủ đề]
RARE candidates: [Liệt kê 1-2 cho hook/climax]
EXPLICITLY AVOIDED: [Liệt kê atoms KHÔNG PHÙ HỢP chủ đề và lý do]
```

### Bước 7: Motion Principles (Macro)
```
MOTION STYLE:
- Enter: [Blur-in cho PSYCHOLOGY, Slide-up cho BUSINESS, Scale-in cho PRODUCT]
- Exit: Fade-out (mặc định)
- Emphasis: [Scale-slam cho MOTIVATION, Glow pulse cho EDUCATION]
- Transitions: Hard cut (DNA default)
- Camera: [Slow drift cho NARRATIVE, Static cho DATA, Dynamic sweep cho TECH]
- Easing: Easing.out(Easing.cubic) (mặc định)
```

### Bước 8: Mood Board Summary
```
MOOD: "[2-3 câu mô tả cảm giác PHÙ HỢP chủ đề]"
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Visual System + Component Pre-Selection cho user.
> Hỏi: **"Bạn xác nhận Phase 2? Visual system, component selection, và AVOIDED list có OK không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 3. CHỜ user xác nhận.**

## Output — GATE 2 REPORT
```
═══ GATE 2 PASSED ═══
Phase: Art Direction & Visual System
Deliverables:
- Category: [X]
- Color Palette: [N] colors (DNA + [N] accents theo chủ đề)
- Typography: [N] levels
- Shape Language: [Loại] — phù hợp [Category]
- Icon Style: [Loại] — icons theo chủ đề [X]
- Motion Style: [Loại] — khớp mood [Category]
- Component Pre-Selection:
  COMMON pool: [list]
  RARE candidates: [list]
  AVOIDED: [list + lý do]
- Mood: "[Quote]"
User Approval: ✅ Confirmed
Tier Check: CORE ✅ | COMMON pool ✅ | RARE ≤ 2 ✅
Status: ✅ READY FOR PHASE 3
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
