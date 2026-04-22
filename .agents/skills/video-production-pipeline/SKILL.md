---
name: video-production-pipeline
description: >
  Quy trình sản xuất video Motion Graphics hoàn chỉnh từ Script → Render.
  Bắt buộc đi qua 9 Phases tuần tự, không được bỏ qua bất kỳ Phase nào.
  Tuân thủ CONSTITUTION.md — Hệ thống Tier 60/20/20 khóa cứng.
---

# Video Production Pipeline — 9-Phase Mandatory Workflow

> **⚖️ FILE NÀY TUÂN THỦ `CONSTITUTION.md`. MỌI QUY TẮC TRONG CONSTITUTION CÓ QUYỀN TỐI CAO.**

## ⚡ TRIGGER PHRASES

Kích hoạt khi người dùng nói:
- "tạo video mới", "làm video từ script"
- "render video", "sản xuất video"
- "chuyển kịch bản thành video"
- "build video from scratch"
- "tạo composition mới từ nội dung này"

## 🚫 NEGATIVE BOUNDARIES — KHÔNG DÙNG CHO:

- Sửa lỗi render (→ dùng `systematic-debugging`)
- Chỉnh sửa nhỏ 1 scene đã có (→ dùng `remotion-best-practices`)
- Extract template từ video mẫu (→ dùng `extracting-video-templates`)
- Tạo/sửa skill (→ dùng `writing-skills`)
- Chỉ muốn lên ý tưởng chưa code (→ dùng `brainstorming`)

---

## 🔒 QUY TẮC VÀNG

> **KHÔNG ĐƯỢC BỎ QUA BẤT KỲ PHASE NÀO.**
> **KHÔNG ĐƯỢC TỰ ĐỘNG CHUYỂN PHASE.** Mỗi Phase phải DỪNG LẠI, xuất Gate Report, và CHỜ user xác nhận.

### ⛔ MANDATORY CHECKPOINT PROTOCOL

```
┌─────────────────────────────────────────────────────────────┐
│  SAU MỖI PHASE, AI PHẢI:                                    │
│                                                              │
│  1. Xuất GATE REPORT đầy đủ                                 │
│  2. Hỏi: "Bạn xác nhận Phase [N]? Có cần điều chỉnh gì?"  │
│  3. ⛔ DỪNG LẠI — KHÔNG viết thêm gì                        │
│  4. CHỜ user trả lời                                         │
│  5. Chỉ bắt đầu Phase tiếp KHI user nói OK/xác nhận/tiếp   │
│                                                              │
│  ⚠️ NGAY CẢ KHI user nói "render video" hoặc "làm nhanh"   │
│     → VẪN PHẢI dừng sau mỗi Phase                           │
│                                                              │
│  ⚠️ NGAY CẢ KHI Gate Report đã PASS                        │
│     → VẪN PHẢI chờ user xác nhận                             │
│                                                              │
│  VI PHẠM = BỎ QUA SÁNG TẠO = VIDEO KÉM CHẤT LƯỢNG         │
└─────────────────────────────────────────────────────────────┘
```

### Nếu user nói "bỏ qua" hoặc "làm nhanh":
```
Trả lời: "Bỏ qua Phase sáng tạo sẽ dẫn đến video generic.
Tôi đề xuất ít nhất chạy Phase [N] ở chế độ rút gọn. Bạn đồng ý?"
→ Vẫn phải xuất Gate Report
→ Vẫn phải chờ xác nhận
```

---

## 📋 9 PHASES + SKILL ROUTING

```
┌─────────────────────────────────────────────────────────────────┐
│  CREATIVE BLOCK (Phase 1-6) — Quyết định video ĐẸP hay XẤU    │
│                                                                 │
│  Phase 1 → Role & Constraints           ⛔ CHECKPOINT          │
│  Phase 2 → Art Direction & Visual System ⭐⛔ CHECKPOINT       │
│  Phase 3 → Story & Timeline Structure    ⛔ CHECKPOINT          │
│  Phase 4 → Asset Inventory              ⭐⛔ CHECKPOINT        │
│  Phase 5 → SVG/Asset Generation          ⛔ CHECKPOINT          │
│  Phase 6 → Motion Primitives Definition  ⛔ CHECKPOINT          │
├─────────────────────────────────────────────────────────────────┤
│  ENGINEERING BLOCK (Phase 7-9) — Quyết định code ỔN hay LỖI    │
│                                                                 │
│  Phase 7 → Component Architecture        ⛔ CHECKPOINT          │
│  Phase 8 → Code Generation               ⛔ CHECKPOINT          │
│  Phase 9 → Assembly + QA + Render         ⛔ FINAL GATE         │
└─────────────────────────────────────────────────────────────────┘
```

### SKILL ROUTING — AI PHẢI DÙNG SKILL NÀO Ở PHASE NÀO

| Phase | Workflow File | Skills BẮT BUỘC | Skills TÙY CHỌN | Gate Output | Checkpoint |
|-------|--------------|-----------------|-----------------|-------------|-----------|
| 1 | `workflows/phase-1-role-setup.md` | — | `channel-style-analyst` | Channel identity, duration, audience | ⛔ DỪNG |
| 2 | `workflows/phase-2-art-direction.md` | `brainstorming` | `ui-ux-pro-max` | Visual system approved | ⛔ DỪNG |
| 3 | `workflows/phase-3-storyboard.md` | `writing-plans` | — | Scene list, D[], T[], escalation | ⛔ DỪNG |
| 4 | `workflows/phase-4-asset-inventory.md` | — | `channel-style-analyst` | Asset checklist complete | ⛔ DỪNG |
| 5 | `workflows/phase-5-svg-generation.md` | — | `openclaw-video-toolkit` | Assets created/located | ⛔ DỪNG |
| 6 | `workflows/phase-6-motion-primitives.md` | `remotion-best-practices` | — | Primitive map + diversity check | ⛔ DỪNG |
| 7 | `workflows/phase-7-architecture.md` | `remotion-best-practices` | — | Component tree approved | ⛔ DỪNG |
| 8 | `workflows/phase-8-code-generation.md` | `executing-plans` | `test-driven-development` | Code compiles clean | ⛔ DỪNG |
| 9 | `workflows/phase-9-assembly-qa.md` | `verification-before-completion` | `systematic-debugging` | QA ≥ 22/24, MP4 rendered | ⛔ DỪNG |


---

## 🎯 TIER SYSTEM — 60/20/20 (KHÓA CỨNG)

> **Tham chiếu: CONSTITUTION.md §4**

### CORE (60%) — MỌI scene

| Element | Bắt buộc |
|---------|----------|
| DNA palette only | `bg=#0A0A0C`, `white=#FFFFFF`, `accent=#F5E500`, `label=#CC0000` |
| ALL_CAPS typography | Impact/Montserrat Black, letterSpacing ≥ 2px |
| Glow effect | `drop-shadow` trên icon + keyword |
| Film Grain | SVG overlay, 5-6% opacity, zIndex 998 |
| Camera Zoom | `scale(1→1.04)` over scene duration |
| Hard Cut | Fade-out 8f → Fade-in 8f |
| Standard transitions | `useFadeIn` + `useSlideIn` |

### COMMON (20%) — AI chọn theo script

Templates: `BigTextReveal`, `KeywordCards`, `SequentialLines`, `DarkBeat`, `CounterReveal`
Atoms: `ArcPath`, `PhaseLabel`, `SpeechBubble`, `StackList`, `CrossOut`, `ParticleOverlay`, `CaptionOverlay`, `StatReveal`, `BarChart`, `LineChart`, `PieChart`
Hooks: `useSnapIn`, `useScalePunch`, `useSelfDraw`, `useIdleOscillate`

### RARE (20%) — Tối đa 2/video, chỉ tại Hook hoặc Climax

Templates: `ImpactWord`, `TriedItAllList`
Atoms: `AnimeScene`, `TerminalScene`
Effects: `scale_punch 1.5→1`, `blur_reveal`, `sparkles/mist/lightRays`

### ENFORCEMENT RULES
```
RULE 1: Mỗi scene ≥ 3 CORE elements
RULE 2: COMMON xuất hiện ≥ 40% scenes
RULE 3: RARE chỉ ở Scene 1 (hook) hoặc Scene 6-7 (climax)
RULE 4: Không > 2 rare effects/video
RULE 5: Không lặp COMMON primitive > 3 lần liên tiếp
RULE 6: Phase 9 QA PHẢI verify tier compliance
```

---

## 📊 QA CHECKLIST — FINAL (Phase 9)

| # | Tiêu chí | Cách kiểm tra | Bắt buộc? |
|---|---------|---------------|-----------|
| 1 | Art Direction đúng | So sánh Phase 2 specs | ✅ |
| 2 | Assets Phase 4 đã dùng | Cross-check inventory vs code | ✅ |
| 3 | Motion Primitives đa dạng | Không lặp > 3 liên tiếp | ✅ |
| 4 | Test frames render | `npx remotion still` ở 0%, 25%, 50%, 75%, 95% | ✅ |
| 5 | DNA Overlays | FilmGrain + Vignette zIndex 998-999 | ✅ |
| 6 | Timeline math | Tổng frames = sum(D[]) | ✅ |
| 7 | Root.tsx registered | Composition ID + durationInFrames đúng | ✅ |
| 8 | Tier compliance | CORE ≥ 3/scene, COMMON ≥ 40%, RARE ≤ 2 | ✅ |

### SCORING

| Điểm | Kết quả |
|------|---------|
| 8/8 | ✅ Ship — Render full video |
| 6-7/8 | ⚠️ Acceptable — Render với noted issues |
| < 6/8 | 🔴 Block — Không render, quay lại sửa |

---

## 🔗 REFERENCES

- `CONSTITUTION.md` — Luật tối cao của hệ thống
- `references/build_guide_9phase.md` — Bản gốc 9-Phase system
- `references/dna-tokens-quick.md` — Quick reference DNA tokens
- `references/quality-comparison.md` — So sánh chất lượng

---

## 📐 QUALITY CRITERIA

| Dimension | Minimum | Target | Measured By |
|-----------|---------|--------|-------------|
| Visual Diversity | 3+ primitive types | 5+ types | Phase 6 |
| Color Usage | DNA palette only | DNA + context accents | Phase 2 |
| Asset Specificity | Generic icons OK | Custom SVGs per topic | Phase 4-5 |
| Scene Variety | No 2 identical layouts | Each scene unique idea | Phase 3 |
| Motion Fluidity | No jumpy transitions | Easing on all | Code review |
| Tier Compliance | 60/20/20 met | All ENFORCEMENT rules pass | Phase 9 |
