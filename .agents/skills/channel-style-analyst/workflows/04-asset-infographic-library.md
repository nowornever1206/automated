# Workflow 04 — Asset + Infographic Library (Sections 07-09)

## Mục đích
Phân loại và catalog tất cả assets được tái sử dụng.
Output là một library có thể look up và reuse ngay.

## Section 07 — Scene Archetypes

### Cách identify archetypes
1. Từ Video Log, list tất cả scene types đã thấy
2. Group các scenes tương tự → 1 archetype
3. Name archetype theo chức năng, không theo content
4. Điền template cho mỗi archetype

### Naming Convention
```
SA-[N] [FunctionName]
SA-01 WordByWord Hook
SA-02 ScalePunch Impact
SA-03 BlurReveal Stack
SA-04 Split Screen Contrast
SA-05 Badge Flowchart
SA-06 Icon + Stat
SA-07 Bullet List
```

### Template cho mỗi archetype
```
Scene ID: SA-[N]
Scene Name: [FunctionName]
Role: [what this scene does in the video structure]
Typical Duration: [seconds] ([frames at 30fps])
Typical Focal Point: [center / left / right / full-width]
Typical Text Role: [primary / supporting / minimal]
Typical Support Visual: [none / icon / chart / image]
Typical Motion Intensity: Low / Medium / High / Explosive
Transition In: [fade / cut / wipe]
Transition Out: [fade / cut / wipe]
Reusable Purpose: [when to use this archetype]
Confidence: High / Medium / Low
```

## Section 08 — Asset Library

### 8 Categories
```
A = Text (animation atoms: BlurReveal, ScalePunch, etc.)
B = Shape (rectangles, lines, dividers, borders)
C = Icon (SVG icons, pictograms, symbols)
D = Chart (bar, counter, progress, timeline)
E = Infographic (flowchart, comparison, list visual)
F = Background (solid, gradient, texture, pattern)
G = Branding (logo, wordmark, color system, outro)
H = FX / Texture (grain, vignette, glow, bokeh)
```

### Asset ID Format
```
[Category Letter][Type Number] — [Name]
TA-01 BlurReveal
SHA-01 BorderedBox
IA-01 PersonIcon
CA-01 AnimatedCounter
FX-01 FilmGrain
```

### Điền cho mỗi asset
```
Asset ID: [ID]
Name: [descriptive name]
Category: [A-H]
Description: [1-2 sentences — what it looks like]
Use Case: [when to use]
Motion Notes: [specific animation behavior]
Reusable: Yes / No
Confidence: High / Medium / Low
```

## Section 09 — Infographic + Chart System

### Recurring Infographic Identification
Từ Video Log, identify visual structures used to explain:
- Comparisons → Split Screen layout
- Processes → Badge Flowchart
- Lists → Bullet List or Stack
- Stats → Icon + Counter
- Timelines → Sequential reveal

### For each type
```
Name: [descriptive]
Use Case: [when to use]
Layout Logic: [how elements are positioned]
Text Logic: [how text is structured within]
Motion Logic: [how elements animate in]
Highlight Logic: [how to emphasize key element]
Reusability: High / Medium / Low
```

## Output

```
═══ GATE 04 PASSED ═══
Phase: Asset + Infographic Library
Deliverables:
- Section 07: ≥3 Scene Archetypes documented
- Section 08: ≥10 Assets cataloged across ≥4 categories
- Section 09: ≥2 Infographic types + ≥1 Chart type
Status: ✅ READY FOR WORKFLOW 05 — PROMPTS + COMPONENTS
════════════════════════
```

## Risks nếu bỏ qua
- Agents reinvent assets từ đầu mỗi video → inconsistency
- No archetype library → scenes không có semantic identity
- Asset IDs missing → không thể reference trong prompt library
