# Workflow 01 — DNA Analysis (Sections 00-02)

## Mục đích
Thiết lập nền tảng phân tích: xác định project, niche, audience và content system.

## Input cần có
- URL kênh / URL video
- Số lượng video phân tích
- Target use case

## Các bước thực hiện

### Step 1 — Điền Section 00 (Project Info)
Xác nhận với user:
- Tên project (để đặt tên thư mục output)
- Analysis type (single / multi / channel-wide)
- Target use (Remotion / Images / Branding / all)

### Step 2 — Thu thập thông tin kênh (Section 01)
Nếu có URL: browse hoặc read_url_content để lấy:
- Tên kênh, số subscriber, about page
- Playlist/video titles → infer niche và sub-niches
- Comment section tone → infer audience pain points

Nếu chỉ có video reference:
- Analyze script/text content → infer niche
- Analyze visual style → infer positioning

### Step 3 — Phân tích Content System (Section 02)
Watch hoặc read transcript → map structure:
- Identify opening hook type
- Identify body pattern (list? story? contrast?)
- Identify closing pattern (CTA? identity claim? question?)
- Extract recurring video templates

## Output cần có

```
═══ GATE 01 PASSED ═══
Phase: DNA Analysis
Deliverables:
- Section 00 filled
- Section 01 filled (confidence marked)
- Section 02 filled (confidence marked)
Status: ✅ READY FOR WORKFLOW 02 — VIDEO LOG
════════════════════════
```

## Risks nếu bỏ qua
- Library sẽ không có audience context → agent không thể generate on-brand content
- Niche misidentification → sai tone/color/motion choices
