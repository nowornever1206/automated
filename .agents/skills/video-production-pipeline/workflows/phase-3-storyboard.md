# Phase 3 — Story & Timeline Structure

## Mục đích
Chuyển đổi kịch bản text thành storyboard có cấu trúc với timeline chính xác đến từng frame.
**Mỗi scene phải chỉ định component/template DỰA TRÊN nội dung scene, KHÔNG phải random.**

## Input
- Script/Kịch bản nội dung
- Gate 2 Report (Visual System + Component Pre-Selection)
- Gate 1 Report (Category, Duration target)

## Skill hỗ trợ
- `writing-plans` (BẮT BUỘC) — cấu trúc timeline logic

## Quy trình

### Bước 1: Phân đoạn Kịch bản
Chia script thành các đơn vị nhỏ nhất:
- **Section**: Một ý lớn (ví dụ: "Trends Are Not The Truth")
- **Scene**: Một khoảnh khắc thị giác (ví dụ: Title card, Flowchart, Punch line)
- **Beat**: Một hành động animation đơn lẻ (ví dụ: chữ xuất hiện, line vẽ)

### Bước 2: Scene List + Component Assignment

> **⚠️ CRITICAL — Chọn component dựa trên MESSAGE của scene, KHÔNG phải dựa trên sở thích.**
> **Tham khảo `references/component-selection-guide.md` cho mỗi quyết định.**

Output format BẮT BUỘC:

```
SCENE LIST:
┌────┬──────────────────┬─────────────────────┬──────────┬────────────────────────┬──────────────────┬──────┐
│ #  │ Scene Name       │ Visual Idea         │ Duration │ On-screen Text         │ Component/Atom   │ Tier │
├────┼──────────────────┼─────────────────────┼──────────┼────────────────────────┼──────────────────┼──────┤
│ S1 │ Hook             │ Text slam giữa      │ 3s/90f   │ "MỆT MỎI TÌM ICON?"   │ BigTextReveal    │ CORE │
│ S2 │ Pain Points      │ List bị gạch đỏ     │ 8s/240f  │ "5 vấn đề"             │ StackList+CrossOut│ COM  │
│ S3 │ Solution Reveal  │ Logo slam + glow    │ 4s/120f  │ "FLATICON PREMIUM"     │ ImpactWord       │ RARE │
│ S4 │ Stats Counter    │ Number đếm          │ 5s/150f  │ "18.1M+"               │ StatReveal       │ COM  │
│ ...│ ...              │ ...                 │ ...      │ ...                    │ ...              │ ...  │
└────┴──────────────────┴─────────────────────┴──────────┴────────────────────────┴──────────────────┴──────┘
```

**Quy tắc chọn Component:**
```
1. Đọc MESSAGE → Tra bảng MESSAGE → COMPONENT trong selection guide
2. Kiểm tra: Component có trong COMMON pool (Phase 2) không?
3. Nếu RARE → chỉ dùng ở Scene 1 (hook) hoặc Scene 6-7 (climax)
4. Nếu có 2+ options → chọn cái đơn giản hơn nhưng ĐÚNG hơn
5. Hỏi: "Bỏ component này, scene mất ý nghĩa không?" → Nếu KHÔNG → bỏ đi
```

### Bước 3: Component Harmony Check

> **KHÔNG ưu tiên component mới. ƯU TIÊN component ĐÚNG CHỦ ĐỀ.**

```
COMPONENT USAGE MAP:
┌──────────────────┬───────────┬───────────────────────────────────┐
│ Component        │ Count     │ Lý do chọn (PHẢI giải thích)     │
├──────────────────┼───────────┼───────────────────────────────────┤
│ BigTextReveal    │ 2         │ Hook + CTA → cần text impact      │
│ StackList        │ 1         │ Pain points → list vấn đề          │
│ CrossOut         │ 1         │ Gạch bỏ vấn đề → empathy           │
│ StatReveal       │ 1         │ Số liệu 18.1M → cần counter       │
│ BarChart         │ 1         │ So sánh giá → bar chart trực quan  │
│ ImpactWord       │ 1 (RARE)  │ Climax reveal → cần full-screen    │
│ ParticleOverlay  │ 2         │ CTA ambient → cần warm atmosphere  │
│ KeywordCards     │ 1         │ Features list → cards cascade      │
└──────────────────┴───────────┴───────────────────────────────────┘

HARMONY CHECK:
- ✅ Không component nào dùng > 3 lần liên tiếp
- ✅ RARE count = 1 (≤ 2)
- ✅ Tất cả đều giải thích được lý do
- ✅ Không component nào trong danh sách AVOIDED (Phase 2)
- ✅ Phong cách đồng nhất theo Category [X]
```

### Bước 4: Visual Escalation Check
Kiểm tra quy tắc: "Visuals should escalate in complexity"
- Scene đầu: đơn giản (text only / BigTextReveal)
- Scene giữa: trung bình (atoms + layouts)
- Scene cuối: phức tạp (charts + particles + CTA)

Nếu không thỏa mãn → sắp xếp lại.

### Bước 5: Timeline Math
```javascript
const D = [90, 240, 120, 150, ...]; // frames per scene
const T = [];
let acc = 0;
for (const d of D) { T.push(acc); acc += d; }
const TOTAL = D.reduce((a, b) => a + b, 0);
console.log(`Total: ${TOTAL} frames = ${TOTAL / 30} seconds`);
```

### Bước 6: Parts Decision
Nếu video > 90 giây:
- Chia thành 2+ Parts
- Xác định break point tự nhiên
- Thiết kế Transition Bridge scene

## ⛔ CHECKPOINT — MANDATORY STOP
> **DỪNG LẠI ĐÂY.** Trình bày Storyboard + Component Assignment cho user.
> Hỏi: **"Bạn xác nhận Phase 3? Storyboard, component assignment, và timeline có OK không?"**
> **TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase 4. CHỜ user xác nhận.**

## Output — GATE 3 REPORT
```
═══ GATE 3 PASSED ═══
Phase: Story & Timeline Structure
Deliverables:
- Total Scenes: [N]
- Total Frames: [N] = [N] seconds
- Parts: [N] compositions
- D Array: [...]
- Component Assignment: ✅ Every scene has justified component
- Harmony Check: ✅ No unjustified usage, no AVOIDED components
- Visual Escalation: ✅ Simple → Medium → Complex
- Tier Compliance:
  CORE elements/scene: [min-max]
  COMMON scenes: [N]% (target ≥ 40%)
  RARE count: [N] (target ≤ 2)
Status: ✅ READY FOR PHASE 4
════════════════════════
```

> ⛔ **AI DỪNG Ở ĐÂY. KHÔNG VIẾT THÊM GÌ. CHỜ USER TRẢ LỜI.**
