# Phase 9 — Scene Assembly + Quality Assurance

## Mục đích
Lắp ráp tất cả scenes vào composition chính, chạy QA toàn diện.
**QA bao gồm: visual, technical, TOPIC MATCH, và TIER COMPLIANCE.**

## Input
- Gate 8 Report (Code files)
- Toàn bộ Gate 1-7 Reports (reference)

## Skill hỗ trợ
- `verification-before-completion` (BẮT BUỘC) — test trước khi ship
- `systematic-debugging` (TÙY CHỌN) — nếu có lỗi render

## Quy trình

### Bước 1: Composition Assembly
```typescript
<AbsoluteFill>
  <Sequence from={T[0]} durationInFrames={D[0]}>
    <Scene1 />
  </Sequence>
  <Sequence from={T[1]} durationInFrames={D[1]}>
    <Scene2 />
  </Sequence>
  // ...
  <FilmGrain />   {/* zIndex 998 */}
  <Vignette />    {/* zIndex 999 */}
</AbsoluteFill>
```

### Bước 2: Compile Check
```bash
npx tsc --noEmit 2>&1
npx remotion compositions 2>&1
```
Nếu có lỗi → sửa ngay, KHÔNG chuyển sang bước tiếp.

### Bước 3: Test Frame Rendering (BẮT BUỘC)
```bash
npx remotion still [CompositionId] --frame=0 --output=qa-0pct.png
npx remotion still [CompositionId] --frame=[25%] --output=qa-25pct.png
npx remotion still [CompositionId] --frame=[50%] --output=qa-50pct.png
npx remotion still [CompositionId] --frame=[75%] --output=qa-75pct.png
npx remotion still [CompositionId] --frame=[95%] --output=qa-95pct.png
```

### Bước 4: Visual QA Checklist
```
VISUAL QA:
┌────┬────────────────────────────────┬────────┐
│ #  │ Kiểm tra                       │ Status │
├────┼────────────────────────────────┼────────┤
│ V1 │ Màu sắc khớp Phase 2 palette  │ [ ]    │
│ V2 │ Text đọc được, không bị cắt   │ [ ]    │
│ V3 │ Icons/Assets render đúng      │ [ ]    │
│ V4 │ Không có khoảng trống đen     │ [ ]    │
│ V5 │ FilmGrain + Vignette hiện     │ [ ]    │
│ V6 │ Animation không bị giật       │ [ ]    │
│ V7 │ Mỗi frame có nội dung         │ [ ]    │
│ V8 │ Transition giữa Parts mượt    │ [ ]    │
└────┴────────────────────────────────┴────────┘
```

### Bước 5: Technical QA Checklist
```
TECHNICAL QA:
┌────┬────────────────────────────────┬────────┐
│ #  │ Kiểm tra                       │ Status │
├────┼────────────────────────────────┼────────┤
│ T1 │ TypeScript compile clean       │ [ ]    │
│ T2 │ No console warnings/errors     │ [ ]    │
│ T3 │ Root.tsx registered đúng       │ [ ]    │
│ T4 │ durationInFrames = sum(D[])    │ [ ]    │
│ T5 │ FPS = 30                       │ [ ]    │
│ T6 │ Resolution = 1920x1080         │ [ ]    │
│ T7 │ Không hardcoded frame numbers  │ [ ]    │
│ T8 │ Art Direction specs matched    │ [ ]    │
└────┴────────────────────────────────┴────────┘
```

### Bước 6: TOPIC MATCH QA (MỚI — BẮT BUỘC)

> **⚠️ QA NÀY BẮT BUỘC — Đảm bảo mọi thứ ĐÚNG CHỦ ĐỀ.**

```
TOPIC MATCH QA:
┌────┬─────────────────────────────────────────────┬────────┐
│ #  │ Kiểm tra                                     │ Status │
├────┼─────────────────────────────────────────────┼────────┤
│ M1 │ Tất cả icons liên quan đến chủ đề [X]       │ [ ]    │
│ M2 │ Không có icon generic/off-topic              │ [ ]    │
│ M3 │ Components khớp Phase 3 assignment           │ [ ]    │
│ M4 │ Không thêm component ngoài plan              │ [ ]    │
│ M5 │ Motion style phù hợp Category [X]            │ [ ]    │
│ M6 │ Color accents phù hợp mood chủ đề           │ [ ]    │
│ M7 │ Particles (nếu có) phù hợp atmosphere       │ [ ]    │
│ M8 │ Mỗi component giải thích được lý do dùng    │ [ ]    │
└────┴─────────────────────────────────────────────┴────────┘
```

### Bước 7: TIER COMPLIANCE QA (BẮT BUỘC — CONSTITUTION §4)
```
TIER COMPLIANCE:
┌────────────────────────────────────────────────────────────┐
│ CORE elements per scene: [min]/[avg]/[max] (target: ≥ 3)  │
│ COMMON coverage: [N]% scenes (target: ≥ 40%)              │
│ RARE count: [N] (target: ≤ 2)                             │
│ RARE placement: Scene [N], [N] (Hook/Climax only?)        │
│ No COMMON primitive repeated > 3x consecutively: ✅/❌    │
│ Diversity: [N] unique primitives (target: ≥ 5)            │
│ No AVOIDED components used: ✅/❌                          │
└────────────────────────────────────────────────────────────┘
```

### Bước 8: Scoring
```
SCORING:
- Visual QA: [N]/8
- Technical QA: [N]/8
- Topic Match QA: [N]/8
- Tier Compliance: [PASS/FAIL]

TOTAL: [N]/24 + Tier [PASS/FAIL]

VERDICT:
- 22-24/24 + Tier PASS: ✅ SHIP — Render full video now
- 18-21/24 + Tier PASS: ⚠️ ACCEPTABLE — Render with noted issues
- < 18/24 OR Tier FAIL: 🔴 BLOCK — Fix issues first, re-run QA
```

### Bước 9: Render (nếu PASS)
```bash
npx remotion render [CompositionId] --output=out/[VideoName].mp4 --codec=h264
```

### Bước 10: Cleanup
```bash
rm qa-*.png
```

## ⛔ CHECKPOINT — MANDATORY STOP (FINAL)
> **DỪNG LẠI ĐÂY.** Trình bày QA Score + Rendered Video cho user.
> Hỏi: **"Bạn xác nhận Phase 9? Video đã render xong, QA score đạt chưa? Cần chỉnh gì không?"**
> **CHỜ user xác nhận trước khi tuyên bố VIDEO COMPLETE.**

## Output — GATE 9 REPORT (FINAL)
```
═══════════════════════════════════
    GATE 9 PASSED — FINAL
═══════════════════════════════════
Video: [Tên]
Category: [PSYCHOLOGY/BUSINESS/TECHNOLOGY/EDUCATION/PRODUCT/MOTIVATION/FINANCE/NARRATIVE]
Duration: [N] seconds ([N] frames @ [N]fps)
Resolution: [W]x[H]
File: out/[VideoName].mp4
Size: [N] MB

QA Score: [N]/24 + Tier [PASS]
- Visual: [N]/8
- Technical: [N]/8
- Topic Match: [N]/8
- Tier: PASS

Component Usage:
- CORE: [list] — mọi scene
- COMMON: [list] — [N]% scenes
- RARE: [list] — Scene [N] only

Topic Compliance: ✅ All components match Category [X]
No unauthorized components: ✅
No off-topic assets: ✅

Phases Completed:
✅ Phase 1 — Role & Constraints (Category: [X]) — User confirmed
✅ Phase 2 — Art Direction (Component Pre-Selection) — User confirmed
✅ Phase 3 — Storyboard (Component Assignment) — User confirmed
✅ Phase 4 — Asset Inventory (Topic Relevance Check) — User confirmed
✅ Phase 5 — SVG Generation (Topic-matched assets) — User confirmed
✅ Phase 6 — Motion Primitives (Category-appropriate) — User confirmed
✅ Phase 7 — Architecture (Import validation) — User confirmed
✅ Phase 8 — Code Generation (No unauthorized changes) — User confirmed
✅ Phase 9 — Assembly + QA (Full compliance) — User confirmed

Status: ✅ VIDEO COMPLETE
═══════════════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. CHỜ USER XÁC NHẬN LẦN CUỐI.**

## 🎬 END OF PIPELINE
