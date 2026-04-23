import React from 'react';
import { AbsoluteFill } from 'remotion';

type SceneFrameProps = {
  children: React.ReactNode;
  background?: string;
  maxWidth?: number;
  padding?: number;
};

export const SceneFrame: React.FC<SceneFrameProps> = ({
  children,
  background = '#000000',
  maxWidth = 1720,
  padding = 80,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding,
      }}
    >
      <div style={{ width: '100%', maxWidth }}>{children}</div>
    </AbsoluteFill>
  );
};
