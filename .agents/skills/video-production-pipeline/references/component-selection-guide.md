# Component Selection Guide — ĐÚNG CHỦ ĐỀ LÀ TRÊN HẾT

> **NGUYÊN TẮC #1: Chọn component vì nó PHÙ HỢP chủ đề, KHÔNG phải vì nó mới.**
> Một `CrossOut` cũ dùng đúng chỗ sẽ LUÔN tốt hơn một `ParticleOverlay` mới dùng sai ngữ cảnh.

---

## Quy trình chọn Component cho mỗi Scene

```
BƯỚC 1: Đọc nội dung scene → Xác định MESSAGE (thông điệp chính)
BƯỚC 2: Xác định EMOTION (cảm xúc scene truyền tải)
BƯỚC 3: Tra bảng MESSAGE → COMPONENT bên dưới
BƯỚC 4: Cross-check với TIER (CORE/COMMON/RARE)
BƯỚC 5: Nếu có 2+ options → chọn cái PHÙ HỢP CHỦ ĐỀ nhất
```

---

## Bảng MESSAGE → COMPONENT

### Khi scene cần GIỚI THIỆU khái niệm

| Message | Component phù hợp | Tier | Lý do |
|---------|-------------------|------|-------|
| Tiêu đề / Tên khái niệm | `BigTextReveal` | COMMON | Text lớn ở giữa, tập trung chú ý |
| Số liệu / Thống kê | `StatReveal` hoặc `CounterReveal` | COMMON | Counter đếm → ấn tượng mạnh |
| Danh sách features | `KeywordCards` | COMMON | Cards cascade → dễ đọc |
| So sánh Before/After | `CrossOut` + `SpeechBubble` | COMMON | Gạch bỏ sai → hiện đúng |
| Quy trình / Steps | `PhaseLabel` + `ArcPath` | COMMON | Badge + đường nối → flowchart |

### Khi scene cần TẠO CẢM XÚC

| Message | Component phù hợp | Tier | Lý do |
|---------|-------------------|------|-------|
| Sốc / Gây chú ý (hook) | `ImpactWord` | RARE | Full-screen slam → pattern interrupt |
| Nỗi đau / Vấn đề | `StackList` + `CrossOut` | COMMON | List vấn đề bị gạch → empathy |
| Hy vọng / Giải pháp | `ParticleOverlay(fireflies)` | COMMON | Ánh sáng ấm → positive |
| Climax / Khoảnh khắc wow | `AnimeScene` | RARE | Cinematic crossfade → epic |
| Kết thúc / CTA | `BigTextReveal` + particles | COMMON | Text mạnh + ambient → memorable |

### Khi scene cần TRÌNH BÀY DỮ LIỆU

| Message | Component phù hợp | Tier | Lý do |
|---------|-------------------|------|-------|
| So sánh số lượng | `BarChart` | COMMON | Bar chart trực quan nhất cho so sánh |
| Trend / Xu hướng | `LineChart` | COMMON | Line chart cho time series |
| Tỷ lệ / Phân bổ | `PieChart` | COMMON | Pie/donut cho proportions |
| Counter / Milestone | `StatReveal` | COMMON | Number animation → impact |
| Pricing / Cost | `BarChart` + `StatReveal` | COMMON | Bars cho so sánh giá |

### Khi scene cần TECHNICAL / CODE

| Message | Component phù hợp | Tier | Lý do |
|---------|-------------------|------|-------|
| Code demo | `TerminalScene` | RARE | Terminal typing → tech credibility |
| Bước thực hiện | `SequentialLines` | COMMON | Line-by-line reveal → clarity |
| Công thức / Formula | `DarkBeat` | COMMON | Rhythmic reveal → memorable |

### Khi scene cần NHÂN VẬT

| Message | Component phù hợp | Tier | Lý do |
|---------|-------------------|------|-------|
| 1 nhân vật + concept | `StickFigure`/`ProFigure` + `SpeechBubble` | COMMON | Character giải thích |
| 2 nhân vật đối lập | `StickFigure` × 2 + `ArcPath` arrows | COMMON | Dual character |
| Đám đông / Nhóm | `StickFigure` × N (scaled small) | COMMON | Multi character |

---

## Bảng CHỦ ĐỀ VIDEO → ATOMS ƯU TIÊN

> **Đây là gợi ý, KHÔNG phải bắt buộc. Luôn ưu tiên MESSAGE của scene cụ thể.**

| Chủ đề video | Atoms phù hợp nhất | Atoms TRÁNH |
|--------------|--------------------| ------------|
| **Psychology / Self-help** | `StickFigure`, `CrossOut`, `SpeechBubble`, `PhaseLabel`, `ArcPath` | `TerminalScene`, `BarChart` |
| **Business / Marketing** | `BarChart`, `StatReveal`, `KeywordCards`, `PieChart` | `TerminalScene`, `AnimeScene` |
| **Technology / Code** | `TerminalScene`, `LineChart`, `SequentialLines` | `SpeechBubble`, `ParticleOverlay(petals)` |
| **Education / Explainer** | `StatReveal`, `PhaseLabel`, `ArcPath`, `StackList`, `CaptionOverlay` | `ImpactWord` (quá aggressive) |
| **Product Promo** | `StatReveal`, `BarChart`, `ParticleOverlay`, `KeywordCards` | `TerminalScene` |
| **Motivation / Inspiration** | `BigTextReveal`, `ParticleOverlay(fireflies)`, `AnimeScene`, `ImpactWord` | `BarChart`, `PieChart` |
| **Finance / Data** | `BarChart`, `LineChart`, `PieChart`, `StatReveal`, `CounterReveal` | `AnimeScene`, `SpeechBubble` |
| **Storytelling / Narrative** | `AnimeScene`, `CaptionOverlay`, `ParticleOverlay`, `SpeechBubble` | `BarChart`, `TerminalScene` |

---

## ⛔ ANTI-PATTERNS — TUYỆT ĐỐI KHÔNG LÀM

```
❌ Dùng ParticleOverlay cho MỌI scene → Noise, mất focus
❌ Dùng AnimeScene khi không có hình ảnh → Lãng phí
❌ Dùng TerminalScene trong video tâm lý → Lạc tông
❌ Dùng BarChart trong video motivation → Phá mood
❌ Dùng ImpactWord > 2 lần/video → Mất hiệu ứng sốc
❌ Chọn component vì mới → Vi phạm nguyên tắc #1
❌ Chèn chart khi không có data → Vô nghĩa
❌ Dùng CaptionOverlay khi không có audio → Confusion
```

---

## ✅ BEST PRACTICES

```
✅ Mỗi scene: hỏi "Component này có GIÚP truyền tải message không?"
✅ Nếu text_only đủ rồi → DÙNG text_only. Đừng thêm thứ không cần.
✅ Component đơn giản + đúng chỗ > Component phức tạp + sai chỗ
✅ Đa dạng là tốt, nhưng THỐNG NHẤT PHONG CÁCH là quan trọng hơn
✅ Kiểm tra: "Nếu bỏ component này, scene có mất ý nghĩa không?"
   → Nếu KHÔNG → component đó là thừa, bỏ đi
```
