/**
 * AnimeScene — Cinematic image scene with camera motion + crossfade
 * Supports multi-image crossfade, 8 camera motions, particles, vignette, lighting.
 */
import React from 'react';
import {
  AbsoluteFill, Img,
  interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import { ParticleOverlay, type ParticleType } from './ParticleOverlay';

function resolveAsset(src: string): string {
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) return src;
  return staticFile(src.replace(/^file:\/\/\/?/, ''));
}

export type CameraMotion =
  | 'zoom-in' | 'zoom-out'
  | 'pan-left' | 'pan-right'
  | 'ken-burns' | 'drift-up' | 'drift-down'
  | 'parallax' | 'static';

export interface AnimeSceneProps {
  images: string[];
  animation?: CameraMotion;
  particles?: ParticleType;
  particleColor?: string;
  particleCount?: number;
  particleIntensity?: number;
  bgColor?: string;
  vignette?: boolean;
  lightingFrom?: string;
  lightingTo?: string;
  sceneDurationSeconds?: number;
}

function useCamera(motion: CameraMotion, totalFrames: number) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, totalFrames], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  let s = 1, tx = 0, ty = 0;
  switch (motion) {
    case 'zoom-in':   s = 1 + p * 0.15; break;
    case 'zoom-out':  s = 1.15 - p * 0.15; break;
    case 'pan-left':  tx = interpolate(p, [0, 1], [35, -35]); s = 1.12; break;
    case 'pan-right': tx = interpolate(p, [0, 1], [-35, 35]); s = 1.12; break;
    case 'ken-burns':
      s = 1 + p * 0.18;
      tx = interpolate(p, [0, 1], [0, -22]);
      ty = interpolate(p, [0, 1], [0, -14]);
      break;
    case 'drift-up':   ty = interpolate(p, [0, 1], [22, -22]); s = 1.1; break;
    case 'drift-down': ty = interpolate(p, [0, 1], [-22, 22]); s = 1.1; break;
    case 'parallax':
      ty = interpolate(p, [0, 1], [14, -14]);
      tx = interpolate(p, [0, 1], [6, -6]);
      s = 1.12; break;
    default: s = 1.02;
  }
  return { scale: s, translateX: tx, translateY: ty };
}

const Vignette: React.FC = () => (
  <AbsoluteFill style={{
    background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.6) 100%)',
    pointerEvents: 'none',
  }} />
);

export const AnimeScene: React.FC<AnimeSceneProps> = ({
  images,
  animation = 'ken-burns',
  particles,
  particleColor = '#FFE082',
  particleCount = 20,
  particleIntensity = 0.6,
  bgColor = '#0A0A1A',
  vignette = true,
  lightingFrom,
  lightingTo,
  sceneDurationSeconds,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const dur = sceneDurationSeconds ? Math.round(sceneDurationSeconds * fps) : durationInFrames;
  const { scale, translateX, translateY } = useCamera(animation, dur);
  const n = images.length;
  const xfade = Math.round(fps * 1.2);

  const opacity = (idx: number): number => {
    const scIn = spring({ frame, fps, config: { damping: 18, stiffness: 80 } });
    const scOut = interpolate(frame, [dur - 10, dur], [1, 0.25], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    if (n <= 1) return scIn * scOut;
    const seg = dur / n;
    const segStart = idx * seg;
    const segEnd = segStart + seg;
    const fIn = idx === 0 ? scIn : interpolate(frame, [segStart - xfade, segStart], [0, 1], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    const fOut = idx === n - 1 ? scOut : interpolate(frame, [segEnd - xfade, segEnd], [1, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    return Math.max(0, Math.min(1, fIn * fOut));
  };

  const lp = interpolate(frame, [0, dur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const lightAlpha = lightingFrom && lightingTo
    ? interpolate(lp, [0, 0.3, 0.7, 1], [0, 0.25, 0.25, 0.1], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: bgColor }}>
      {images.map((src, i) => (
        <AbsoluteFill key={i}>
          <Img src={resolveAsset(src)} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            opacity: opacity(i),
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            willChange: 'transform, opacity',
          }} />
        </AbsoluteFill>
      ))}
      {lightingFrom && lightingTo && (
        <AbsoluteFill style={{
          background: `linear-gradient(135deg, ${lightingFrom}, ${lightingTo})`,
          opacity: lightAlpha, pointerEvents: 'none',
        }} />
      )}
      {vignette && <Vignette />}
      {particles && (
        <ParticleOverlay type={particles} count={particleCount}
          color={particleColor} intensity={particleIntensity} />
      )}
    </AbsoluteFill>
  );
};
