# Sample Analysis — Dark Needle Channel
# Đây là ví dụ phân tích HOÀN CHỈNH cho Dark Needle motion graphics channel.
# Dùng làm reference khi điền framework cho channel mới.

==================================================
00. PROJECT INFO
==================================================

Project Name: Dark Needle — Motion Library v1.0
Analysis Type: Multi-video comparison (3 videos)
Target Use: Remotion, Motion graphics, Agent workflow

Inputs:
- Channel URL: (internal reference)
- Video URLs: 3 videos analyzed from OpenMontage project
- Number of videos analyzed: 3
- Frames extracted: Yes (via extracting-video-templates skill)

==================================================
01. CHANNEL / NICHE DNA
==================================================

Channel Name: Dark Needle (internal codename)
Main Niche: Self-improvement / Productivity / Mindset
Sub-niches: Study habits, Discipline, Time management, Identity shift
Core Promise: "The hard truths about improvement that most people ignore"
Primary Audience: 18-28 year olds feeling stuck, overwhelmed, or intellectually curious
Audience Pain Points: Wasting time, lack of discipline, information overload, feeling behind
Audience Desires: Clarity, systems, shortcuts to transformation

What the channel is really selling:
- [x] transformation
- [x] identity
- [x] authority

Why this niche works: Combines emotional pain (relatable struggle) with intellectual framing (systems, rules, hours). Creates urgency without toxic positivity.

What makes the channel distinct: Dark, high-contrast aesthetic. No talking head. Pure motion graphics. Script-first philosophy. Very direct, confrontational tone.

Confidence: High

==================================================
02. CONTENT SYSTEM
==================================================

Typical Video Formats: Silent motion graphics with text + icons
Typical Duration: 60-120 seconds
Recurring Video Structures:
  1. Hook (pain point, paradox, or challenge) — 5-10s
  2. Escalation (proof, data, example) — 20-30s
  3. Twist or Truth (counter-narrative) — 10-15s
  4. System/Solution (rules, bullet points) — 20-30s
  5. Closing punch (call to action or identity claim) — 5-10s

Hook Patterns:
  - "You don't [X], you [Y]" — reframe pain
  - "If you can [A] but can't [B]..." — contradiction hook
  - Number contrast (10,000 hours vs 500 hours)

Top Content Pillars:
1. The myth of discipline/motivation
2. Study/work systems vs effort
3. Identity-based behavior change
4. Information overload as the real enemy
5. Hard truths about time and regret

Confidence: High

==================================================
04. VISUAL SYSTEM
==================================================

Aspect Ratio(s): 16:9 (1920×1080), occasionally 9:16 vertical for Shorts
Layout Style: Full-bleed dark canvas with centered content
Safe Padding Assumptions: 150-200px left/right on 1920 wide
Negative Space Usage: Heavy — 60%+ of frame is empty dark space
Focal Point Behavior: Single dominant element per frame, center-weighted
Visual Density: Low (1-3 elements max per scene)
Background Style: Solid near-black (#0A0A0C), no gradients except radial vignette

Visual Hierarchy:
- first thing seen: Large typographic element (yellow or red)
- second thing seen: Supporting text or icon
- support layer: Film grain + vignette overlay

Core Visual Rules:
1. One dominant color per scene maximum (yellow OR red, not both)
2. White text = neutral/factual; Yellow = insight/system; Red = danger/wrong
3. Icons always inverted white with glow filter
4. No decorative elements — every visual element carries meaning
5. Negative space is intentional — never fill for filling's sake

Confidence: High

==================================================
05. COLOR + TYPOGRAPHY
==================================================

Primary Colors:      Yellow  | Hex: #F5E500
Secondary Colors:    White   | Hex: #FFFFFF
Accent Colors:       Green   | Hex: #22C55E
Background Colors:   Black   | Hex: #0A0A0C
Danger Color:        Red     | Hex: #CC0000

Color Usage Rules:
1. Yellow = highlight, system, insight, positive outcome
2. Red = wrong, danger, broken, negative pattern — NEVER decorative
3. White = neutral statements, body information
4. Green = solution confirmed, positive action (use sparingly)
5. Never use blue, purple, or pastel colors

---

Typography:
- title style: Impact / Arial Black, 80-160px, ALL CAPS, center
- subtitle style: Impact, 40-60px, ALL CAPS, center or left-aligned
- body text style: Impact, 32-44px, ALL CAPS, center
- stat/number style: Impact, 100-160px, with glow filter matching color
- caption style: N/A (no captions)
- highlight style: Same font, color swap to yellow, optional drop-shadow glow

Font Family:
- Primary Font: Impact
- Fallback: 'Arial Black', 'Helvetica Neue', sans-serif

Type Rules:
- weight habits: Always 900 (black/heavy) — no light weights
- case habits: ALWAYS uppercase — no exceptions
- tracking tendencies: letterSpacing 2-8px
- hierarchy rules: Size decreases = importance decreases (80px title → 44px → 32px)
- keyword emphasis rules: Color change (white → yellow/red), never bold-within-bold

Confidence: High

==================================================
06. MOTION + TRANSITIONS
==================================================

Overall Motion Identity: Dark Needle DNA — slow burn, high impact
Entry Motion: BlurReveal (blur 15px → 0, opacity 0 → 1, over 12-18 frames)
Hold Behavior: Subtle Ken Burns zoom (scale 1.0 → 1.04 over full scene duration)
Exit Motion: Fade to black (opacity 1 → 0, 8 frames)
Text Motion:
  - BlurReveal: default for most text (slow, cinematic)
  - WordByWord: stagger 5 frames/word (narrative reveal)
  - ScalePunch: 3x → 1x in 8 frames (impact moments only)
Icon / Graphic Motion: Fade up (translateY 25px → 0, opacity 0 → 1)
Chart Motion: N/A (no charts in analyzed videos)
Pseudo-camera Motion: Ken Burns zoom-in on scene wrapper
Transition Types: Cross-fade (8 frame overlap between scenes)
Rhythm / Pacing Pattern: Slow 5-8s scenes with 8-frame transitions = ~0.5s transition

Core Motion Rules:
1. Every element enters — nothing appears instantly
2. BlurReveal default for informational text
3. ScalePunch reserved for single-word impact moments (WRONG, FEAR, etc.)
4. Stagger delay between multiple elements = 15-25 frames
5. Film grain + vignette applied globally at zIndex 998-999

Core Transition Rules:
1. Always cross-fade (never cut, never wipe)
2. 8 frames = 0.27s at 30fps — minimum transition duration
3. Scene end = fade to black; next scene = fade from black simultaneously

Confidence: High

==================================================
07. SCENE ARCHETYPES
==================================================

## SA-01: WordByWord Hook

Scene ID: SA-01
Scene Name: WordByWord Hook
Role: Open video with high-impact statement (hook)
Typical Duration: 5-6 seconds (150-180 frames)
Typical Focal Point: Full-width word row, vertically centered
Typical Text Role: Primary message — 6-12 words, stagger reveal
Typical Support Visual: None (pure text)
Typical Motion Intensity: Medium
Transition In: Fade from black
Transition Out: Cross-fade to next
Reusable Purpose: Open any video, chapter break, call to action
Confidence: High

---

## SA-02: ScalePunch Impact

Scene ID: SA-02
Scene Name: ScalePunch Impact
Role: Single-word emotional punch (wrong, fear, stop)
Typical Duration: 3-4 seconds (90-120 frames)
Typical Focal Point: Dead center, single word 130-160px
Typical Text Role: Shock word with glow
Typical Support Visual: None
Typical Motion Intensity: Explosive
Transition In: Cut from previous (fast contrast)
Transition Out: Cross-fade
Reusable Purpose: Contradiction reveal, myth bust, emotional peak
Confidence: High

---

## SA-03: BlurReveal Stack

Scene ID: SA-03
Scene Name: BlurReveal Stack
Role: Present 3-5 facts/bullets with staggered appearance
Typical Duration: 7-10 seconds (210-300 frames)
Typical Focal Point: Vertical stack, center-aligned
Typical Text Role: 3-5 lines, each delayed 20-30 frames
Typical Support Visual: Optional icon at top
Typical Motion Intensity: Medium-Low
Transition In: Cross-fade
Transition Out: Cross-fade
Reusable Purpose: List reveals, evidence stacks, system steps
Confidence: High

---

## SA-04: Split Screen Contrast

Scene ID: SA-04
Scene Name: Split Screen Contrast
Role: Compare two opposing ideas (before/after, myth/truth)
Typical Duration: 8-10 seconds (240-300 frames)
Typical Focal Point: Left = negative (red), right = positive (yellow)
Typical Text Role: Large number or single word each side
Typical Support Visual: Thin divider line, color-coded backgrounds
Typical Motion Intensity: Medium
Transition In: Cross-fade
Transition Out: Cross-fade
Reusable Purpose: Myth vs truth, old vs new, wrong vs right
Confidence: High

---

## SA-05: Badge Flowchart

Scene ID: SA-05
Scene Name: Badge Flowchart
Role: Show a process or list of bad habits
Typical Duration: 5-7 seconds (150-210 frames)
Typical Focal Point: Row or column of bordered badge elements
Typical Text Role: Each badge = 1 item, stagger left-to-right
Typical Support Visual: Optional strikethrough over badges
Typical Motion Intensity: Medium
Transition In: Cross-fade
Transition Out: Cross-fade
Reusable Purpose: Broken systems, tried methods, process steps
Confidence: High

---

## SA-06: Icon + Stat

Scene ID: SA-06
Scene Name: Icon + Stat
Role: Visualize a key statistic with supporting icon
Typical Duration: 6-8 seconds (180-240 frames)
Typical Focal Point: Icon left, animated counter right
Typical Text Role: Counter number (yellow glow) + label below
Typical Support Visual: SVG pictogram icon (inverted, glowing)
Typical Motion Intensity: Medium
Transition In: Cross-fade
Transition Out: Cross-fade
Reusable Purpose: Data points, time durations, percentages
Confidence: High

---

## SA-07: Bullet List (Left-aligned)

Scene ID: SA-07
Scene Name: Bullet List
Role: Structured list of actions or rules (stagger entry)
Typical Duration: 8-12 seconds (240-360 frames)
Typical Focal Point: Vertical left-aligned list, padded 200px
Typical Text Role: ▸ bullet + item text, each line stagger 18 frames
Typical Support Visual: Section header (yellow) above list
Typical Motion Intensity: Low
Transition In: Cross-fade
Transition Out: Cross-fade
Reusable Purpose: Action steps, rules, system checklist
Confidence: High

==================================================
08. ASSET LIBRARY (Partial — Dark Needle v1)
==================================================

## A. Text Assets

| Asset ID | Name | Description | Use Case | Motion Notes | Reusable? | Confidence |
|----------|------|-------------|----------|--------------|-----------|------------|
| TA-01 | BlurReveal | Text appears from blur | Any informational line | blur 15→0, opacity 0→1, 12-18f | Yes | High |
| TA-02 | ScalePunch | Single word scales in | Impact moments | scale 3→1, 8f, easeOut | Yes | High |
| TA-03 | WordByWord | Words stagger individually | Hook phrases | delay 5f/word, translateY 20→0 | Yes | High |
| TA-04 | Counter | Number counts up | Stats, hours, percentages | 0→target, 30f, easeOut | Yes | High |
| TA-05 | Badge | Bordered text label | Lists, flowcharts | translateX -30→0, opacity 0→1 | Yes | High |
| TA-06 | Bullet | Arrow-prefixed list item | Action steps | translateX -20→0, stagger 18f | Yes | High |
| TA-07 | StrikeThrough | Red line crosses text | Myth-busting | width 0→110%, 10f | Yes | High |

## H. FX / Texture Assets

| Asset ID | Name | Description | Use Case | Motion Notes | Reusable? | Confidence |
|----------|------|-------------|----------|--------------|-----------|------------|
| FX-01 | FilmGrain | SVG fractalNoise overlay | All scenes, global | seed changes per frame | Yes | High |
| FX-02 | Vignette | Radial dark edge gradient | All scenes, global | static | Yes | High |
| FX-03 | KenBurns | scale 1.0→1.04 on scene | Scene wrapper | over full duration | Yes | High |

==================================================
10. PROMPT LIBRARY
==================================================

### Style Prompt
```
Dark cinematic motion graphics. Near-black background (#0A0A0C). High contrast.
Impact font, ALL CAPS. Primary color yellow (#F5E500) for insight/system.
Red (#CC0000) for danger/wrong. White for neutral facts.
Radial vignette + subtle film grain overlay. No decorative elements.
Every visual element carries semantic meaning.
```

### Motion Graphics Prompt
```
Dark Needle style Remotion composition.
BlurReveal entry for informational text (12-18 frames, blur 15→0).
ScalePunch for single impact words (scale 3→1, 8 frames, easeOut cubic).
WordByWord for hook phrases (stagger 5 frames/word).
Ken Burns zoom (1.0→1.04) on scene wrapper over full duration.
Cross-fade transitions (8 frames). FilmGrain + Vignette global overlays.
```

### Title Prompt
```
Dark Needle title card. Impact font, ALL CAPS.
[MAIN WORD] in yellow (#F5E500) with glow drop-shadow.
Subtitle in white, 60% size of main word.
Centered, vertically centered on near-black background.
BlurReveal entry animation.
```

### Upgrade / Refine Prompt
```
Upgrade this scene to Dark Needle DNA:
1. Ensure only 1-2 colors per scene (yellow OR red, not both)
2. Replace any serif/light fonts with Impact ALL CAPS
3. Add BlurReveal to all text entries
4. Add FilmGrain + Vignette overlays if missing
5. Add Ken Burns zoom to scene wrapper
6. Ensure negative space > 50% of frame
```

### Asset Generation Prompt
```
SVG icon for Dark Needle style.
Simple pictogram, single color (#FFFFFF).
No gradients, no shadows, no decorations.
Will be used with CSS filter: invert(1) drop-shadow glow effect.
Minimalist business/human figure style.
```

### Voiceover Sync Prompt
```
This motion graphics sequence is [N] seconds long at 30fps.
Scene transitions happen at frames: [T array].
Generate voiceover pacing that:
- Delivers hook in first 5 seconds
- Has natural pause at each scene transition (0.3s gap)
- Ends with emphasis on final word
Voice: authoritative, direct, male or neutral
```

==================================================
13. RECURRENCE MATRIX
==================================================

| Pattern / Component | TheHook | StudyHook | TheHookFull | Classification |
|--------------------|---------|-----------|-------------|----------------|
| FilmGrain overlay | ✅ | ✅ | ✅ | Core |
| Vignette overlay | ✅ | ✅ | ✅ | Core |
| Ken Burns zoom | ✅ | ✅ | ✅ | Core |
| Cross-fade scene transition | ✅ | ✅ | ✅ | Core |
| BlurReveal text atom | ✅ | ✅ | ✅ | Core |
| ScalePunch impact atom | ✅ | ✅ | ✅ | Core |
| Yellow (#F5E500) for positive | ✅ | ✅ | ✅ | Core |
| Red (#CC0000) for negative | ✅ | ✅ | ✅ | Core |
| Near-black background | ✅ | ✅ | ✅ | Core |
| Impact font ALL CAPS | ✅ | ✅ | ✅ | Core |
| WordByWord atom | ✅ | ✅ | ✅ | Core |
| Badge with border | ✅ | ✅ | ✅ | Strong recurring |
| StrikeThrough animation | ✅ | ❌ | ✅ | Strong recurring |
| Counter (number count-up) | ✅ | ❌ | ✅ | Strong recurring |
| Split screen layout | ✅ | ✅ | ✅ | Strong recurring |
| Icon + SVG pictogram | ✅ | ❌ | ✅ | Optional |
| Bullet list left-aligned | ❌ | ✅ | ❌ | Optional |
| Green (#22C55E) accent | ❌ | ✅ | ❌ | Rare |

==================================================
14. FINAL AGENT CONTEXT PACK
==================================================

```
[DARK NEEDLE CHANNEL STYLE — AGENT CONTEXT v1.0]
Generated: 2026-04-22
Project: Dark Needle Motion Library

NICHE:
Self-improvement and productivity content targeting 18-28 year olds who feel stuck.
Focuses on hard truths, systems over motivation, identity-based change.

AUDIENCE:
Young adults overwhelmed by information, lacking discipline systems,
who want transformation but feel they're doing it wrong.

CONTENT LOGIC:
- Hook with pain/paradox (5-10s)
- Escalate with evidence or relatable example
- Deliver the twist/truth (counter-narrative)
- Present a system or rules
- Close with identity claim or call to action
- Never use talking heads — motion graphics only

VISUAL GRAMMAR:
1. Near-black background always (#0A0A0C) — no exceptions
2. Max 2 colors per scene — yellow or red, plus white
3. 60%+ negative space per frame — never fill for filling's sake
4. One dominant visual element per scene
5. All icons = inverted white SVG with glow drop-shadow
6. No decorative elements — every element carries semantic meaning

TYPOGRAPHY SYSTEM:
- Font: Impact (fallback: Arial Black, Helvetica Neue)
- All text: ALWAYS UPPERCASE, ALWAYS weight 900
- Title: 80-160px, yellow/red/white depending on meaning
- Subtitle: 40-60px, white or yellow
- Body: 32-44px, white
- Stat/Number: 100-160px, yellow with glow filter
- Highlight: Color swap to yellow/red, optional drop-shadow glow
- letterSpacing: 2-8px
- No light weights, no mixed case, no decorative fonts

COLOR SYSTEM:
- Background: #0A0A0C — always
- Primary/Insight: #F5E500 (yellow) — systems, truths, solutions
- Danger/Wrong: #CC0000 (red) — mistakes, broken patterns, warnings
- Neutral/Facts: #FFFFFF (white) — informational statements
- Positive/Action: #22C55E (green) — confirmations, use sparingly
- Dark Red BG: rgba(50,0,0,0.3) — behind red elements only

MOTION GRAMMAR:
- Entry default: BlurReveal (blur 15→0, opacity 0→1, 12-18 frames)
- Impact: ScalePunch (scale 3→1, 8 frames, easeOut cubic)
- Narrative: WordByWord (stagger 5 frames/word, translateY 20→0)
- Lists: Bullet stagger (18 frames/item, translateX -20→0)
- Numbers: Counter (0→target, 30 frames, easeOut cubic)
- Scene: Ken Burns zoom (1.0→1.04 over full duration)
- Global FX: FilmGrain (SVG fractalNoise, seed=frame×3, opacity 0.05, zIndex 999)
- Global FX: Vignette (radial gradient, opacity 0.65 at edges, zIndex 998)
- Transitions: Cross-fade, 8 frames (0.27s at 30fps)
- Rhythm: 5-8s scenes, 0.27s transitions

SCENE ARCHETYPES:
- SA-01 WordByWord Hook: Full-width word stagger, hook opening
- SA-02 ScalePunch Impact: Dead-center single word, 3-4s, explosive
- SA-03 BlurReveal Stack: 3-5 staggered lines, evidence/facts
- SA-04 Split Screen: Left=negative(red), Right=positive(yellow)
- SA-05 Badge Flowchart: Bordered labels, optional strikethrough
- SA-06 Icon + Stat: SVG pictogram + animated counter
- SA-07 Bullet List: Left-aligned ▸ items, stagger 18f/item

ASSET CATEGORIES:
- Text: BlurReveal, ScalePunch, WordByWord, Counter, Badge, Bullet, StrikeThrough
- Icons: SVG pictograms (inverted white, glow filter)
- Charts: N/A (no charts identified)
- FX: FilmGrain, Vignette, KenBurns

CHART/INFOGRAPHIC RULES:
1. No traditional charts — use counters + contrast instead
2. Split screen = the preferred "comparison chart"
3. Badge lists = the preferred "flowchart"
4. Numbers always count up from 0 (never appear static)
5. Strikethrough = the preferred "crossed out" treatment

BRANDING RULES:
1. No logo on-screen
2. No channel name overlays
3. Brand IS the style (dark + yellow + Impact = the brand)
4. Consistent across all videos — no style drift
5. Audio brand: N/A (silent — VO optional)

DO-NOT-BREAK RULES:
1. NEVER use background color other than #0A0A0C
2. NEVER use lowercase text
3. NEVER use light font weights
4. NEVER use decorative visual elements without semantic purpose
5. NEVER remove FilmGrain + Vignette — they are core DNA
6. NEVER cut between scenes — always cross-fade
7. NEVER put more than 3 visual elements on screen simultaneously
8. NEVER use blue, purple, orange, or pastel colors
```
