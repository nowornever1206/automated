# Phase 5 — SVG Asset Generation

## Mục đích
Tạo hoặc xác nhận tất cả SVG assets đã liệt kê trong Phase 4.
**Chỉ tạo assets đã PASS topic-relevance check. Không tạo icon off-topic.**

## Input
- Gate 4 Report (Asset checklist + topic relevance + gap analysis)
- Gate 2 Report (Icon style rules, chủ đề icons)

## Skill hỗ trợ
- `openclaw-video-toolkit` (TÙY CHỌN) — AI image generation nếu cần

## Quy trình

### Bước 1: Phân loại Assets cần tạo
Từ Gap Report (Phase 4), chia assets thành:
- **Tier 1 — Code SVG**: Tạo trực tiếp bằng React/JSX inline SVG
- **Tier 2 — Generate SVG**: Dùng AI image generation rồi trace thành SVG
- **Tier 3 — Find & Adapt**: Tìm trong thư viện icon có sẵn, điều chỉnh style

### Bước 2: SVG Design Specs — THEO CHỦ ĐỀ
Với mỗi asset cần tạo:
```
ASSET: [tên]
- Type: [Tier 1/2/3]
- Topic Relevance: [Giải thích tại sao icon này cần cho chủ đề X]
- Style: Solid Pictogram (DNA default), matching Phase 2 icon style
- Colors: [Từ Phase 2 palette]
- Size target: [width x height px]
```

### Bước 3: Quy tắc SVG cho Remotion
```
SVG RULES:
✅ DO:
- Layered để từng phần animate được
- viewBox chuẩn (không dùng fixed width/height)
- Dùng currentColor cho fill/stroke
- Naming: kebab-case, topic-prefixed (vd: flaticon-search.svg)

❌ DON'T:
- Không tạo icon không liên quan chủ đề
- Không dùng gradient nặng
- Không embed raster image trong SVG
- Không dùng text element (dùng React text)
```

### Bước 4: Tạo Assets + Topic Verify
Với mỗi asset:
1. Viết code SVG hoặc React component
2. **Kiểm tra: "Người xem có hiểu icon này liên quan đến chủ đề không?"**
3. Đặt vào `/public/icons/` hoặc `/src/atoms/`
4. Đánh dấu `[✓]` trong Asset Checklist
5. Nếu icon quá generic → redesign hoặc thay thế

### Bước 5: Verify All Assets
```bash
ls public/icons/
npx remotion still [CompositionId] --frame=[N] --output=test-asset.png
```

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày danh sách assets đã tạo cho user.
> Hỏi: **"Bạn xác nhận Phase 5? Assets đã tạo đủ và đúng chủ đề chưa?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 6. CHỜ user xác nhận.**

## Output — GATE 5 REPORT
```
═══ GATE 5 PASSED ═══
Phase: SVG Asset Generation
Deliverables:
- Assets created: [N] (all topic-relevant)
- Assets reused: [N]
- All Phase 4 checklist items: ✅ Completed
- Topic relevance: 100% — no off-topic assets
- Test render: ✅ Passed
Status: ✅ READY FOR PHASE 6
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
