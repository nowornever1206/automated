# Workflow 05 — Prompts, Components, Production Workflow (Sections 10-12)

## Mục đích
Chuyển library thành reusable tools: prompt templates, component tree, production workflow.
Đây là output cuối cùng mà agents sẽ THỰC SỰ dùng.

## Section 10 — Prompt Library

### 9 Template Types (BẮT BUỘC điền tất cả)

#### 1. Style Prompt
Mô tả toàn bộ visual identity trong 3-5 sentences.
Dùng: Khi instruct image gen model, video gen model, hoặc code agent.

Cấu trúc:
```
[Background]. [Color palette usage]. [Typography specs]. [Motion identity].
[Special effects]. [What NOT to do].
```

#### 2. Motion Graphics Prompt
Dành riêng cho Remotion / HyperFrames / animation tools.
Phải include: entry atom, hold behavior, exit behavior, transition type.

Cấu trúc:
```
[Channel style] Remotion composition.
[Entry atom] for [use case] ([timing spec]).
[Impact atom] for [use case] ([timing spec]).
[Special atom] for [use case] ([timing spec]).
[Scene wrapper behavior]. [Transition spec].
[Global FX list].
```

#### 3. Chart Prompt
Cách generate charts/data visuals trong style của channel.
Nếu channel không dùng charts: ghi rõ "No traditional charts — use [alternative]".

#### 4. Infographic Prompt
Cách structure multi-element visual layouts.

#### 5. Title Prompt
Cách generate title cards / thumbnail-style visuals.

#### 6. Branding Prompt
Brand consistency rules cho all generated content.

#### 7. Upgrade / Refine Prompt
Checklist để upgrade existing content → channel style.
Format: numbered list of transformations.

#### 8. Voiceover Sync Prompt
Pacing và tone instructions cho TTS / voiceover.

#### 9. Asset Generation Prompt
Specs để generate icons, shapes, textures matching channel style.

### Quy tắc cho mỗi prompt
- Ngắn (< 200 words)
- Cụ thể (hex values, frame counts, atom names)
- Reusable (không hardcode content, chỉ hardcode style)
- Consistent với Section 05-06

---

## Section 11 — Production Workflow

### 7 Phases (adapt từ video-production-pipeline skill)

Cho mỗi phase, điền:
```
Phase N — [Name]
Purpose: [1 sentence]
Deliverables:
- [output 1]
- [output 2]
Risks if skipped:
- [consequence 1]
```

Phases chuẩn:
1. Art Direction → visual specs confirmed
2. Story / Timeline → scene breakdown
3. Asset Inventory → assets needed list
4. Motion Primitives → atom choices
5. Component Architecture → component tree
6. Scene Assembly → code / composition
7. Polish → brand/audio/QA

---

## Section 12 — Component Tree

### Format chuẩn (Remotion/React)

```
Root
├── SharedLayout
│   ├── Background (solid color or gradient)
│   ├── FilmGrain (FX-01)
│   └── Vignette (FX-02)
├── TextComponents
│   ├── [TA-01 BlurReveal]
│   ├── [TA-02 ScalePunch]
│   ├── [TA-03 WordByWord]
│   └── [TA-04 Counter]
├── MotionComponents
│   ├── [Scene wrapper (KenBurns)]
│   └── [StrikeThrough]
├── ChartComponents
│   └── [if applicable]
├── InfographicComponents
│   ├── [Badge]
│   └── [Bullet]
├── BrandComponents
│   └── [ColorTokens]
├── SceneComponents
│   ├── [SA-01 WordByWordHook]
│   ├── [SA-02 ScalePunchImpact]
│   ├── [SA-03 BlurRevealStack]
│   └── [SA-XX ...]
└── UtilityComponents
    ├── [Icon]
    ├── [Divider]
    └── [SplitLayout]
```

### Quy tắc đặt tên component
- TextAtom: tên của animation (BlurReveal, ScalePunch)
- SceneArchetype: tên theo function (WordByWordHook, SplitContrast)
- FX: tên descriptive (FilmGrain, Vignette, KenBurns)
- No generic names (Text, Box, Container, Wrapper)

## Output

```
═══ GATE 05 PASSED ═══
Phase: Prompts + Components + Workflow
Deliverables:
- Section 10: 9 prompt templates filled
- Section 11: 7-phase production workflow
- Section 12: Full component tree (≥4 levels)
Status: ✅ READY FOR WORKFLOW 06 — MATRIX + CONTEXT PACK
════════════════════════
```
