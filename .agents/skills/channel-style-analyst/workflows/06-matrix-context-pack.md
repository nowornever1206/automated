# Workflow 06 — Recurrence Matrix + Final Context Pack (Sections 13-14)

## Mục đích
Kết thúc analysis bằng 2 deliverables quan trọng nhất:
1. Matrix xác định pattern nào là Core vs Optional
2. Context pack để inject vào agent bất kỳ

---

## Section 13 — Recurrence Matrix

### Cách điền matrix

**Step 1**: List tất cả patterns đã phát hiện từ sections 03-09

**Step 2**: Với mỗi pattern, check presence trong từng video:
```
✅ = Present (rõ ràng, có thể confirm)
❌ = Absent
~ = Unclear / ambiguous
```

**Step 3**: Classify theo rule:
```
Core: ✅ trong ≥ 3/3 videos → LOCKED — không được thay đổi
Strong recurring: ✅ trong ≥ 2/3 → Nên giữ, có thể modify
Optional: ✅ trong 1/3 → Có thể dùng hoặc bỏ
Rare: Chỉ thấy 1 lần, không thành pattern
Outlier: Xuất hiện nhưng trái với pattern chung
```

**Step 4**: Với Core patterns → copy vào Section 14 DO-NOT-BREAK RULES

### Matrix template

```markdown
| Pattern / Component | Video 1 | Video 2 | Video 3 | Classification |
|--------------------|---------|---------|---------|----------------|
| [pattern name] | ✅/❌ | ✅/❌ | ✅/❌ | Core / Strong / Optional / Rare |
```

### Patterns cần check (minimum)

Visual:
- [ ] Background color
- [ ] Aspect ratio
- [ ] Negative space > 50%
- [ ] Centered layout
- [ ] Padding range

Typography:
- [ ] Font family
- [ ] ALL CAPS
- [ ] Weight 900
- [ ] Color system (yellow/red/white)
- [ ] Glow effects on emphasis

Motion:
- [ ] BlurReveal entry
- [ ] ScalePunch impact
- [ ] WordByWord reveal
- [ ] Ken Burns zoom
- [ ] Cross-fade transition
- [ ] FilmGrain overlay
- [ ] Vignette overlay

Scene:
- [ ] Hook archetype
- [ ] Impact archetype
- [ ] List/Stack archetype
- [ ] Split screen archetype
- [ ] Badge flowchart

---

## Section 14 — Final Agent Context Pack

(Giữ nguyên cấu trúc đã định nghĩa)

---

## Section 15 — Asset Sufficiency Audit (MANDATORY)

Phải trả lời trung thực về mức độ sẵn có của tư liệu:
1. Đủ để build component library? (YES / PARTIAL / NO)
2. Đủ để infer repeatable rules? (YES / PARTIAL / NO)
3. Đánh giá từng system (Typography, Color, Motion, etc.) là Sufficient, Partial, hay Insufficient.
4. Giải thích lý do nếu Partial/Insufficient (ví dụ: thiếu video dài, thiếu scene CTA, v.v.)

## Section 16 — Replication Feasibility Report (MANDATORY)

1. Level: HIGH / MEDIUM / LOW / VERY LOW.
2. Replicable reliably: Liệt kê những gì chắc chắn clone được.
3. Not replicable yet: Những gì còn mơ hồ (exact motion curves, plugins, v.v.)
4. Needs for higher fidelity: Cần thêm bao nhiêu video? Loại video nào?

---

## 📊 DIAGNOSTIC BLOCK (BẮT BUỘC Ở CUỐI RESPONSE)

```
FRAMEWORK COMPLETENESS:
- Overall completion: __%
- Sections fully grounded: __
- Sections partially grounded: __
- Sections still weak: __

ASSET SUFFICIENCY:
- Enough for provisional asset library? Yes / Partial / No
- Enough for final asset library? Yes / Partial / No

REPLICATION FEASIBILITY:
- Overall level: High / Medium / Low / Very Low

WHAT CAN BE REPLICATED NOW:
- ...

WHAT CANNOT BE REPLICATED YET:
- ...

WHAT THE USER SHOULD PROVIDE NEXT TO IMPROVE ACCURACY:
- ...
```

## Output — FINAL

```
═══ ANALYSIS COMPLETE ═══
(Thông báo hoàn tất với đầy đủ các nhãn trạng thái trung thực: Provisional / Partial / Full)
══════════════════════════
```
