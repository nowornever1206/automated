import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from 'remotion';
import { Part1Redefine } from '../Part1Redefine';
import { Part2Priorities } from '../Part2Priorities';

// ═══════════════════════════════════════════════════════════════════
// DNA TOKENS
// ═══════════════════════════════════════════════════════════════════
const C = { bg: '#0A0A0C', white: '#FFF', yellow: '#F5E500', red: '#CC0000', green: '#22C55E' };

const FilmGrain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, zIndex: 999, pointerEvents: 'none', opacity: 0.05 }}>
      <filter id="gFull"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={f * 3} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#gFull)" />
    </svg>
  );
};

const Vignette: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 998, pointerEvents: 'none',
    background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)' }} />
);

// ═══════════════════════════════════════════════════════════════════
// TRANSITION — Bridge scene between Part 1 → Part 2
// ═══════════════════════════════════════════════════════════════════
const PART1_DUR = 1830;
const TRANSITION_DUR = 120; // 4 seconds bridge
const PART2_DUR = 2190;

const TransitionBridge: React.FC = () => {
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(f, [TRANSITION_DUR - 15, TRANSITION_DUR], [1, 0], { extrapolateRight: 'clamp' });
  const lineW = interpolate(f, [20, 60], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const textOp = interpolate(f, [35, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textBlur = interpolate(f, [35, 55], [12, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subtitleOp = interpolate(f, [55, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zoom = interpolate(f, [0, TRANSITION_DUR], [1, 1.06], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, opacity: fadeIn * fadeOut,
      transform: `scale(${zoom})`,
      fontFamily: "'Impact','Arial Black','Helvetica Neue',sans-serif" }}>
      {/* Horizontal line sweep */}
      <div style={{
        position: 'absolute', top: '50%', left: `${50 - lineW / 2}%`,
        width: `${lineW}%`, height: 2,
        backgroundColor: C.yellow, opacity: 0.4,
        filter: `drop-shadow(0 0 8px ${C.yellow})`,
        transform: 'translateY(-50px)',
      }} />
      {/* Main text */}
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0,
        transform: 'translateY(-50%)', textAlign: 'center',
      }}>
        <div style={{
          color: C.white, fontSize: 48, fontWeight: 900,
          letterSpacing: 4, textTransform: 'uppercase' as const,
          opacity: textOp, filter: `blur(${textBlur}px)`,
        }}>SO WHAT SHOULD YOU FOCUS ON?</div>
        <div style={{
          color: C.yellow, fontSize: 32, fontWeight: 900,
          letterSpacing: 3, textTransform: 'uppercase' as const,
          marginTop: 25, opacity: subtitleOp,
          filter: `drop-shadow(0 0 15px ${C.yellow}) drop-shadow(0 0 30px rgba(245,229,0,0.3))`,
        }}>THE 5 REAL PRIORITIES</div>
      </div>
      {/* Bottom line */}
      <div style={{
        position: 'absolute', top: '50%', left: `${50 - lineW / 2}%`,
        width: `${lineW}%`, height: 2,
        backgroundColor: C.yellow, opacity: 0.4,
        filter: `drop-shadow(0 0 8px ${C.yellow})`,
        transform: 'translateY(70px)',
      }} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════
// FULL SCRIPT — Part1 → Transition → Part2
// Total: 1830 + 120 + 2190 = 4140 frames = 138 seconds
// ═══════════════════════════════════════════════════════════════════
export const FullScript: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    {/* Part 1: 3 Things to Redefine (0 → 1830) */}
    <Sequence durationInFrames={PART1_DUR}>
      <Part1Redefine />
    </Sequence>

    {/* Transition Bridge (1830 → 1950) */}
    <Sequence from={PART1_DUR} durationInFrames={TRANSITION_DUR}>
      <TransitionBridge />
    </Sequence>

    {/* Part 2: The 5 Real Priorities (1950 → 4140) */}
    <Sequence from={PART1_DUR + TRANSITION_DUR} durationInFrames={PART2_DUR}>
      <Part2Priorities />
    </Sequence>

    {/* Global overlays */}
    <FilmGrain />
    <Vignette />
  </AbsoluteFill>
);
