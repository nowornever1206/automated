import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type ArrowMeaning = 'cause-effect' | 'before-after' | 'compare' | 'process' | 'eye-guide' | 'emotional';

type Point = { x: number; y: number };

type MeaningArrowProps = {
  from: Point;
  to: Point;
  delay?: number;
  duration?: number;
  color?: string;
  thickness?: number;
  meaning?: ArrowMeaning;
};

export const MeaningArrow: React.FC<MeaningArrowProps> = ({
  from,
  to,
  delay = 0,
  duration = 14,
  color = '#F5E500',
  thickness = 3,
  meaning = 'eye-guide',
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const currentX = from.x + (to.x - from.x) * progress;
  const currentY = from.y + (to.y - from.y) * progress;
  const angle = Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);
  const semanticOpacity = meaning === 'emotional' ? 0.92 : 0.8;

  return (
    <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <line x1={from.x} y1={from.y} x2={currentX} y2={currentY} stroke={color} strokeWidth={thickness} opacity={semanticOpacity} />
      {progress > 0.98 ? (
        <g transform={`translate(${to.x}, ${to.y}) rotate(${angle})`}>
          <polygon points="0,0 -18,8 -18,-8" fill={color} opacity={semanticOpacity} />
        </g>
      ) : null}
    </svg>
  );
};
