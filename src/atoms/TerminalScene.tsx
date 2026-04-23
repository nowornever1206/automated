/**
 * TerminalScene — Animated code terminal with typing effect
 * Shows code lines appearing one by one with cursor blink.
 */
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../motion/tokens';

export interface TerminalLine {
  text: string;
  color?: string;
  isCommand?: boolean;
  isOutput?: boolean;
}

export interface TerminalSceneProps {
  lines: TerminalLine[];
  title?: string;
  framesPerLine?: number;
  bgColor?: string;
  promptChar?: string;
}

export const TerminalScene: React.FC<TerminalSceneProps> = ({
  lines,
  title = 'Terminal',
  framesPerLine = 20,
  bgColor = '#1a1a2e',
  promptChar = '$ ',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerH = 36;
  const cursorBlink = Math.sin(frame / fps * Math.PI * 2) > 0;
  const lastVisibleIndex = lines.reduce((lastIndex, _line, index) => {
    const start = index * framesPerLine;
    const progress = interpolate(frame, [start, start + framesPerLine * 0.6], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return progress > 0 ? index : lastIndex;
  }, -1);

  return (
    <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center',
      backgroundColor: COLORS.background,
      padding: 80,
    }}>
      <div style={{
        width: '85%', maxWidth: 1200,
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
      }}>
        {/* Title bar */}
        <div style={{
          height: headerH, backgroundColor: '#2d2d44',
          display: 'flex', alignItems: 'center', padding: '0 16px', gap: 8,
        }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ff5f57' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#febc2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#28c840' }} />
          <span style={{
            color: '#888', fontSize: 13, marginLeft: 12, fontFamily: 'monospace',
          }}>{title}</span>
        </div>

        {/* Terminal body */}
        <div style={{
          backgroundColor: bgColor,
          padding: '24px 28px',
          minHeight: 300,
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
          fontSize: 16, lineHeight: 1.8,
        }}>
          {lines.map((line, i) => {
            const lineStart = i * framesPerLine;
            const lineProgress = interpolate(frame, [lineStart, lineStart + framesPerLine * 0.6], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });

            if (lineProgress <= 0) return null;

            const visibleChars = Math.floor(lineProgress * line.text.length);
            const displayed = line.text.slice(0, visibleChars);
            const isTyping = lineProgress < 1;
            const isLastVisible = i === lastVisibleIndex;

            return (
              <div key={i} style={{
                opacity: interpolate(lineProgress, [0, 0.1], [0, 1], {
                  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                }),
              }}>
                {line.isCommand && (
                  <span style={{ color: '#28c840' }}>{promptChar}</span>
                )}
                <span style={{
                  color: line.color || (line.isOutput ? '#aaa' : '#e0e0e0'),
                }}>
                  {displayed}
                </span>
                {isTyping && isLastVisible && cursorBlink && (
                  <span style={{
                    color: COLORS.accent,
                    fontWeight: 'bold',
                  }}>▋</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
