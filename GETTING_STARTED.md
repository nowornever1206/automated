# 🚀 Getting Started — Hướng dẫn cho người mới

> Hướng dẫn từ A→Z để clone, chạy, và tạo video mới với Dark Needle Engine.

---

## 1. Yêu cầu hệ thống

| Công cụ | Phiên bản tối thiểu | Kiểm tra |
|---------|---------------------|----------|
| **Node.js** | 18+ | `node -v` |
| **npm** | 9+ | `npm -v` |
| **Git** | 2.30+ | `git --version` |
| **Python** (tùy chọn — cho AI tools) | 3.12+ | `python --version` |
| **OS** | Windows 10/11, macOS, Linux | — |
| **RAM** | 8GB+ (render cần nhiều) | — |

---

## 2. Clone & Cài đặt

```bash
# Clone project
git clone https://github.com/Bthangnguyen/automated.git
cd automated

# Cài dependencies
npm install
```

Xong. Không cần setup thêm gì.

---

## 3. Chạy Remotion Studio (Preview)

```bash
npm run dev
```

Mở trình duyệt tại **http://localhost:3000**

Bạn sẽ thấy sidebar bên trái liệt kê tất cả compositions. Click vào bất kỳ cái nào để xem preview:

| Composition | Nội dung | Thời lượng |
|-------------|----------|-----------|
| `GlyphosateEdit` | Editorial fact-check về glyphosate | 47s |
| `FlaticonPromo` | Promo Flaticon Premium | ~40s |
| `UltimateStudy` | Video motivation "500 Hours" | 150s |
| `FullScript` | Full script video | 138s |
| `TheHook` | Hook sequence | 32s |
| ... | (14 compositions total) | ... |

---

## 4. Render Video ra file MP4

```bash
# Render 1 composition cụ thể
npx remotion render GlyphosateEdit --output=out/GlyphosateEdit.mp4

# Render test frame (kiểm tra nhanh 1 hình)
npx remotion still GlyphosateEdit --frame=350 --output=test.png

# Xem danh sách tất cả compositions
npx remotion compositions
```

File output nằm trong thư mục `out/`.

---

## 5. Tạo Video MỚI — Input cần gì?

### Bạn cần chuẩn bị 1 thứ duy nhất: **SCRIPT** (kịch bản nội dung)

Script có thể là:
- Một bài viết / bài báo (như GlyphosateEdit)
- Một kịch bản motivation (như UltimateStudy)
- Một mô tả sản phẩm (như FlaticonPromo)
- Bất kỳ nội dung text nào bạn muốn chuyển thành motion graphics

### Quy trình tạo video mới (9 Phases)

Nếu bạn dùng **AI coding assistant** (Antigravity, Claude Code, Cursor...):

```
Prompt mẫu:

"Tạo video motion graphics từ script sau, tuân thủ CONSTITUTION.md và 9-phase pipeline:

[DÁN SCRIPT VÀO ĐÂY]

Render video."
```

AI sẽ tự động:
1. Đọc `CONSTITUTION.md` → hiểu rules
2. Phân loại chủ đề video (Phase 1)
3. Thiết kế visual system (Phase 2)
4. Tạo storyboard + chọn components (Phase 3)
5. Kiểm tra assets (Phase 4-5)
6. Chọn motion primitives (Phase 6)
7. Thiết kế component tree (Phase 7)
8. Viết code Remotion TSX (Phase 8)
9. Render + QA (Phase 9)

### Nếu bạn code THỦ CÔNG (không dùng AI):

```
Bước 1: Đọc CONSTITUTION.md (hiểu rules)
Bước 2: Đọc .agents/skills/video-production-pipeline/SKILL.md (hiểu pipeline)
Bước 3: Đọc references/component-selection-guide.md (biết dùng component nào)
Bước 4: Tạo file src/[TenVideo].tsx
Bước 5: Import atoms/templates từ src/atoms/ và src/templates/
Bước 6: Import hooks từ src/motion/hooks.ts
Bước 7: Đăng ký trong src/Root.tsx
Bước 8: npm run dev → preview
Bước 9: npx remotion render [ID] --output=out/[name].mp4
```

---

## 6. Cấu trúc 1 file Video composition

Mỗi video là 1 file `.tsx` với cấu trúc:

```tsx
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring } from 'remotion';
import { COLORS, FONTS } from './motion/tokens';
import { useFadeIn, useSlideIn } from './motion/hooks';
import { BigTextReveal } from './templates';
import { CrossOut, StackList } from './atoms';

// 1. DNA Tokens (màu sắc)
const C = { bg: '#0A0A0C', white: '#FFF', accent: '#F5E500' };

// 2. Timeline
const D = [120, 180, 150, ...]; // frames per scene
const T = [];                    // auto-computed start times

// 3. Scene components
const Scene1 = () => { /* ... */ };
const Scene2 = () => { /* ... */ };

// 4. Main export
export const MyVideo = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={T[0]} durationInFrames={D[0]}><Scene1 /></Sequence>
    <Sequence from={T[1]} durationInFrames={D[1]}><Scene2 /></Sequence>
    <FilmGrain />
    <Vignette />
  </AbsoluteFill>
);
```

---

## 7. Components có sẵn — Dùng được ngay

### Atoms (animation primitives)

| Atom | Import | Dùng cho |
|------|--------|----------|
| `CrossOut` | `from './atoms'` | Gạch bỏ text sai |
| `StackList` | `from './atoms'` | Danh sách animated |
| `SpeechBubble` | `from './atoms'` | Bong bóng đối thoại |
| `ArcPath` | `from './atoms'` | Đường nối SVG |
| `PhaseLabel` | `from './atoms'` | Badge / nhãn |
| `ParticleOverlay` | `from './atoms'` | Hiệu ứng hạt (fireflies, sparkles) |
| `CaptionOverlay` | `from './atoms'` | Subtitle word-level |
| `StatReveal` | `from './atoms'` | Counter số |
| `AnimeScene` | `from './atoms'` | Crossfade cinematic (RARE) |
| `TerminalScene` | `from './atoms'` | Terminal typing (RARE) |
| `BarChart` | `from './atoms/charts'` | Biểu đồ cột |
| `LineChart` | `from './atoms/charts'` | Biểu đồ đường |
| `PieChart` | `from './atoms/charts'` | Biểu đồ tròn |

### Templates (scene layouts)

| Template | Import | Dùng cho |
|----------|--------|----------|
| `BigTextReveal` | `from './templates'` | Headline full-screen |
| `KeywordCards` | `from './templates'` | Card cascade |
| `SequentialLines` | `from './templates'` | Line-by-line reveal |
| `DarkBeat` | `from './templates'` | Rhythmic beat |
| `CounterReveal` | `from './templates'` | Number counting |
| `ImpactWord` | `from './templates'` | Single word slam (RARE) |
| `TriedItAllList` | `from './templates'` | Animated checklist (RARE) |

### Hooks (animation utilities)

| Hook | Usage |
|------|-------|
| `useFadeIn(delay, dur)` | Fade in |
| `useSlideIn(dir, offset, delay, dur)` | Slide from direction |
| `useSnapIn(delay, config)` | Spring pop |
| `useScalePunch(delay, dur)` | Scale slam |
| `useSelfDraw(len, delay, dur)` | SVG path draw |
| `useIdleOscillate(amp, cycle, delay)` | Continuous swing |

---

## 8. Files quan trọng cần đọc

| File | Nội dung | Bắt buộc đọc? |
|------|----------|---------------|
| `CONSTITUTION.md` | Luật tối cao — 7 rules, tier 60/20/20 | ✅ ĐỌC TRƯỚC |
| `README.md` | Tổng quan hệ thống | ✅ |
| `.agents/skills/video-production-pipeline/SKILL.md` | Pipeline 9-phase chi tiết | ✅ |
| `.agents/skills/video-production-pipeline/references/component-selection-guide.md` | Chọn component theo chủ đề | ✅ |
| `src/motion/tokens.ts` | DNA design tokens | Khi code |
| `src/motion/hooks.ts` | Animation hooks API | Khi code |
| `src/atoms/index.ts` | Atom exports | Khi code |
| `src/templates/index.ts` | Template exports | Khi code |
| `architecture/dark_needle_system.md` | System design document | Tùy chọn |

---

## 9. Rules quan trọng

```
⚠️ KHÔNG sửa/xóa atoms, templates, hooks đã có → chỉ ADD mới
⚠️ KHÔNG sửa motion/tokens.ts core values → chỉ thêm variant
⚠️ Mỗi video phải có Film Grain + Vignette overlay
⚠️ Mỗi scene phải có ≥ 3 CORE elements
⚠️ RARE components (ImpactWord, AnimeScene, TerminalScene) ≤ 2 lần/video
⚠️ Chọn component vì PHÙ HỢP chủ đề, KHÔNG vì nó mới
```

---

## 10. Troubleshooting

| Vấn đề | Giải pháp |
|--------|-----------|
| `npm install` lỗi | Xóa `node_modules` + `package-lock.json`, chạy lại |
| Studio không mở | Kiểm tra port 3000 có bị chiếm không |
| Render lỗi | Chạy `npx tsc --noEmit` kiểm tra TypeScript errors |
| Font không load | Đảm bảo có internet (Google Fonts load online) |
| Video đen hoàn toàn | Kiểm tra `durationInFrames` trong Root.tsx khớp với code |
| Render chậm | Dùng `--concurrency=2` để giảm CPU usage |
