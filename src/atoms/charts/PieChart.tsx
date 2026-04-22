/**
 * PieChart — Animated SVG donut/pie chart
 * Segments grow clockwise with staggered timing.
 */
import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../../motion/tokens';

export interface PieSegment {
  label: string;
  value: number;
  color: string;
}

export interface PieChartProps {
  data: PieSegment[];
  title?: string;
  size?: number;
  donut?: boolean;
  showLabels?: boolean;
  showValues?: boolean;
  delayFrames?: number;
}

const PALETTE = ['#F5E500', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];

export const PieChart: React.FC<PieChartProps> = ({
  data,
  title,
  size = 300,
  donut = true,
  showLabels = true,
  showValues = true,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = data.reduce((s, d) => s + d.value, 0);
  const growDuration = fps * 1.8;
  const local = Math.max(0, frame - delayFrames);

  const drawPct = interpolate(local, [0, growDuration], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.4;
  const innerR = donut ? r * 0.55 : 0;

  let cumAngle = -Math.PI / 2; // Start from top

  const titleOp = interpolate(frame, [delayFrames, delayFrames + 12], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center',
      backgroundColor: COLORS.background,
    }}>
      {title && (
        <div style={{
          position: 'absolute', top: 60,
          color: COLORS.textPrimary,
          fontSize: FONTS.support.fontSize,
          fontWeight: FONTS.support.fontWeight,
          textTransform: 'uppercase' as const,
          letterSpacing: 4,
          opacity: titleOp,
        }}>{title}</div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.map((seg, i) => {
            const angle = (seg.value / total) * 2 * Math.PI * drawPct;
            const startAngle = cumAngle;
            cumAngle += (seg.value / total) * 2 * Math.PI * drawPct;

            if (angle < 0.01) return null;

            const x1 = cx + r * Math.cos(startAngle);
            const y1 = cy + r * Math.sin(startAngle);
            const x2 = cx + r * Math.cos(startAngle + angle);
            const y2 = cy + r * Math.sin(startAngle + angle);
            const ix1 = cx + innerR * Math.cos(startAngle + angle);
            const iy1 = cy + innerR * Math.sin(startAngle + angle);
            const ix2 = cx + innerR * Math.cos(startAngle);
            const iy2 = cy + innerR * Math.sin(startAngle);
            const large = angle > Math.PI ? 1 : 0;
            const color = seg.color || PALETTE[i % PALETTE.length];

            const d = donut
              ? `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 ${large} 0 ${ix2} ${iy2} Z`
              : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;

            return (
              <path key={i} d={d}
                fill={color}
                stroke={COLORS.background}
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {/* Legend */}
        {showLabels && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.map((seg, i) => {
              const legOp = interpolate(local, [i * 8 + 15, i * 8 + 25], [0, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
              });
              const color = seg.color || PALETTE[i % PALETTE.length];
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  opacity: legOp,
                }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: 3,
                    backgroundColor: color,
                  }} />
                  <span style={{
                    color: COLORS.textPrimary, fontSize: 16, fontWeight: 500,
                  }}>{seg.label}</span>
                  {showValues && (
                    <span style={{
                      color: color, fontSize: 16, fontWeight: 700,
                      marginLeft: 4,
                    }}>{Math.round((seg.value / total) * 100)}%</span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
