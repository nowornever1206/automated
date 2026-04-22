# Phase 1 — Role & Constraints Setup

## Mục đích
Thiết lập vai trò, tư duy, và ràng buộc kỹ thuật cho AI TRƯỚC KHI bắt đầu bất kỳ công việc sáng tạo nào.
Xác định **CHỦ ĐỀ VIDEO** — yếu tố quyết định toàn bộ component selection từ Phase 3 trở đi.

## Tại sao Phase này quan trọng?
Nếu không có Role prompt, AI sẽ mặc định vào "tư duy lập trình" — viết code đúng nhưng thiết kế xấu.
Phase này ép AI vào tư duy "Motion Designer" trước, "Engineer" sau.
**Xác định sai chủ đề = chọn sai component = video lạc tông.**

## Input
- Topic/Script từ user
- Thông tin nền tảng phân phối (YouTube, TikTok, Reels)

## Skill hỗ trợ
- `channel-style-analyst` (tùy chọn) — nếu cần phân tích kênh trước

## Quy trình

### Bước 1: Xác nhận Role
Agent tự nhắc nhở bản thân:
```
Tôi là một Senior Motion Designer kiêm Senior Remotion Engineer.
Tôi tư duy theo hệ thống, timeline, và reusable components.
Tôi KHÔNG nhảy bước. Tôi làm việc tuần tự từng Phase.
Tôi CHỌN component vì nó PHÙ HỢP CHỦ ĐỀ, không phải vì nó mới.
```

### Bước 2: Phân loại Chủ đề Video

> **⚠️ CRITICAL — Bước này quyết định component selection từ Phase 3 trở đi.**

Phân loại video vào 1 trong 8 categories sau:

| Category | Ví dụ | Component Style |
|----------|-------|----------------|
| `PSYCHOLOGY` | Self-help, relationship, mindset | Character-heavy, SpeechBubble, CrossOut |
| `BUSINESS` | Marketing, SaaS, ecommerce | Charts, StatReveal, KeywordCards |
| `TECHNOLOGY` | Code, AI, tools | TerminalScene, LineChart, SequentialLines |
| `EDUCATION` | Explainer, tutorial, science | PhaseLabel, ArcPath, StackList, CaptionOverlay |
| `PRODUCT` | Promo, review, showcase | StatReveal, BarChart, ParticleOverlay |
| `MOTIVATION` | Hustle, inspiration, quotes | BigTextReveal, ImpactWord, AnimeScene |
| `FINANCE` | Investing, pricing, economy | BarChart, LineChart, PieChart, CounterReveal |
| `NARRATIVE` | Story, documentary, history | AnimeScene, CaptionOverlay, SpeechBubble |

```
VIDEO CATEGORY: [Chọn 1 category phù hợp nhất]
SUB-THEMES: [Liệt kê 2-3 sub-themes nếu có]
```

### Bước 3: Xác nhận Target
```
Target: Modern, design-forward motion graphics video built entirely in Remotion.
Topic: [TỪ USER]
Category: [TỪ BƯỚC 2]
Audience: [TỪ USER hoặc mặc định "general audience"]
```

### Bước 4: Lock Constraints
```
Technical constraints:
- Framework: Remotion (React + TypeScript)
- Assets: SVG-first, no stock footage
- Components: Chọn từ library THEO CHỦ ĐỀ (xem component-selection-guide.md)
- Aspect ratio: 16:9 (YouTube) hoặc 9:16 (Shorts/TikTok)
- FPS: 30
- Animation: Remotion interpolate/spring ONLY, NO CSS keyframes
- Style: Dark Needle DNA tokens
- Tier: 60% CORE / 20% COMMON / 20% RARE (CONSTITUTION §4)
```

### Bước 5: Xác nhận Duration Target
Hỏi user:
- Video dài bao nhiêu giây?
- Có chia thành nhiều phần (Parts) không?
- Cần render riêng từng phần hay chỉ full video?

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Gate 1 Report cho user.
> Hỏi: **"Bạn xác nhận Phase 1? Có cần điều chỉnh category, duration, hoặc constraints gì không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 2. CHỜ user xác nhận.**

## Output — GATE 1 REPORT
```
═══ GATE 1 PASSED ═══
Phase: Role & Constraints Setup
Deliverables:
- Role: Senior Motion Designer + Remotion Engineer
- Topic: [X]
- Category: [PSYCHOLOGY / BUSINESS / TECHNOLOGY / EDUCATION / PRODUCT / MOTIVATION / FINANCE / NARRATIVE]
- Aspect Ratio: [16:9 / 9:16]
- FPS: 30
- Duration Target: [N] seconds
- Parts: [1 / 2 / N]
- Component Guide: references/component-selection-guide.md loaded
Status: ✅ READY FOR PHASE 2
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
