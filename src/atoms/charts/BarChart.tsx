/**
 * BarChart — Animated horizontal/vertical bar chart
 * Bars grow from 0 to target with staggered timing.
 */
import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../../motion/tokens';

export interface BarData {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  data: BarData[];
  title?: string;
  maxValue?: number;
  horizontal?: boolean;
  showValues?: boolean;
  barColor?: string;
  delayFrames?: number;
  staggerFrames?: number;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  title,
  maxValue,
  horizontal = true,
  showValues = true,
  barColor = COLORS.accent,
  delayFrames = 0,
  staggerFrames = 6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = maxValue ?? Math.max(...data.map(d => d.value));
  const growDuration = fps * 1;

  const titleOp = interpolate(frame, [delayFrames, delayFrames + 12], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center',
      backgroundColor: COLORS.background, padding: 80,
    }}>
      {title && (
        <div style={{
          position: 'absolute', top: 80,
          color: COLORS.textPrimary,
          fontSize: FONTS.support.fontSize,
          fontWeight: FONTS.support.fontWeight,
          textTransform: 'uppercase' as const,
          letterSpacing: 4,
          opacity: titleOp,
        }}>{title}</div>
      )}

      <div style={{
        display: 'flex',
        flexDirection: horizontal ? 'column' : 'row',
        gap: horizontal ? 16 : 24,
        alignItems: horizontal ? 'stretch' : 'flex-end',
        width: horizontal ? '70%' : undefined,
        height: horizontal ? undefined : '60%',
      }}>
        {data.map((item, i) => {
          const barDelay = delayFrames + i * staggerFrames;
          const local = Math.max(0, frame - barDelay);
          const pct = interpolate(local, [0, growDuration], [0, item.value / max], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const labelOp = interpolate(local, [0, 8], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const color = item.color ?? barColor;

          if (horizontal) {
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 120, textAlign: 'right',
                  color: COLORS.textPrimary, fontSize: 16, fontWeight: 600,
                  opacity: labelOp,
                }}>{item.label}</div>
                <div style={{
                  flex: 1, height: 28, backgroundColor: '#1a1a2e',
                  borderRadius: 4, overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${pct * 100}%`, height: '100%',
                    backgroundColor: color, borderRadius: 4,
                    boxShadow: `0 0 12px ${color}44`,
                  }} />
                </div>
                {showValues && (
                  <div style={{
                    width: 60, color, fontSize: 18, fontWeight: 700,
                    opacity: labelOp,
                  }}>
                    {Math.round(pct * max)}
                  </div>
                )}
              </div>
            );
          }
          // Vertical bars
          return (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 8, flex: 1,
            }}>
              {showValues && (
                <div style={{
                  color, fontSize: 16, fontWeight: 700, opacity: labelOp,
                }}>{Math.round(pct * max)}</div>
              )}
              <div style={{
                width: 40, height: '100%',
                backgroundColor: '#1a1a2e', borderRadius: 4,
                display: 'flex', alignItems: 'flex-end', overflow: 'hidden',
              }}>
                <div style={{
                  width: '100%', height: `${pct * 100}%`,
                  backgroundColor: color, borderRadius: 4,
                  boxShadow: `0 0 12px ${color}44`,
                }} />
              </div>
              <div style={{
                color: COLORS.textPrimary, fontSize: 13, opacity: labelOp,
                textAlign: 'center',
              }}>{item.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
