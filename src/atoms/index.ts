// ═══════════════════════════════════════════════════════════════════
// ATOM LIBRARY — Composable visual primitives
// Dark Needle Production System
// ═══════════════════════════════════════════════════════════════════

// ── Original atoms ──────────────────────────────────────────────────
export { ArcPath } from './ArcPath';
export { PhaseLabel } from './PhaseLabel';
export { SpeechBubble } from './SpeechBubble';
export { StackList } from './StackList';
export { CrossOut, CircleHighlight } from './CrossOut';

// ── Cinematic overlays ──────────────────────────────────────────────
export { ParticleOverlay } from './ParticleOverlay';
export type { ParticleType, ParticleOverlayProps } from './ParticleOverlay';

// ── Caption system ──────────────────────────────────────────────────
export { CaptionOverlay } from './CaptionOverlay';
export type { WordCaption, CaptionOverlayProps } from './CaptionOverlay';

// ── Image scenes ────────────────────────────────────────────────────
export { AnimeScene } from './AnimeScene';
export type { CameraMotion, AnimeSceneProps } from './AnimeScene';

// ── Data visualization ──────────────────────────────────────────────
export { StatReveal } from './StatReveal';
export type { StatRevealProps } from './StatReveal';

// ── Code visualization ──────────────────────────────────────────────
export { TerminalScene } from './TerminalScene';
export type { TerminalLine, TerminalSceneProps } from './TerminalScene';

// ── Charts ──────────────────────────────────────────────────────────
export { BarChart, LineChart, PieChart } from './charts';
