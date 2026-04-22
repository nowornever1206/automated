# Workflow 02 — Video Log (Section 03)

## Mục đích
Phân tích từng video một cách chi tiết và có cấu trúc.
Đây là section quan trọng nhất — càng chi tiết càng tốt.

## Input cần có
- Video frames (extracted bởi `extracting-video-templates` skill)
- Hoặc: direct video file / URL

## Quy tắc phân tích

### Nếu có frames
Xem từng frame và map:
1. Background color → confirm/deny Section 04 assumptions
2. Font detection → confirm/deny Section 05 assumptions
3. Motion type → infer từ sequence of frames
4. Icon style → add to Section 08C
5. Layout pattern → classify as Scene Archetype

### Nếu không có frames
Dùng script/transcript để infer:
- Hook type từ câu mở đầu
- Structure từ chuỗi ideas
- Motion intensity từ pacing của script

## Format điền cho mỗi video

```markdown
## Video [N]

Video ID: VID-[N]
Title: [exact title]
URL: [url nếu có]
Core Topic: [1 sentence]
Hook Strategy: [reframe / paradox / number / question / statement]

Structure Summary:
- [0-5s]: Hook — [description]
- [5-20s]: Setup — [description]
- [20-40s]: Evidence — [description]
- [40-60s]: Truth — [description]
- [60-end]: Close — [description]

Main Visual Traits:
- [trait 1]
- [trait 2]
- [trait 3]

Main Motion Traits:
- Entry: [type]
- Text: [atoms used]
- Transitions: [type]

Typography Notes:
- Font: [detected/inferred]
- Sizes: [approximate]
- Colors used: [list]

Chart/Infographic Notes:
- [none / description]

Key Assets Found:
- [asset list]

Repeated Signatures: (so với videos đã phân tích trước)
- [pattern shared with other videos]

New Discoveries: (chỉ xuất hiện trong video này)
- [unique element]

Confidence: High / Medium / Low
```

## Sau khi phân tích tất cả videos

So sánh:
- Liệt kê patterns xuất hiện trong ≥ 2 videos → Section 13 (Core/Strong)
- Liệt kê patterns chỉ xuất hiện 1 lần → Section 13 (Optional/Rare)
- Lock visual system dựa trên patterns confirmed ≥ 2/3

## Output

```
═══ GATE 02 PASSED ═══
Phase: Video Log
Deliverables:
- [N] video entries filled
- Repeated patterns identified
- Unique elements flagged
Status: ✅ READY FOR WORKFLOW 03 — VISUAL/MOTION SYSTEM
════════════════════════
```
