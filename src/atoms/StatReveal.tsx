/**
 * StatReveal — Animated number counter with label
 * Counts from 0 to target value with easing.
 */
import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../motion/tokens';

export interface StatRevealProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  color?: string;
  labelColor?: string;
  delayFrames?: number;
}

export const StatReveal: React.FC<StatRevealProps> = ({
  value,
  label,
  suffix = '',
  prefix = '',
  decimals = 0,
  color = COLORS.accent,
  labelColor = COLORS.textPrimary,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const countDuration = fps * 1.5;
  const progress = interpolate(local, [0, countDuration], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const current = progress * value;
  const display = `${prefix}${current.toFixed(decimals)}${suffix}`;

  const opacity = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const scale = interpolate(local, [0, 12], [0.8, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const labelOp = interpolate(local, [8, 18], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center',
      opacity,
    }}>
      <div style={{
        transform: `scale(${scale})`,
        textAlign: 'center',
      }}>
        <div style={{
          color,
          fontSize: FONTS.hero.fontSize,
          fontWeight: FONTS.hero.fontWeight,
          fontFamily: "'Impact', 'Arial Black', sans-serif",
          letterSpacing: -2,
        }}>
          {display}
        </div>
        <div style={{
          color: labelColor,
          fontSize: FONTS.support.fontSize,
          fontWeight: FONTS.support.fontWeight,
          textTransform: 'uppercase' as const,
          letterSpacing: 4,
          marginTop: 8,
          opacity: labelOp,
        }}>
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
