import React from 'react';
import { AbsoluteFill } from 'remotion';

type CinematicOverlaysProps = {
  grainOpacity?: number;
  vignetteOpacity?: number;
};

export const CinematicOverlays: React.FC<CinematicOverlaysProps> = ({
  grainOpacity = 0.06,
  vignetteOpacity = 0.5,
}) => {
  return (
    <>
      <AbsoluteFill style={{ pointerEvents: 'none', opacity: grainOpacity, mixBlendMode: 'overlay' }}>
        <svg width="100%" height="100%">
          <filter id="cinematic-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" seed={42} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cinematic-grain)" />
        </svg>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,${vignetteOpacity}) 100%)`,
        }}
      />
    </>
  );
};
