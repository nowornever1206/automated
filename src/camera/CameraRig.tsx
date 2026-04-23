import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export type CameraMode = 'static' | 'drift' | 'push' | 'parallax';

type CameraRigProps = {
  children: React.ReactNode;
  mode?: CameraMode;
  startScale?: number;
  endScale?: number;
  strength?: number;
};

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  mode = 'drift',
  startScale = 1,
  endScale = 1.04,
  strength = 0.02,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 300], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'extend',
  });

  const baseScale = mode === 'static' ? 1 : interpolate(t, [0, 1], [startScale, endScale]);

  const driftX = mode === 'drift' || mode === 'parallax' ? Math.sin(frame / 90) * 14 * strength : 0;
  const driftY = mode === 'drift' || mode === 'parallax' ? Math.cos(frame / 120) * 10 * strength : 0;

  const pushBoost = mode === 'push' ? interpolate(frame, [0, 45], [0, 0.03], { extrapolateRight: 'clamp' }) : 0;
  const parallaxTilt = mode === 'parallax' ? Math.sin(frame / 60) * 0.6 : 0;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${driftX}px, ${driftY}px) scale(${baseScale + pushBoost}) rotate(${parallaxTilt}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
