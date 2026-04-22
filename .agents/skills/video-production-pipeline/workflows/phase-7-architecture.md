# Phase 7 — Component Architecture

## Mục đích
Thiết kế cây component Remotion TRƯỚC KHI viết code.
**Component tree phải phản ánh ĐÚNG các quyết định từ Phase 2-6, không thêm component ngoài plan.**

## Input
- Gate 6 Report (Primitives list + topic match)
- Gate 3 Report (Scene list + Component assignments)
- Gate 4 Report (Asset inventory)

## Skill hỗ trợ
- `remotion-best-practices` (BẮT BUỘC) — DNA tokens, component patterns

## Quy trình

### Bước 1: Component Tree — CHỈ dùng components đã chọn từ Phase 3

> **⚠️ KHÔNG thêm component nào chưa được approve ở Phase 2-3.**

```
src/
├── [VideoName]/
│   └── index.tsx              ← Main composition (Sequence timeline)
├── atoms/                     ← LOCKED — chỉ import, không sửa
│   ├── [Atoms đã chọn từ Phase 3]
│   └── [New atom nếu Phase 6 yêu cầu]
├── templates/                 ← LOCKED — chỉ import, không sửa
│   └── [Templates đã chọn từ Phase 3]
├── components/                ← LOCKED — chỉ import, không sửa
│   └── [Characters nếu cần]
├── motion/
│   ├── tokens.ts              ← LOCKED — import COLORS, FONTS, SPRINGS
│   └── hooks.ts               ← LOCKED — import hooks đã chọn
└── Root.tsx                   ← Thêm Composition mới
```

### Bước 2: Scene → Import Map

```
IMPORT MAP (chỉ import những gì ĐÃ QUYẾT ĐỊNH):
┌────┬──────────────────┬────────────────────────────────────┐
│ #  │ Scene            │ Imports cần thiết                  │
├────┼──────────────────┼────────────────────────────────────┤
│ S1 │ Hook             │ BigTextReveal, COLORS              │
│ S2 │ Pain Points      │ StackList, CrossOut, COLORS        │
│ S3 │ Solution Reveal  │ ImpactWord, ParticleOverlay, COLORS│
│ ...│ ...              │ ...                                │
└────┴──────────────────┴────────────────────────────────────┘

VERIFY:
- Mỗi import có scene sử dụng? ✅
- Có import thừa không? ✅ Đã loại bỏ
- Có import thiếu không? ✅ Đã bổ sung
```

### Bước 3: Responsibility Matrix
```
┌────────────────┬─────────────────────────────────────┐
│ Layer          │ Responsibility                      │
├────────────────┼─────────────────────────────────────┤
│ Root.tsx       │ Register composition, set fps/size  │
│ [Video]/index  │ Timeline sequencing (T[], D[])      │
│ atoms/*        │ Single animation effect (LOCKED)    │
│ templates/*    │ Reusable scene patterns (LOCKED)    │
│ components/*   │ Character/icon rendering (LOCKED)   │
│ motion/*       │ Tokens + hooks (LOCKED)             │
└────────────────┴─────────────────────────────────────┘
```

### Bước 4: File Creation Plan
```
FILES TO CREATE:
[ ] src/[VideoName]/index.tsx — [N] lines estimated
[ ] src/atoms/[New].tsx — CHỈ nếu Phase 6 yêu cầu (with topic justification)
[ ] Update Root.tsx — register new Composition
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Component Tree + Import Map cho user.
> Hỏi: **"Bạn xác nhận Phase 7? Component architecture và imports có đúng không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 8. CHỜ user xác nhận.**

## Output — GATE 7 REPORT
```
═══ GATE 7 PASSED ═══
Phase: Component Architecture
Deliverables:
- Component tree: [N] files
- Reused atoms: [N] (all topic-justified from Phase 3)
- Reused templates: [N]
- New atoms: [N] (if any, with justification)
- Import map: ✅ No unused imports, no missing imports
- File creation plan: ✅ Ready
Status: ✅ READY FOR PHASE 8
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
