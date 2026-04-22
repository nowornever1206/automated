/**
 * LineChart — Animated SVG line chart with progressive draw
 * Line draws from left to right, dots appear at data points.
 */
import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../../motion/tokens';

export interface LinePoint {
  label: string;
  value: number;
}

export interface LineChartProps {
  data: LinePoint[];
  title?: string;
  lineColor?: string;
  dotColor?: string;
  maxValue?: number;
  showDots?: boolean;
  showLabels?: boolean;
  delayFrames?: number;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  title,
  lineColor = COLORS.accent,
  dotColor = '#FFFFFF',
  maxValue,
  showDots = true,
  showLabels = true,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = maxValue ?? Math.max(...data.map(d => d.value)) * 1.1;
  const drawDuration = fps * 2;

  const W = 900, H = 400;
  const padL = 60, padR = 40, padT = 40, padB = 60;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  const local = Math.max(0, frame - delayFrames);
  const drawPct = interpolate(local, [0, drawDuration], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const points = data.map((d, i) => ({
    x: padL + (i / (data.length - 1)) * chartW,
    y: padT + chartH - (d.value / max) * chartH,
    label: d.label,
    value: d.value,
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const totalLen = points.reduce((sum, p, i) => {
    if (i === 0) return 0;
    const prev = points[i - 1];
    return sum + Math.sqrt((p.x - prev.x) ** 2 + (p.y - prev.y) ** 2);
  }, 0);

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
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75, 1].map(pct => (
          <line key={pct}
            x1={padL} x2={W - padR}
            y1={padT + chartH * (1 - pct)} y2={padT + chartH * (1 - pct)}
            stroke="#333" strokeWidth={1} strokeDasharray="4 4" />
        ))}
        {/* Animated line */}
        <path d={pathD}
          fill="none" stroke={lineColor} strokeWidth={3}
          strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - drawPct)}
        />
        {/* Glow line */}
        <path d={pathD}
          fill="none" stroke={lineColor} strokeWidth={6}
          strokeLinecap="round" strokeLinejoin="round"
          opacity={0.2}
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - drawPct)}
        />
        {/* Dots */}
        {showDots && points.map((p, i) => {
          const dotProgress = interpolate(drawPct, [i / (data.length - 1), i / (data.length - 1) + 0.05], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          return (
            <circle key={i}
              cx={p.x} cy={p.y} r={5 * dotProgress}
              fill={dotColor} stroke={lineColor} strokeWidth={2}
            />
          );
        })}
        {/* Labels */}
        {showLabels && points.map((p, i) => {
          const labelProg = interpolate(drawPct, [i / (data.length - 1), i / (data.length - 1) + 0.08], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          return (
            <text key={i} x={p.x} y={H - 12}
              fill="#888" fontSize={13} textAnchor="middle"
              opacity={labelProg}
            >{p.label}</text>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
