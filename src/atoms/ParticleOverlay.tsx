/**
 * ParticleOverlay — Cinematic particle effects overlay
 * 5 types: fireflies, petals, sparkles, mist, lightRays
 * Uses deterministic seeded random for Remotion compatibility.
 */
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

// Deterministic pseudo-random — same output every frame for same seed
function hash(seed: number): number {
  const x = Math.sin(seed * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export type ParticleType = 'fireflies' | 'petals' | 'sparkles' | 'mist' | 'lightRays';

export interface ParticleOverlayProps {
  type: ParticleType;
  count?: number;
  color?: string;
  intensity?: number;
}

// ── Fireflies: glowing dots on sine-wave paths ──────────────────────────────
const Fireflies: React.FC<{ count: number; color: string; intensity: number }> = ({
  count, color, intensity,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fps * 0.8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - fps * 0.5, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const bx = hash(i * 7 + 1) * 90 + 5;
        const by = hash(i * 13 + 2) * 80 + 10;
        const spd = 0.4 + hash(i * 3 + 5) * 1.2;
        const ph = hash(i * 11 + 3) * Math.PI * 2;
        const sz = 3 + hash(i * 17 + 4) * 7;
        const t = (frame / fps) * spd;
        const ox = Math.sin(t + ph) * 25;
        const oy = Math.cos(t * 0.7 + ph) * 18;
        const pulse = 0.3 + (Math.sin(t * 2.5 + ph) * 0.35 + 0.35);

        return (
          <div key={i} style={{
            position: 'absolute',
            left: `calc(${bx}% + ${ox}px)`,
            top: `calc(${by}% + ${oy}px)`,
            width: sz, height: sz,
            borderRadius: '50%',
            backgroundColor: color,
            opacity: pulse * intensity * fadeIn * fadeOut,
            boxShadow: `0 0 ${sz * 3}px ${sz * 1.5}px ${color}`,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ── Petals: elliptical shapes drifting diagonally ───────────────────────────
const Petals: React.FC<{ count: number; color: string; intensity: number }> = ({
  count, color, intensity,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const gOut = interpolate(frame, [durationInFrames - fps * 0.5, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: count }, (_, i) => {
        const sx = hash(i * 7 + 1) * 110 - 5;
        const spd = 0.3 + hash(i * 3 + 5) * 0.5;
        const ph = hash(i * 11 + 3) * Math.PI * 2;
        const sz = 5 + hash(i * 17 + 4) * 9;
        const delay = hash(i * 19 + 6) * durationInFrames * 0.6;
        const elapsed = Math.max(0, frame - delay);
        const t = (elapsed / fps) * spd;
        const x = sx + Math.sin(t * 1.3 + ph) * 12 + t * 8;
        const y = -5 + t * 35;
        const rot = t * 50 + ph * 57.3;
        const fIn = interpolate(frame, [delay, delay + fps * 0.4], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        if (y > 110) return null;

        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${x}%`, top: `${y}%`,
            width: sz, height: sz * 0.55,
            borderRadius: '50%',
            backgroundColor: color,
            opacity: fIn * gOut * intensity * 0.75,
            transform: `rotate(${rot}deg)`,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ── Sparkles: brief cross-shaped flashes ────────────────────────────────────
const Sparkles: React.FC<{ count: number; color: string; intensity: number }> = ({
  count, color, intensity,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const x = hash(i * 7 + 1) * 90 + 5;
        const y = hash(i * 13 + 2) * 85 + 5;
        const sz = 6 + hash(i * 17 + 4) * 10;
        const cycle = Math.round(fps * (1.2 + hash(i * 23 + 8) * 2));
        const off = Math.round(hash(i * 29 + 9) * durationInFrames);
        const cf = ((frame - off) % cycle + cycle) % cycle;
        const alpha = interpolate(cf, [0, cycle * 0.15, cycle * 0.4, cycle], [0, 1, 0.2, 0], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        const scale = interpolate(cf, [0, cycle * 0.25, cycle], [0.3, 1, 0.6], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });

        return (
          <div key={i} style={{
            position: 'absolute', left: `${x}%`, top: `${y}%`,
            width: sz, height: sz,
            opacity: alpha * intensity,
            transform: `scale(${scale}) rotate(45deg)`,
          }}>
            <div style={{
              position: 'absolute', width: '100%', height: 2,
              top: '50%', marginTop: -1,
              backgroundColor: color, borderRadius: 1,
              boxShadow: `0 0 ${sz * 0.8}px ${color}`,
            }} />
            <div style={{
              position: 'absolute', width: 2, height: '100%',
              left: '50%', marginLeft: -1,
              backgroundColor: color, borderRadius: 1,
              boxShadow: `0 0 ${sz * 0.8}px ${color}`,
            }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ── Mist: translucent gradient layers drifting ──────────────────────────────
const MistLayer: React.FC<{ count: number; color: string; intensity: number }> = ({
  count, color, intensity,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layers = Math.min(count, 5);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: layers }, (_, i) => {
        const baseY = 55 + hash(i * 7 + 1) * 35;
        const spd = 0.8 + hash(i * 13 + 2) * 1.2;
        const drift = ((frame / fps) * spd * 3) % 200 - 50;
        const pulse = 0.08 + Math.sin(frame / fps * 0.4 + i * 1.8) * 0.05;

        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${drift}%`, top: `${baseY}%`,
            width: '160%', height: '25%',
            background: `radial-gradient(ellipse at center, rgba(255,255,255,${pulse}) 0%, transparent 70%)`,
            opacity: intensity,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ── Light Rays: angled gradient beams ───────────────────────────────────────
const LightRays: React.FC<{ count: number; color: string; intensity: number }> = ({
  count, color, intensity,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rays = Math.min(count, 5);
  const gIn = interpolate(frame, [0, fps * 1.2], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: rays }, (_, i) => {
        const angle = -35 + hash(i * 7 + 1) * 25;
        const xPos = 15 + hash(i * 13 + 2) * 65;
        const width = 4 + hash(i * 17 + 3) * 8;
        const pulse = 0.06 + Math.sin(frame / fps * 0.6 + i * 2.2) * 0.04;

        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${xPos}%`, top: '-10%',
            width: `${width}%`, height: '120%',
            background: `linear-gradient(180deg, rgba(255,255,240,${pulse}) 0%, transparent 80%)`,
            transform: `rotate(${angle}deg)`,
            transformOrigin: 'top center',
            opacity: intensity * gIn,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ── Main Export ──────────────────────────────────────────────────────────────
export const ParticleOverlay: React.FC<ParticleOverlayProps> = ({
  type, count = 20, color = '#FFE082', intensity = 0.6,
}) => {
  const renderers: Record<ParticleType, React.ReactElement> = {
    fireflies: <Fireflies count={count} color={color} intensity={intensity} />,
    petals: <Petals count={count} color={color} intensity={intensity} />,
    sparkles: <Sparkles count={count} color={color} intensity={intensity} />,
    mist: <MistLayer count={count} color={color} intensity={intensity} />,
    lightRays: <LightRays count={count} color={color} intensity={intensity} />,
  };
  return renderers[type] ?? null;
};
