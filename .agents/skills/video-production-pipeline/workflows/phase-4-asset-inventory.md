# Phase 4 — Asset Inventory ⭐ CRITICAL

## Mục đích
Liệt kê TOÀN BỘ tài nguyên thị giác cần thiết TRƯỚC KHI viết code.
**Icons và assets phải PHÙ HỢP chủ đề video — không dùng generic icons.**

## ⚠️ CẢNH BÁO
> **Phase 4 bị bỏ = Dùng icons generic = Video trông nghiệp dư.**
> **Icons PHẢI liên quan đến chủ đề, KHÔNG phải icon bất kỳ có sẵn.**

## Input
- Gate 3 Report (Scene list + Component assignments)
- Gate 2 Report (Icon style, chủ đề icons)
- Gate 1 Report (Category)

## Skill hỗ trợ
- `channel-style-analyst` (TÙY CHỌN) — nếu cần icons theo brand

## Quy trình

### Bước 1: Scan từng Scene — THEO COMPONENT ASSIGNMENT
Đọc lại scene list từ Phase 3. Với MỖI scene, dựa trên component đã chọn:

```
SCENE-BY-SCENE SCAN:
┌────┬──────────────────┬──────────────────┬────────────────────────────────────┐
│ #  │ Component        │ Assets cần       │ Phù hợp chủ đề? (✅/❌)           │
├────┼──────────────────┼──────────────────┼────────────────────────────────────┤
│ S1 │ BigTextReveal    │ Text only        │ ✅ Không cần asset riêng          │
│ S2 │ StackList+CrossOut│ 5 pain icons    │ ✅ icon-search, icon-download,... │
│ S3 │ ImpactWord       │ Logo/Brand       │ ✅ Flaticon logo SVG              │
│ S4 │ StatReveal       │ Format badges    │ ✅ PNG/SVG/EPS text labels        │
│ S5 │ KeywordCards     │ Feature icons    │ ✅ collection, editor, plugin,...  │
│ S6 │ BarChart         │ Data values      │ ✅ Price data trực tiếp           │
│ ...│ ...              │ ...              │ ...                                │
└────┴──────────────────┴──────────────────┴────────────────────────────────────┘
```

### Bước 2: Asset Checklist — PHÂN LOẠI THEO LOẠI

```
ASSET INVENTORY:
═══════════════════════════════════════════
CATEGORY 1: SVG ICONS (phải khớp chủ đề [Category])
─────────────────────────────────────────
[ ] icon-[tên].svg — Scene S[N] — [lý do cần icon này cho CHỦ ĐỀ]
[✓] icon-[tên].svg — Đã có trong /public/icons/

CATEGORY 2: TEXT COMPONENTS (từ Phase 3 component assignment)
─────────────────────────────────────────
[ ] BigTextReveal — [N] instances
[ ] KeywordCards — [N] instances
[ ] StackList — [N] instances

CATEGORY 3: SHAPES & CONNECTORS
─────────────────────────────────────────
[ ] ArcPath arrows — [N] instances
[ ] PhaseLabel badges — [N] instances

CATEGORY 4: DATA VISUALIZATION (chỉ khi Category = BUSINESS/FINANCE/PRODUCT)
─────────────────────────────────────────
[ ] BarChart data — [N] data points
[ ] StatReveal values — [N] numbers

CATEGORY 5: BACKGROUNDS & OVERLAYS (DNA CORE)
─────────────────────────────────────────
[✓] FilmGrain — DNA standard
[✓] Vignette — DNA standard
[ ] ParticleOverlay type: [fireflies/sparkles/...] — [lý do phù hợp mood]

CATEGORY 6: AUDIO (nếu có)
─────────────────────────────────────────
[ ] Background music — BPM [N] — mood: [calm/upbeat/cinematic]
[ ] SFX: [liệt kê]
═══════════════════════════════════════════
```

### Bước 3: Topic-Relevance Check

> **⚠️ Mỗi icon/asset PHẢI trả lời được: "Tại sao icon này liên quan đến chủ đề [X]?"**

```
TOPIC RELEVANCE CHECK:
┌────────────────┬──────────────────────────────────────────┬─────┐
│ Asset          │ Liên quan chủ đề vì...                   │ OK? │
├────────────────┼──────────────────────────────────────────┼─────┤
│ icon-search    │ Tìm icon là pain point chính              │ ✅  │
│ icon-download  │ Download limitation là vấn đề             │ ✅  │
│ icon-brain     │ ❌ Không liên quan đến Flaticon topic     │ ❌  │
│ icon-rocket    │ ❌ Generic motivation, sai ngữ cảnh       │ ❌  │
└────────────────┴──────────────────────────────────────────┴─────┘

VERDICT: Loại bỏ [N] assets không liên quan, thay bằng [N] assets phù hợp
```

### Bước 4: Availability Check
Scan `/public/icons/` và `/src/atoms/`:
- `[✓]` — Asset đã tồn tại
- `[ ]` — Cần tạo trong Phase 5
- `[~]` — Có alternative tương tự, cần adapt

### Bước 5: Gap Analysis
```
GAP REPORT:
- Missing icons: [N] → Phase 5
- Missing primitives: [N] → Phase 6
- Reusable from library: [N] ([%])
- Custom for this video: [N] ([%])
- Topic relevance: [N]/[N] assets passed check (target: 100%)
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Asset Inventory + Topic Relevance Check cho user.
> Hỏi: **"Bạn xác nhận Phase 4? Asset list và topic relevance có OK không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 5. CHỜ user xác nhận.**

## Output — GATE 4 REPORT
```
═══ GATE 4 PASSED ═══
Phase: Asset Inventory
Deliverables:
- Total assets catalogued: [N]
- Available from library: [N]
- Need creation: [N]
- Topic Relevance: [N]/[N] passed (100% required)
- Gap ratio: [N]%
- No generic/off-topic assets: ✅
Status: ✅ READY FOR PHASE 5
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
