---
name: remotion-best-practices
description: >
  Cung cấp kiến thức chuyên sâu về Remotion framework để viết code video animation
  đúng chuẩn, tối ưu hiệu năng. Kích hoạt khi người dùng nói: 'tạo video mới',
  'code remotion', 'render video', 'thêm animation', 'sửa lỗi render', 'setup remotion',
  'thêm audio vào video', 'làm transition', 'chèn subtitle', 'timing animation'.
  KHÔNG dùng cho: extract template từ video mẫu (dùng extracting-video-templates),
  tạo kịch bản/storyboard JSON, hoặc các tác vụ không liên quan đến Remotion code.
---

# Remotion Best Practices — Dark Needle Engine

> **⚖️ TUÂN THỦ `CONSTITUTION.md` — Skill này phục vụ Phase 6 & 7 trong pipeline.**
> **Components/hooks đã LOCKED — chỉ ADD, không sửa/xóa (xem CONSTITUTION §5).**

Kiến thức chuẩn về Remotion framework, đảm bảo code sinh ra luôn chạy mượt,
tối ưu hiệu năng và tuân thủ DNA tokens của Dark Needle.

---

## Khi nào dùng

- User tạo composition/scene mới trong Remotion
- User cần thêm animation, audio, transition
- User gặp lỗi render hoặc visual glitch
- User hỏi về timing, easing, sequencing
- User muốn setup project Remotion mới

## Khi nào KHÔNG dùng

- User muốn extract template từ video mẫu → dùng `extracting-video-templates`
- User muốn tạo kịch bản JSON → dùng `tools/plan_processor.js`
- User hỏi về design system/DNA tokens → đọc `architecture/dark_needle_system.md`

---

## Workflow Routing

| Workflow | Khi nào dùng |
|----------|-------------|
| `workflows/new-composition.md` | Tạo composition mới từ đầu |
| `workflows/debug-render.md` | Sửa lỗi render, visual glitch, timing sai |

---

## Quick Reference — Lệnh thường dùng

### Setup project mới
```bash
npx create-video@latest --yes --blank --no-tailwind my-video
```

### Preview trong Studio
```bash
npx remotion studio
```

### Render test 1 frame (sanity check)
```bash
npx remotion still [composition-id] --scale=0.25 --frame=30
```

### Render full video
```bash
npx remotion render src/index.ts [composition-id] output.mp4
```

---

## Dark Needle DNA Rules

Khi viết code Remotion cho dự án này, LUÔN tuân thủ:

### Colors — Chỉ dùng DNA tokens
```typescript
const C = { bg: '#0A0A0C', white: '#FFF', yellow: '#F5E500', red: '#CC0000', green: '#22C55E' };
```
**KHÔNG BAO GIỜ** hardcode hex color ngoài bảng trên.

### Typography — ALL CAPS + Letter Spacing
```typescript
{
  textTransform: 'uppercase',
  letterSpacing: 2,  // Minimum 2px
  fontWeight: 900,
  fontFamily: "'Impact','Arial Black','Helvetica Neue',sans-serif"
}
```

### Animation — Chỉ dùng Remotion interpolate
```typescript
// ✅ ĐÚNG
import { interpolate, Easing } from 'remotion';
const opacity = interpolate(frame, [delay, delay + 12], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
});

// ❌ SAI — không dùng CSS keyframes hoặc thư viện ngoài
```

### Camera — Easing chuẩn
```typescript
// Camera keyframes luôn dùng Easing.inOut(Easing.cubic) cho chuyển động mượt
easing: Easing.inOut(Easing.cubic)
```

### Overlays — Luôn có FilmGrain + Vignette
Mọi composition phải wrap trong `<FilmGrain />` và `<Vignette />` overlays.

---

## Rules Reference

Đọc từng file rule cho kiến thức chi tiết:

### Core Animation & Timing
- `rules/animations.md` — Kỹ năng animation cơ bản
- `rules/timing.md` — Interpolate, Bézier easing, springs
- `rules/sequencing.md` — Delay, trim, limit duration
- `rules/transitions.md` — Scene transition patterns
- `rules/text-animations.md` — Typography animation patterns
- `rules/trimming.md` — Cắt đầu/cuối animation

### Media
- `rules/audio.md` — Import, trim, volume, speed, pitch
- `rules/videos.md` — Embed video, trimming, looping
- `rules/images.md` — Embed images bằng Img component
- `rules/gifs.md` — GIFs đồng bộ với timeline
- `rules/fonts.md` — Google Fonts và local fonts
- `rules/assets.md` — Import images, videos, audio

### Advanced Features
- `rules/voiceover.md` — AI voiceover bằng ElevenLabs TTS
- `rules/subtitles.md` — Subtitle system
- `rules/display-captions.md` — Caption display patterns
- `rules/audio-visualization.md` — Spectrum bars, waveforms
- `rules/charts.md` — Bar, pie, line, stock charts
- `rules/3d.md` — Three.js và React Three Fiber
- `rules/lottie.md` — Lottie animations
- `rules/maps.md` — Mapbox animated maps
- `rules/light-leaks.md` — Light leak overlay effects

### Utilities
- `rules/compositions.md` — Defining compositions, stills, folders
- `rules/calculate-metadata.md` — Dynamic duration, dimensions, props
- `rules/parameters.md` — Parametrizable video với Zod schema
- `rules/measuring-text.md` — Đo kích thước text, fit containers
- `rules/measuring-dom-nodes.md` — Đo DOM element dimensions
- `rules/extract-frames.md` — Trích xuất frames từ video
- `rules/get-audio-duration.md` — Lấy duration audio
- `rules/get-video-duration.md` — Lấy duration video
- `rules/get-video-dimensions.md` — Lấy width/height video
- `rules/can-decode.md` — Check browser decode support
- `rules/transparent-videos.md` — Render video với transparency
- `rules/silence-detection.md` — Phát hiện khoảng lặng bằng FFmpeg
- `rules/ffmpeg.md` — FFmpeg operations
- `rules/sfx.md` — Sound effects

---

## TTS Integration — Audio-Driven Video

Hệ thống TTS cho phép tự động sinh giọng đọc và đồng bộ audio với timeline video.
Hỗ trợ 3 phương án: **Qwen3-TTS** (Cloud GPU), **MiniMax TTS** (Cloud API), **Edge TTS** (Free).

### Phương án chọn TTS

| Phương án | Ưu điểm | Nhược điểm | Chi phí |
|-----------|---------|------------|---------|
| **Qwen3-TTS** (via tools-video-gen) | Cloud GPU, voice cloning, nhiều giọng | Cần Modal setup | ~$0.01/scene |
| **MiniMax TTS** | Cực nhanh (<3s), clone giọng tốt | Trả phí theo ký tự | ¥0.05-0.1/1000 chars |
| **Edge TTS** | Miễn phí, zero config | Giọng cố định | Free |

### Edge TTS (Nhanh nhất để bắt đầu)

```bash
pip install edge-tts
```

Giọng đề xuất:
- `vi-VN-HoaiMyNeural` — Nữ, tự nhiên (Tiếng Việt)
- `en-US-AriaNeural` — Nữ, professional (English)
- `en-US-GuyNeural` — Nam, warm (English)

### Qwen3-TTS (via tools-video-gen/)

```bash
python tools-video-gen/qwen3_tts.py \
  --text "Nội dung giọng đọc" \
  --speaker Ryan --tone warm \
  --output public/audio/scenes/01.mp3 \
  --cloud modal --progress json
```

Speakers: `Ryan`, `Aiden`, `Vivian`, `Serena`, `Dylan`, `Eric`
Tones: `neutral`, `warm`, `professional`, `excited`, `calm`, `serious`

### Audio-Driven Scene Architecture

Nguyên tắc cốt lõi: **Audio quyết định thời lượng, không phải code.**

```
Script → TTS → audioConfig.ts → Scene Components → Video Render
```

#### audioConfig.ts Pattern

```typescript
// audioConfig.ts — Single source of truth cho timing
export interface SceneConfig {
  id: string;
  title: string;
  audioFile: string;
  durationInFrames: number;
}

export const FPS = 30;

export const SCENES: SceneConfig[] = [
  { id: '01-intro', title: 'Giới thiệu', audioFile: '01-intro.mp3', durationInFrames: 270 },
  { id: '02-main',  title: 'Nội dung',   audioFile: '02-main.mp3',  durationInFrames: 450 },
  // ... thêm scenes
];

export const getSceneStart = (index: number): number =>
  SCENES.slice(0, index).reduce((sum, s) => sum + s.durationInFrames, 0);

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + s.durationInFrames, 0);
```

#### Sync Audio với Scenes

```tsx
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENES, getSceneStart } from './audioConfig';

// Trong composition:
{SCENES.map((scene, idx) => (
  <Sequence key={scene.id} from={getSceneStart(idx)} durationInFrames={scene.durationInFrames}>
    <SceneComponent sceneId={scene.id} />
    <Audio src={staticFile(`audio/${scene.audioFile}`)} />
  </Sequence>
))}
```

#### Sync Timing sau khi gen audio

```bash
# Đo thời lượng thực tế của mỗi file audio
for f in public/audio/scenes/*.mp3; do
  echo "$(basename $f): $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")s"
done
```

Cập nhật `durationInFrames = ceil(actual_duration + 2) * FPS` (2 giây padding).

### TTS Gotchas

| Vấn đề | Nguyên nhân | Giải pháp |
|--------|-------------|-----------|
| Scene dài hơn audio | Duration hardcode | Luôn đo audio rồi cập nhật audioConfig |
| Giọng đọc bị cắt | durationInFrames quá ngắn | Thêm 2s padding (60 frames @ 30fps) |
| Audio delay đầu scene | Không có buffer | Dùng `<Sequence from={startFrame + 30}>` (1s delay) |
| Audio sync bị lệch | Dùng nhiều nguồn timing | Single source of truth = audioConfig.ts |

---

## QA Checklist

Trước khi kết thúc bất kỳ tác vụ Remotion nào, verify:

```
□ 1. Tất cả colors dùng DNA tokens (C.bg, C.yellow, etc.)
□ 2. Text là ALL_CAPS với letterSpacing >= 2
□ 3. Animation chỉ dùng interpolate + Easing từ Remotion
□ 4. Camera keyframes dùng Easing.inOut(Easing.cubic)
□ 5. FilmGrain + Vignette overlays có mặt
□ 6. Composition đã registered trong Root.tsx
□ 7. Render test 1 frame thành công (không lỗi visual)
□ 8. Timing: fade-in 8-12 frames, fade-out 5-8 frames (convention)
□ 9. Không sử dụng CSS keyframes hoặc animation library ngoài
□ 10. Icons dùng filter: invert(1) + glow drop-shadow
□ 11. Audio: audioConfig.ts là single source of truth cho timing
□ 12. Audio: durationInFrames = ceil(audio_duration + 2) * FPS
□ 13. Audio: Mỗi scene audio delay 1s (from={startFrame + 30})
```

---

## Tiêu chí Chất lượng

| TỐT ✅ | XẤU ❌ |
|--------|--------|
| `interpolate` với `extrapolateLeft/Right: 'clamp'` | Không clamp → giá trị tràn ra ngoài range |
| Easing curves cho chuyển động tự nhiên | Linear interpolation cho mọi thứ |
| Scene wrapper với fade-in/fade-out | Hard cut không transition |
| Camera movement dẫn dắt mắt người xem | Static layout, không có camera motion |
| DNA tokens nhất quán | Mỗi scene dùng màu khác nhau random |

---

## Sound Design Quick Reference

```
DIALOGUE:       -12 dB peak  |  -16 to -14 LUFS integrated
MUSIC BED:      -30 to -20 dB (18-20 dB below dialogue)
SFX:            -18 to -12 dB (6 dB below dialogue minimum)
WHOOSH TIMING:  Start 10-20ms before visual, duration 400-500ms
MUSIC BPM:      Calm 60-80 | Standard 90-110 | Upbeat 120-140
TRUE PEAK:      Never exceed -1.5 dBTP
TARGET LUFS:    -14 LUFS (YouTube/TikTok) | -16 LUFS (podcasts)
```

### Audio Ducking Rules
- W3C: Music must be **20 dB lower** than speech
- Duck music **6-12 dB** khi narration active; topics phức tạp duck tới **22 dB**
- EQ trick: cut **2-4 kHz** on background music → speech clarity
- Sidechain music → voiceover cho auto ducking

### AI TTS Processing Chain
1. HPF 80 Hz (24 dB/oct)
2. EQ: cut 500 Hz, boost 2-5 kHz (+2-3 dB), cut 6-8 kHz
3. Compression: 3:1 ratio, 1-5ms attack, 10-20ms release
4. De-esser: target 6-8 kHz
5. Limiter: ceiling -1.5 dBTP

---

## Atom Library Catalog

### Original Atoms
| Atom | File | Mô tả |
|------|------|--------|
| `ArcPath` | `src/atoms/ArcPath.tsx` | Animated curved path/arrow |
| `CrossOut` | `src/atoms/CrossOut.tsx` | Strike-through animation |
| `PhaseLabel` | `src/atoms/PhaseLabel.tsx` | Phase/step label with badge |
| `SpeechBubble` | `src/atoms/SpeechBubble.tsx` | Animated speech bubble |
| `StackList` | `src/atoms/StackList.tsx` | Stacked list animation |

### New Atoms (OpenMontage-inspired)
| Atom | File | Mô tả |
|------|------|--------|
| `ParticleOverlay` | `src/atoms/ParticleOverlay.tsx` | 5 types: fireflies, petals, sparkles, mist, lightRays |
| `CaptionOverlay` | `src/atoms/CaptionOverlay.tsx` | TikTok word-level captions with highlight |
| `AnimeScene` | `src/atoms/AnimeScene.tsx` | Multi-image crossfade + 8 camera motions |
| `StatReveal` | `src/atoms/StatReveal.tsx` | Animated number counter |
| `TerminalScene` | `src/atoms/TerminalScene.tsx` | Code terminal with typing effect |
| `BarChart` | `src/atoms/charts/BarChart.tsx` | Animated horizontal/vertical bar chart |
| `LineChart` | `src/atoms/charts/LineChart.tsx` | SVG line chart with progressive draw |
| `PieChart` | `src/atoms/charts/PieChart.tsx` | Animated donut/pie chart |

### Usage Examples

```tsx
// Particles
<ParticleOverlay type="fireflies" count={30} color="#FFE082" intensity={0.5} />

// Captions
<CaptionOverlay words={[
  { word: "This", startMs: 0, endMs: 500 },
  { word: "is", startMs: 500, endMs: 700 },
]} />

// Cinematic scene
<AnimeScene
  images={["scene1.jpg", "scene2.jpg"]}
  animation="ken-burns"
  particles="sparkles"
  vignette={true}
/>

// Data
<StatReveal value={500} label="HOURS" suffix="+" color="#F5E500" />
<BarChart data={[{ label: "A", value: 80 }, { label: "B", value: 60 }]} />
```

---

## Storytelling Quick Reference

### Hook Types
| Type | Pattern | Best For |
|------|---------|----------|
| Contrarian | "Everything about X is wrong." | Myth-busting |
| Outcome | "By the end, you'll understand X." | Educational |
| Mystery | "In 1987, something impossible happened..." | Story-driven |
| Stakes | "This mistake costs X every year." | How-to |

### Pacing Rules
- Narration speed: **150-160 wpm**
- New visual element: every **3-5 seconds**
- Concept density: max 1 per **30-45 seconds**
- Pattern interrupt: every **45-90 seconds**
- Deliberate silence: **1-3 seconds** after key insights

### "But-Therefore" Structure
```
SETUP:     Here's what you think.
BUT:       Here's why that's wrong.
THEREFORE: We need to understand Y.
BUT:       Y creates a new puzzle...
THEREFORE: The actual answer is Z.
```

