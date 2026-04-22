# 🎬 Dark Needle — Automated Motion Graphics Engine

> **AI-Driven Video Production Pipeline** built on Remotion, React, and TypeScript.
> Every video passes through a mandatory 9-Phase workflow governed by a locked Constitution.

📖 **[Getting Started — Hướng dẫn chi tiết cho người mới](GETTING_STARTED.md)**

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    DARK NEEDLE ENGINE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─── CONSTITUTION.md ──────────────────────────────────────┐  │
│  │  §1. 7 Inviolable Rules                                  │  │
│  │  §2. 9-Phase Mandatory Pipeline                           │  │
│  │  §3. 28 AI Skills — Routing per Phase                     │  │
│  │  §4. Tier System 60/20/20 (LOCKED)                        │  │
│  │  §5. Component Registry (LOCKED)                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          │                                      │
│            ┌─────────────┼─────────────┐                        │
│            ▼             ▼             ▼                        │
│  ┌──────────────┐ ┌───────────┐ ┌──────────────┐              │
│  │   28 Skills   │ │  Remotion  │ │  Python Tools │              │
│  │  (.agents/)   │ │   (src/)   │ │   (tools/)    │              │
│  └──────────────┘ └───────────┘ └──────────────┘              │
│                          │                                      │
│            ┌─────────────┼─────────────┐                        │
│            ▼             ▼             ▼                        │
│  ┌──────────────┐ ┌───────────┐ ┌──────────────┐              │
│  │  10 Atoms     │ │ 7 Templs  │ │  6 Hooks      │              │
│  │  3 Charts     │ │           │ │  3 Components  │              │
│  └──────────────┘ └───────────┘ └──────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📋 Current System State (April 2026)

### Governance
- **Constitution**: `CONSTITUTION.md` — 10 sections, 7 inviolable rules
- **Pipeline**: 9-Phase mandatory workflow (Creative → Engineering → QA)
- **Tier System**: 60% CORE / 20% COMMON / 20% RARE — locked ratio
- **Modification Policy**: ADD-only — no editing/deleting existing components

### Tech Stack
| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Remotion | 4.0.448 |
| UI | React | 19.2.3 |
| Language | TypeScript | 5.9.3 |
| AI Tools | Python | 3.12+ |
| Orchestration | n8n workflows | — |

---

## 📁 Project Structure

```
.
├── CONSTITUTION.md              # 🔒 System governance (LOCKED)
├── architecture/
│   └── dark_needle_system.md    # System design document
├── references/
│   ├── build_guide_9phase.md    # Original 9-phase reference
│   ├── dna-tokens-quick.md      # Quick reference for DNA tokens
│   └── quality-comparison.md    # Quality benchmarks
│
├── src/                         # Remotion source code
│   ├── Root.tsx                 # 🔒 Composition registry
│   ├── motion/
│   │   ├── tokens.ts            # 🔒 DNA design tokens (colors, fonts, springs)
│   │   └── hooks.ts             # 🔒 Animation hooks (6 hooks + stagger)
│   ├── atoms/                   # 🔒 Reusable animation primitives
│   │   ├── ArcPath.tsx          # Animated SVG path connector
│   │   ├── CrossOut.tsx         # Strikethrough text effect
│   │   ├── PhaseLabel.tsx       # Badge/label component
│   │   ├── SpeechBubble.tsx     # Character dialogue bubble
│   │   ├── StackList.tsx        # Animated stacked list
│   │   ├── ParticleOverlay.tsx  # Ambient particles (fireflies, sparkles, etc.)
│   │   ├── CaptionOverlay.tsx   # Word-level subtitle overlay
│   │   ├── AnimeScene.tsx       # Cinematic multi-image crossfade
│   │   ├── StatReveal.tsx       # Animated number counter
│   │   ├── TerminalScene.tsx    # Code terminal typing effect
│   │   └── charts/             # Data visualization atoms
│   │       ├── BarChart.tsx
│   │       ├── LineChart.tsx
│   │       └── PieChart.tsx
│   ├── templates/               # 🔒 Scene layout patterns
│   │   ├── BigTextReveal.tsx    # Full-screen headline reveal
│   │   ├── CounterReveal.tsx    # Number counting reveal
│   │   ├── DarkBeat.tsx         # Rhythmic beat reveal
│   │   ├── ImpactWord.tsx       # Single word full-screen slam (RARE)
│   │   ├── KeywordCards.tsx     # Card cascade layout
│   │   ├── SequentialLines.tsx  # Line-by-line text reveal
│   │   └── TriedItAllList.tsx   # Animated checklist (RARE)
│   ├── components/              # 🔒 Character & icon components
│   │   ├── Icons.tsx
│   │   ├── StickFigure.tsx
│   │   └── ProFigure.tsx
│   │
│   ├── GlyphosateEdit.tsx       # Latest: Editorial fact-check video
│   ├── FlaticonPromo.tsx        # Promotional video composition
│   ├── FullScript/              # Full script video
│   ├── UltimateStudy/           # Study motivation series
│   ├── TheHook/                 # Hook sequence
│   ├── ThePromise/              # Promise section
│   ├── ReAttract/               # Re-attraction sequence
│   └── [... more compositions]
│
├── tools/                       # Python pipeline tools
│   ├── gemini_director.py       # AI director agent
│   ├── edge_audio_tool.py       # Edge TTS integration
│   ├── elevenlabs_audio_tool.py # ElevenLabs TTS integration
│   ├── code_generator.js        # AI code generation
│   ├── plan_processor.js        # Script → plan processor
│   ├── qa_validator.js          # QA validation
│   ├── run_pipeline.js          # Pipeline orchestrator
│   ├── e2e_test.js              # End-to-end testing
│   ├── structure_agent.js       # Structure analysis
│   └── n8n_master_workflow.json # n8n workflow definition
│
├── .agents/skills/              # 28 AI agent skills
│   ├── video-production-pipeline/  # 🔒 Core 9-phase orchestrator
│   │   ├── SKILL.md
│   │   ├── workflows/           # Phase 1-9 workflow files
│   │   └── references/          # Component selection guide
│   ├── remotion-best-practices/ # Remotion coding standards
│   ├── extracting-video-templates/ # Learn from video samples
│   ├── channel-style-analyst/   # YouTube channel analysis
│   ├── openclaw-video-toolkit/  # AI media generation
│   ├── brainstorming/           # Creative ideation
│   ├── ui-ux-pro-max/           # Design intelligence
│   ├── systematic-debugging/    # Debug methodology
│   ├── verification-before-completion/ # Ship verification
│   ├── self-generate-skills/    # Auto-create new skills
│   ├── self-patch-skills/       # Auto-repair broken skills
│   ├── writing-skills/          # Manual skill authoring (TDD)
│   └── [... 16 more skills]
│
└── public/icons/                # SVG icon assets
```

---

## 🔒 The Constitution — 7 Inviolable Rules

1. **Every video must complete all 9 Phases.** No exceptions.
2. **Tier ratio 60/20/20 is fixed.** Cannot be modified.
3. **ADD-only protocol.** No editing/deleting existing atoms, templates, or hooks.
4. **Root.tsx: add-only.** No removing existing composition entries.
5. **DNA tokens are locked.** Only new variants allowed, no core value changes.
6. **Every Phase requires a Gate Report.** No skipping gates.
7. **TOPIC FIRST.** Components chosen for RELEVANCE to content, never for novelty.

> **Unlock mechanism**: User must explicitly say "UNLOCK CONSTITUTION" to modify rules.

---

## 🎯 Tier System — 60/20/20

### CORE (60%) — Every scene, every video

| Element | Rule |
|---------|------|
| DNA Colors | `bg=#0A0A0C`, `white=#FFF`, `accent=#F5E500`, `label=#CC0000` |
| Typography | ALL_CAPS, Impact/Montserrat Black, letterSpacing ≥ 2px |
| Glow | `drop-shadow` on icons + keywords |
| Film Grain | SVG overlay, 5-6% opacity, zIndex 998 |
| Camera Zoom | `scale(1→1.04)` over scene duration |
| Hard Cut | Fade-out 8f → Fade-in 8f |
| Transitions | `useFadeIn` + `useSlideIn` |

### COMMON (20%) — AI selects based on script content

**Templates**: `BigTextReveal`, `KeywordCards`, `SequentialLines`, `DarkBeat`, `CounterReveal`
**Atoms**: `ArcPath`, `PhaseLabel`, `SpeechBubble`, `StackList`, `CrossOut`, `ParticleOverlay`, `CaptionOverlay`, `StatReveal`, `BarChart`, `LineChart`, `PieChart`
**Hooks**: `useSnapIn`, `useScalePunch`, `useSelfDraw`, `useIdleOscillate`

### RARE (20%) — Max 2 per video, Hook or Climax only

**Templates**: `ImpactWord`, `TriedItAllList`
**Atoms**: `AnimeScene`, `TerminalScene`
**Effects**: `scale_punch 1.5→1`, `blur_reveal`, `sparkles/mist/lightRays`

---

## 🔄 9-Phase Pipeline

```
Phase 1 → Role & Constraints ─────── Define video category
Phase 2 → Art Direction ⭐ ─────────── Visual system + component pre-selection
Phase 3 → Storyboard ────────────────── Scene list + component assignment
Phase 4 → Asset Inventory ⭐ ────────── Topic-relevance check on every asset
Phase 5 → SVG Generation ────────────── Create topic-matched assets
Phase 6 → Motion Primitives ─────────── Category-appropriate motion selection
Phase 7 → Component Architecture ────── Import validation (no extras)
Phase 8 → Code Generation ──────────── Must match Phase 3 plan exactly
Phase 9 → Assembly + QA ─────────────── Visual + Technical + Topic Match (/24)
```

### Video Categories (Phase 1)

| Category | Component Style |
|----------|----------------|
| `PSYCHOLOGY` | StickFigure, SpeechBubble, CrossOut |
| `BUSINESS` | Charts, StatReveal, KeywordCards |
| `TECHNOLOGY` | TerminalScene, LineChart, SequentialLines |
| `EDUCATION` | PhaseLabel, ArcPath, StackList, CaptionOverlay |
| `PRODUCT` | StatReveal, BarChart, ParticleOverlay |
| `MOTIVATION` | BigTextReveal, ImpactWord, AnimeScene |
| `FINANCE` | BarChart, LineChart, PieChart, CounterReveal |
| `NARRATIVE` | AnimeScene, CaptionOverlay, SpeechBubble |

---

## 🛠️ 28 AI Skills

### Video Production (6)
| Skill | Purpose | Pipeline Phase |
|-------|---------|---------------|
| `video-production-pipeline` | 9-phase orchestrator | ALL |
| `remotion-best-practices` | Remotion coding standards | 6, 7 |
| `extracting-video-templates` | Learn from video samples | Outside |
| `channel-style-analyst` | YouTube channel analysis | 1, 4 |
| `manim-video` | Math/logic explainers | Outside |
| `openclaw-video-toolkit` | AI voiceover, image, music | 5 |

### Development (8)
| Skill | Purpose | Pipeline Phase |
|-------|---------|---------------|
| `writing-plans` | Plan creation | 3 |
| `executing-plans` | Plan execution | 8 |
| `writing-skills` | Manual skill authoring | Outside |
| `self-generate-skills` | Auto-create skills | Outside |
| `self-patch-skills` | Auto-repair skills | Outside |
| `test-driven-development` | TDD workflow | 8 |
| `systematic-debugging` | Debug methodology | 9 |
| `verification-before-completion` | Ship verification | 9 |

### AI & Design (6)
| Skill | Purpose |
|-------|---------|
| `brainstorming` | Creative ideation (Phase 2) |
| `prompt-engineering-patterns` | LLM optimization |
| `using-superpowers` | Skill discovery |
| `ui-ux-pro-max` | Design intelligence (Phase 2) |
| `frontend-design` | Frontend principles |
| `api-design-principles` | API design |

### Git, Review & Ops (8)
| Skill | Purpose |
|-------|---------|
| `using-git-worktrees` | Isolated branches |
| `finishing-a-development-branch` | Merge/PR/cleanup |
| `requesting-code-review` | Request review |
| `receiving-code-review` | Process feedback |
| `dispatching-parallel-agents` | Parallel execution |
| `subagent-driven-development` | Subagent orchestration |
| `security-auditor` | DevSecOps audit |
| `long-term-memory-curator` | Knowledge persistence |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Open Remotion Studio (local preview)
npm run dev

# Render a specific composition
npx remotion render GlyphosateEdit --output=out/GlyphosateEdit.mp4
npx remotion render FlaticonPromo --output=out/FlaticonPromo.mp4

# List all compositions
npx remotion compositions

# Render a test frame
npx remotion still GlyphosateEdit --frame=350 --output=test.png
```

---

## 📊 Component Inventory

| Category | Count | Status |
|----------|-------|--------|
| Atoms | 10 + 3 charts = 13 | 🔒 LOCKED |
| Templates | 7 | 🔒 LOCKED |
| Hooks | 6 + stagger | 🔒 LOCKED |
| Components | 3 (Icons, StickFigure, ProFigure) | 🔒 LOCKED |
| Compositions | 14 registered in Root.tsx | ✅ Active |
| Skills | 28 | ✅ Active |
| Tools | 10 (Python + JS) | ✅ Active |

---

## 📜 Version History

| Date | Milestone |
|------|-----------|
| 2026-04-22 | Constitution v1.0 — System fully industrialized |
| 2026-04-22 | 9-Phase workflows rewritten with topic-first selection |
| 2026-04-22 | Component Selection Guide created |
| 2026-04-22 | GlyphosateEdit — Editorial fact-check video rendered |
| 2026-04-20 | OpenMontage integration — 6 new atoms, 3 charts added |
| 2026-04-19 | FlaticonPromo — First commercial composition |
| 2026-04-15 | UltimateStudy — Full motivation video series |

---

## 📄 License

UNLICENSED — Private project.
