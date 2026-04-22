# Phase 6 — Motion Primitives Definition

## Mục đích
Định nghĩa TẤT CẢ animation primitives cần thiết TRƯỚC KHI viết code.
**Chọn motion phù hợp MOOD của chủ đề — video tâm lý dùng motion khác video tech.**

## Input
- Gate 3 Report (Scene list + Component assignments)
- Gate 2 Report (Motion Style từ Art Direction)
- Component library (atoms/, motion/hooks.ts)

## Skill hỗ trợ
- `remotion-best-practices` (BẮT BUỘC) — Remotion API đúng chuẩn

## Quy trình

### Bước 1: Inventory — TOÀN BỘ primitives hiện có

```
AVAILABLE PRIMITIVES:
┌─────────────────────┬──────────────────────┬──────────┬──────────────────────────┐
│ Name                │ Animation Type       │ Tier     │ Best for Category        │
├─────────────────────┼──────────────────────┼──────────┼──────────────────────────┤
│ useFadeIn           │ Opacity 0→1          │ CORE     │ ALL                      │
│ useSlideIn          │ Slide from L/R/T/B   │ CORE     │ ALL                      │
│ useSnapIn           │ Spring scale pop     │ COMMON   │ PRODUCT, EDUCATION       │
│ useScalePunch       │ 1.2→1 slam           │ COMMON   │ MOTIVATION, PSYCHOLOGY   │
│ useSelfDraw         │ SVG path draw        │ COMMON   │ TECHNOLOGY, EDUCATION    │
│ useIdleOscillate    │ Continuous swing     │ COMMON   │ NARRATIVE, MOTIVATION    │
│ BigTextReveal       │ Full-screen text     │ COMMON   │ ALL (hook/close)         │
│ KeywordCards        │ Card cascade         │ COMMON   │ BUSINESS, PRODUCT        │
│ SequentialLines     │ Line-by-line         │ COMMON   │ TECHNOLOGY, EDUCATION    │
│ DarkBeat            │ Rhythmic beat        │ COMMON   │ MOTIVATION, PSYCHOLOGY   │
│ CounterReveal       │ Number counting      │ COMMON   │ FINANCE, BUSINESS        │
│ ImpactWord          │ Single word slam     │ RARE     │ MOTIVATION (hook only)   │
│ TriedItAllList      │ Animated checklist   │ RARE     │ PRODUCT (pain points)    │
│ ParticleOverlay     │ Ambient particles    │ COMMON   │ NARRATIVE, MOTIVATION    │
│ CrossOut            │ Strikethrough        │ COMMON   │ PSYCHOLOGY (myth-bust)   │
│ AnimeScene          │ Cinematic crossfade  │ RARE     │ NARRATIVE (climax only)  │
│ TerminalScene       │ Code typing          │ RARE     │ TECHNOLOGY only          │
│ StatReveal          │ Number counter       │ COMMON   │ BUSINESS, FINANCE, PROD  │
│ BarChart            │ Horizontal bars      │ COMMON   │ FINANCE, BUSINESS        │
│ LineChart           │ Progressive draw     │ COMMON   │ FINANCE, TECHNOLOGY      │
│ PieChart            │ Animated donut       │ COMMON   │ FINANCE, BUSINESS        │
│ CaptionOverlay      │ Word-level captions  │ COMMON   │ EDUCATION, NARRATIVE     │
└─────────────────────┴──────────────────────┴──────────┴──────────────────────────┘
```

### Bước 2: Scene → Primitive Mapping — THEO CHỦ ĐỀ

> **⚠️ Chọn primitive PHÙ HỢP category. Tra cột "Best for Category" ở trên.**

```
SCENE → PRIMITIVE MAPPING:
S1 ([Scene name]) → [Primitive] — LÝ DO: [giải thích phù hợp chủ đề]
S2 ([Scene name]) → [Primitive] — LÝ DO: [giải thích phù hợp chủ đề]
...

TOPIC MATCH CHECK:
- Tất cả primitives phù hợp Category [X]? ✅/❌
- Có primitive nào trong cột "Best for" KHÔNG chứa Category hiện tại? → Giải thích lý do dùng
```

### Bước 3: Diversity Check
```
DIVERSITY RULES:
- Không dùng cùng 1 primitive > 3 lần LIÊN TIẾP
- Mỗi Section phải dùng ít nhất 3 loại primitive khác nhau
- Scene cuối PHẢI khác biệt rõ rệt với các scene trước
- RARE primitives chỉ ở hook/climax (CONSTITUTION §4)
```

### Bước 4: Motion Variety Map
```
MOTION MAP (mỗi ký hiệu = 1 scene):
░ = Static/Simple   ▒ = Medium   ▓ = Complex

S1 ▒  S2 ░  S3 ▓  S4 ▒  S5 ░  S6 ▓  S7 ▒  S8 ░  S9 ▓

✅ Luân phiên nhịp nhàng giữa đơn giản và phức tạp
```

### Bước 5: Design Primitives mới (nếu cần — HIẾM KHI)
```
NEW PRIMITIVE: [Tên]
- What it animates: [Mô tả]
- Topic Relevance: [Tại sao chủ đề này CẦN primitive mới]
- Parameters: [...]
- Duration mặc định: [N frames]
- Code location: src/atoms/[Tên].tsx
- Tier: COMMON / RARE
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Motion Primitive Map cho user.
> Hỏi: **"Bạn xác nhận Phase 6? Motion primitives có phù hợp chủ đề và đa dạng không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 7. CHỜ user xác nhận.**

## Output — GATE 6 REPORT
```
═══ GATE 6 PASSED ═══
Phase: Motion Primitives Definition
Deliverables:
- Existing primitives used: [N]
- New primitives created: [N] (with topic justification)
- Total unique types: [N]
- Max consecutive repetition: [N] (target ≤ 3)
- Diversity check: ✅ Passed
- Topic match: ✅ All primitives appropriate for Category [X]
- Tier Compliance: CORE ✅ | COMMON ✅ | RARE ≤ 2 ✅
Status: ✅ READY FOR PHASE 7
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
