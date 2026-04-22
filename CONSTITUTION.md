# 🔒 DARK NEEDLE — CONSTITUTION
# ══════════════════════════════════════════════════════════════
# FILE NÀY LÀ LUẬT TUYỆT ĐỐI CỦA HỆ THỐNG.
# KHÔNG ĐƯỢC SỬA NỘI DUNG FILE NÀY TRỪ KHI USER XÁC NHẬN "UNLOCK CONSTITUTION".
# MỌI VIDEO PHẢI TUÂN THỦ 100% NỘI DUNG TRONG ĐÂY.
# ══════════════════════════════════════════════════════════════

---

## §1. LUẬT BẤT KHẢ XÂM PHẠM

1. **MỌI video phải đi qua đầy đủ 9 Phases.** Không ngoại lệ.
2. **Hệ thống Tier 60/20/20 là cố định.** Không sửa tỷ lệ.
3. **Chỉ được ADD template mới.** Không sửa/xóa template, atom, hook đã có.
4. **Root.tsx chỉ được thêm Composition mới.** Không sửa/xóa entry cũ.
5. **DNA tokens (colors, fonts, springs) là khóa cứng.** Chỉ thêm variant, không sửa core.
6. **Mỗi Phase phải có Gate Report.** Không bỏ qua Gate.
7. **ĐÚNG CHỦ ĐỀ trên hết.** Component được chọn vì PHÙ HỢP nội dung, KHÔNG phải vì mới. Tham khảo `references/component-selection-guide.md`.
8. **DỪNG SAU MỖI PHASE.** AI PHẢI xuất Gate Report rồi DỪNG LẠI chờ user xác nhận. TUYỆT ĐỐI KHÔNG tự động chuyển sang Phase tiếp theo. Nếu user nói "render video" hoặc "làm nhanh" → vẫn phải dừng sau mỗi Phase.


---

## §2. PIPELINE 9-PHASE — LUẬT CỐT LÕI

```
┌─────────────────────────────────────────────────────────────────┐
│  MỌI VIDEO BẮT BUỘC ĐI QUA 9 PHASES TUẦN TỰ                  │
│                                                                 │
│  ┌─── CREATIVE BLOCK (Phase 1-6) ───────────────────────────┐  │
│  │                                                           │  │
│  │  Phase 1 ─► Role & Constraints                           │  │
│  │      │     Skills: —                                      │  │
│  │      ▼                                                    │  │
│  │  Phase 2 ─► Art Direction & Visual System      ⭐ CRITICAL│  │
│  │      │     Skills: brainstorming, ui-ux-pro-max           │  │
│  │      ▼                                                    │  │
│  │  Phase 3 ─► Story & Timeline Structure                    │  │
│  │      │     Skills: writing-plans                          │  │
│  │      ▼                                                    │  │
│  │  Phase 4 ─► Asset Inventory                    ⭐ CRITICAL│  │
│  │      │     Skills: channel-style-analyst                  │  │
│  │      ▼                                                    │  │
│  │  Phase 5 ─► SVG/Asset Generation                          │  │
│  │      │     Skills: openclaw-video-toolkit                 │  │
│  │      ▼                                                    │  │
│  │  Phase 6 ─► Motion Primitives Definition                  │  │
│  │            Skills: remotion-best-practices                │  │
│  └───────────────────────────────────────────────────────────┘  │
│                          │                                      │
│                          ▼                                      │
│  ┌─── ENGINEERING BLOCK (Phase 7-9) ────────────────────────┐  │
│  │                                                           │  │
│  │  Phase 7 ─► Component Architecture                        │  │
│  │      │     Skills: remotion-best-practices                │  │
│  │      ▼                                                    │  │
│  │  Phase 8 ─► Code Generation                               │  │
│  │      │     Skills: executing-plans, test-driven-development│  │
│  │      ▼                                                    │  │
│  │  Phase 9 ─► Assembly + QA + Render                        │  │
│  │            Skills: verification-before-completion,         │  │
│  │                    systematic-debugging                    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## §3. SKILL MAP — AI PHẢI DÙNG SKILL NÀO Ở PHASE NÀO

| Phase | Tên Phase | Skills BẮT BUỘC | Skills TÙY CHỌN | Gate Output |
|-------|-----------|-----------------|-----------------|-------------|
| 1 | Role & Constraints | — | `channel-style-analyst` | Xác nhận channel identity, duration, audience |
| 2 | Art Direction | `brainstorming` | `ui-ux-pro-max` | Visual system: palette, typography, layout rules |
| 3 | Storyboard | `writing-plans` | — | Scene list, D[] array, T[] array, visual escalation |
| 4 | Asset Inventory | — | `channel-style-analyst` | Asset checklist (icons, SVGs, audio) |
| 5 | Asset Generation | — | `openclaw-video-toolkit` | Created/located all assets |
| 6 | Motion Primitives | `remotion-best-practices` | — | Primitive map, diversity check, gap analysis |
| 7 | Architecture | `remotion-best-practices` | — | Component tree, atom → template mapping |
| 8 | Code Generation | `executing-plans` | `test-driven-development` | TSX files compile clean |
| 9 | Assembly + QA | `verification-before-completion` | `systematic-debugging` | QA score ≥ 14/16, render MP4 |

### 28 SKILLS — USE CASE MAP

#### 🎬 Video Production (6 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `video-production-pipeline` | Orchestrator — kích hoạt toàn bộ 9-phase | ALL |
| `remotion-best-practices` | Code animation, debug render, timing | 6, 7 |
| `extracting-video-templates` | Học template từ video mẫu (NGOÀI pipeline) | — |
| `channel-style-analyst` | Phân tích kênh YouTube → brand system | 1, 4 |
| `manim-video` | Video giải thích toán/logic (thay thế Remotion) | — |
| `openclaw-video-toolkit` | AI voiceover, image gen, music gen | 5 |

#### 🧠 AI & Prompts (3 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `brainstorming` | Ideation trước mọi creative decision | 2 |
| `prompt-engineering-patterns` | Tối ưu prompt cho AI agents | — |
| `using-superpowers` | Tìm và dùng skill phù hợp | ALL |

#### 🏗️ Development (8 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `writing-plans` | Lập kế hoạch thực hiện | 3 |
| `executing-plans` | Thực thi kế hoạch đã duyệt | 8 |
| `writing-skills` | Tạo/sửa skill | — |
| `self-generate-skills` | Auto-tạo skill từ pattern thành công | — |
| `self-patch-skills` | Auto-sửa skill bị lỗi | — |
| `test-driven-development` | TDD workflow | 8 |
| `systematic-debugging` | Debug methodology | 9 |
| `verification-before-completion` | Verify trước khi ship | 9 |

#### 🔄 Git & Review (4 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `using-git-worktrees` | Isolated feature branches | — |
| `finishing-a-development-branch` | Merge/PR/cleanup | — |
| `requesting-code-review` | Xin review | — |
| `receiving-code-review` | Xử lý feedback | — |

#### 🎨 Design (3 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `ui-ux-pro-max` | Color, font, chart, UX decisions | 2 |
| `frontend-design` | Frontend design principles | — |
| `api-design-principles` | API design | — |

#### 🔐 Security/Ops (2 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `security-auditor` | DevSecOps audit | — |
| `long-term-memory-curator` | Lưu knowledge dài hạn | — |

#### 🤖 Orchestration (2 skills)
| Skill | Khi nào dùng | Pipeline Phase |
|-------|-------------|----------------|
| `dispatching-parallel-agents` | Chạy tasks song song | — |
| `subagent-driven-development` | Subagent execution | — |

---

## §4. HỆ THỐNG TIER — 60/20/20 KHÓA CỨNG

> **Mọi video PHẢI tuân thủ tỷ lệ này. Không ngoại lệ.**

### CORE (60%) — Bắt buộc có trong MỌI scene

| Element | Rule |
|---------|------|
| **Colors** | Chỉ dùng DNA palette: `bg=#0A0A0C`, `white=#FFFFFF`, `accent=#F5E500`, `label=#CC0000` |
| **Typography** | ALL_CAPS, Impact/Montserrat Black, letterSpacing ≥ 2px |
| **Glow** | `drop-shadow(0 0 12px rgba(255,255,255,0.6))` trên icon + keyword |
| **Film Grain** | SVG `feTurbulence` overlay, opacity 5-6%, zIndex 998 |
| **Camera Zoom** | `scale(1) → scale(1.04)` over scene duration |
| **Hard Cut** | Fade-out 8f → Fade-in 8f giữa mọi scene |
| **Transitions** | `useFadeIn` + `useSlideIn` là transition mặc định |
| **Arrows** | Nối elements, chỉ hướng cause→effect |

### COMMON (20%) — AI chọn theo ngữ cảnh script

| Element | Pool |
|---------|------|
| **Templates** | `BigTextReveal`, `KeywordCards`, `SequentialLines`, `DarkBeat`, `CounterReveal` |
| **Atoms** | `ArcPath`, `PhaseLabel`, `SpeechBubble`, `StackList`, `CrossOut` |
| **New Atoms** | `ParticleOverlay`, `CaptionOverlay`, `StatReveal`, `BarChart`, `LineChart`, `PieChart` |
| **Motions** | `useSnapIn`, `useScalePunch`, `useSelfDraw`, `useIdleOscillate` |
| **Layouts** | `dual_character`, `flowchart`, `split_screen`, `environment_scene` |
| **Poses** | `arms_crossed`, `pointing`, `hugging`, `crouching` |

### RARE (20%) — Tối đa 1-2 lần/video, dùng tại climax hoặc hook

| Element | Rule |
|---------|------|
| **`ImpactWord`** | Chữ đơn chiếm full screen |
| **`TriedItAllList`** | Checklist animated |
| **`AnimeScene`** | Multi-image cinematic crossfade |
| **`TerminalScene`** | Code terminal typing |
| **Giant character** | Icon phóng to khổng lồ |
| **`scale_punch`** | 1.5→1 slam + glow burst |
| **`blur_reveal`** | blur(12→0px) + fade |
| **Particles** | `sparkles`, `mist`, `lightRays` (fireflies/petals là COMMON) |

### TIER ENFORCEMENT RULES

```
RULE 1: Mỗi scene PHẢI có ≥ 3 CORE elements
RULE 2: COMMON elements phải xuất hiện trong ≥ 40% scenes
RULE 3: RARE elements CHỈ xuất hiện tại:
        - Scene 1 (hook gây sốc) — tối đa 1 rare
        - Scene 6-7 (climax) — tối đa 1 rare
RULE 4: Không dùng > 2 rare effects trong cùng 1 video
RULE 5: Không lặp cùng 1 COMMON primitive > 3 lần liên tiếp
RULE 6: Phase 9 QA PHẢI verify tier compliance
```

---

## §5. COMPONENT REGISTRY — KHÓA CỨNG

### Atoms (LOCKED — chỉ ADD, không sửa/xóa)

```
LOCKED ATOMS:
├── ArcPath          ← Original
├── CrossOut         ← Original
├── PhaseLabel       ← Original
├── SpeechBubble     ← Original
├── StackList        ← Original
├── ParticleOverlay  ← OM-inspired
├── CaptionOverlay   ← OM-inspired
├── AnimeScene       ← OM-inspired
├── StatReveal       ← OM-inspired
├── TerminalScene    ← OM-inspired
├── BarChart         ← OM-inspired
├── LineChart        ← OM-inspired
└── PieChart         ← OM-inspired
```

### Templates (LOCKED — chỉ ADD, không sửa/xóa)

```
LOCKED TEMPLATES:
├── BigTextReveal
├── CounterReveal
├── DarkBeat
├── ImpactWord
├── KeywordCards
├── SequentialLines
└── TriedItAllList
```

### Motion Hooks (LOCKED — chỉ ADD, không sửa/xóa)

```
LOCKED HOOKS:
├── useFadeIn(delay, dur)
├── useSlideIn(dir, offset, delay, dur)
├── useSnapIn(delay, config)
├── useScalePunch(delay, dur)
├── useSelfDraw(len, delay, dur)
├── useIdleOscillate(amp, cycle, delay)
└── staggerDelay(index, stagger)
```

### Components (LOCKED — chỉ ADD, không sửa/xóa)

```
LOCKED COMPONENTS:
├── Icons.tsx
├── StickFigure.tsx
└── ProFigure.tsx
```

---

## §6. CÁCH ADD TEMPLATE MỚI (QUY TRÌNH DUY NHẤT ĐƯỢC PHÉP)

```
TEMPLATE ADDITION PROTOCOL:
1. Tạo file mới: src/templates/[NewTemplate].tsx
2. Dùng DNA tokens từ src/motion/tokens.ts
3. Dùng hooks từ src/motion/hooks.ts
4. Export từ src/templates/index.ts
5. Thêm vào TEMPLATE_NAMES array
6. Phân loại vào CORE / COMMON / RARE
7. Cập nhật CONSTITUTION.md §4 (mục tương ứng)
8. Test: npx remotion still [TestComposition] --frame=0
```

---

## §7. FILES KHÓA CỨNG

| File | Trạng thái | Cho phép |
|------|-----------|----------|
| `CONSTITUTION.md` | 🔒 LOCKED | Chỉ sửa khi user nói "UNLOCK CONSTITUTION" |
| `src/motion/tokens.ts` | 🔒 LOCKED | Chỉ ADD variant, không sửa core values |
| `src/motion/hooks.ts` | 🔒 LOCKED | Chỉ ADD hooks mới |
| `src/atoms/index.ts` | 🔒 LOCKED | Chỉ ADD export mới |
| `src/templates/index.ts` | 🔒 LOCKED | Chỉ ADD export + TEMPLATE_NAMES entry |
| `src/Root.tsx` | 🔒 LOCKED | Chỉ ADD Composition mới |
| `architecture/dark_needle_system.md` | 🔒 LOCKED | Reference only |
| Mọi file `*.tsx` đã có | 🔒 LOCKED | Không sửa logic có sẵn |

---

## §8. GATE SYSTEM — QA BẮT BUỘC

### Gate Format (mỗi Phase)
```
═══ GATE [N] PASSED ═══
Phase: [Tên Phase]
Tier Check: CORE [N]/8 | COMMON [N]/5 | RARE [N]/2
Deliverables:
- [Liệt kê output]
Status: ✅ READY FOR PHASE [N+1]
════════════════════════
```

### Final Gate 9 — Tier Compliance Check
```
═══ TIER COMPLIANCE ═══
CORE elements per scene: [min]/[avg]/[max] (target: ≥ 3)
COMMON coverage: [N]% scenes (target: ≥ 40%)
RARE count: [N] (target: ≤ 2)
RARE placement: Scene [N], [N] (target: Hook or Climax only)
Diversity score: [N] unique primitives (target: ≥ 5)
═══════════════════════
```

---

## §9. ERROR HANDLING

| Tình huống | Phản hồi |
|-----------|----------|
| User nói "bỏ qua phase" | "Bỏ qua Phase sáng tạo sẽ dẫn đến video generic. Đề xuất chạy ở chế độ rút gọn." |
| User nói "sửa template cũ" | "CONSTITUTION §5: Template đã LOCKED. Bạn có thể tạo template MỚI thay thế." |
| User nói "thay đổi tỷ lệ tier" | "CONSTITUTION §4: Tỷ lệ 60/20/20 đã khóa cứng. Cần UNLOCK CONSTITUTION trước." |
| User nói "xóa atom" | "CONSTITUTION §5: Atoms chỉ được ADD, không được xóa." |
| QA score < 14/16 | "BLOCK — Không render. Quay lại sửa và re-run QA." |
| Rare > 2 trong 1 video | "Vi phạm §4 RULE 4. Phải bỏ bớt rare effect." |

---

## §10. VERSION LOG

| Version | Date | Change |
|---------|------|--------|
| v1.0 | 2026-04-22 | Initial Constitution — locked 9-phase, 60/20/20, all components |

---

> **HIỆU LỰC:** File này có hiệu lực ngay khi được tạo.
> **GIẢI TRỪ:** Chỉ khi user nói **"UNLOCK CONSTITUTION"** thì mới được sửa nội dung.
> **PHẠM VI:** Áp dụng cho MỌI video production trong hệ thống Dark Needle.
