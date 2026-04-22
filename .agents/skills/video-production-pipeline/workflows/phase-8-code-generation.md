# Phase 8 — Code Generation

## Mục đích
Viết code Remotion dựa trên toàn bộ specs từ Phase 1-7.
**Code phải THỰC HIỆN ĐÚNG component assignments từ Phase 3. Không tự ý đổi component.**

## Input
- Gate 7 Report (Component tree + Import map)
- Gate 6 Report (Primitives + motion choices)
- Gate 4 Report (Assets)
- Gate 2 Report (Visual System)

## Skill hỗ trợ
- `executing-plans` (BẮT BUỘC)
- `test-driven-development` (TÙY CHỌN)

## Quy trình

### Bước 1: Import Block — CHỈ import đã approve
```typescript
// ═══════════════════════════════════════════════════════════════════
// IMPORTS — Chỉ import từ Phase 7 Import Map
// ═══════════════════════════════════════════════════════════════════
import { COLORS, FONTS } from '../motion/tokens';
import { useFadeIn, useSlideIn, ... } from '../motion/hooks';
import { [Atoms từ Phase 3] } from '../atoms';
import { [Templates từ Phase 3] } from '../templates';
// ❌ KHÔNG import component chưa được approve
```

### Bước 2: DNA Tokens Block
```typescript
// Inherit từ motion/tokens.ts, extend nếu Phase 2 có accent colors
const ACCENT_1 = '#XXXXXX'; // Phase 2 — [mục đích]
const ACCENT_2 = '#XXXXXX'; // Phase 2 — [mục đích]
```

### Bước 3: Code Order (nghiêm ngặt)
1. **Imports** (từ Phase 7 Import Map — KHÔNG thêm)
2. **Extended tokens** (accent colors từ Phase 2)
3. **Scene components** (S1, S2, S3... theo Phase 3 scene list)
4. **Timeline constants** (D[] và T[] từ Phase 3)
5. **Main export** (composition gốc)
6. **Root.tsx registration**

### Bước 4: Scene Implementation — THEO PLAN

> **⚠️ Mỗi scene PHẢI dùng ĐÚNG component đã chọn ở Phase 3.**
> **Nếu component cần thay đổi → QUAY LẠI Phase 3 xin phép, KHÔNG tự ý đổi.**

```
IMPLEMENTATION CHECK (cho mỗi scene):
□ Scene [N] dùng đúng [Component] như Phase 3
□ Colors từ Phase 2 palette
□ Animation từ Phase 6 primitive list
□ Assets từ Phase 4 inventory
□ Icon/visual phù hợp chủ đề [Category]
□ CORE elements: Glow + Grain + Zoom + HardCut
□ Tier đúng: [CORE/COMMON/RARE]
```

### Bước 5: Coding Rules
```
REMOTION RULES:
✅ DO:
- useCurrentFrame() cho mọi animation
- interpolate() với extrapolateLeft/Right: 'clamp'
- Easing.out(Easing.cubic) cho organic motion
- AbsoluteFill cho mọi scene root
- T[] và D[] cho timeline — KHÔNG hardcode frame numbers

❌ DON'T:
- KHÔNG dùng CSS keyframes / transition / animation
- KHÔNG import component chưa approve ở Phase 3
- KHÔNG thêm "extra flair" components ngoài plan
- KHÔNG đổi component giữa chừng vì "trông đẹp hơn"
- KHÔNG dùng magic numbers
```

### Bước 6: Cross-reference Check
```
CROSS-REFERENCE:
[ ] Phase 2 colors → code sử dụng đúng
[ ] Phase 3 components → code import đúng, không thừa/thiếu
[ ] Phase 4 assets → tất cả được reference
[ ] Phase 6 primitives → tất cả được implement
[ ] Phase 7 import map → khớp 100%
[ ] Icons phù hợp chủ đề [Category] → ✅
[ ] Tier compliance → CORE ≥3/scene, COMMON ≥40%, RARE ≤ 2
```

### Bước 7: Register in Root.tsx
```typescript
<Composition
  id="[VideoName]"
  component={[VideoComponent]}
  durationInFrames={TOTAL_FRAMES}
  fps={30}
  width={1920}
  height={1080}
/>
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày code đã tạo + compile result cho user.
> Hỏi: **"Bạn xác nhận Phase 8? Code compile sạch và đúng Phase 3 plan chưa?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 9. CHỜ user xác nhận.**

## Output — GATE 8 REPORT
```
═══ GATE 8 PASSED ═══
Phase: Code Generation
Deliverables:
- Files created: [N]
- Total lines: [N]
- Composition registered: ✅
- Cross-reference check:
  Phase 2 colors: ✅
  Phase 3 components: ✅ (no unauthorized changes)
  Phase 4 assets: ✅
  Phase 6 primitives: ✅
  Phase 7 imports: ✅
  Topic match: ✅
  Tier compliance: ✅
Status: ✅ READY FOR PHASE 9
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
