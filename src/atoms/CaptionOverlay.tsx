/**
 * CaptionOverlay — TikTok-style word-level captions
 * Highlights the current word based on ms timestamps.
 * Groups words into pages for readability.
 */
import React from 'react';
import {
  AbsoluteFill, Sequence,
  interpolate, spring,
  useCurrentFrame, useVideoConfig,
} from 'remotion';

export interface WordCaption {
  word: string;
  startMs: number;
  endMs: number;
}

export interface CaptionOverlayProps {
  words: WordCaption[];
  wordsPerPage?: number;
  fontSize?: number;
  color?: string;
  highlightColor?: string;
  bgColor?: string;
  fontFamily?: string;
}

interface CaptionPage {
  words: WordCaption[];
  startMs: number;
  endMs: number;
}

function paginate(words: WordCaption[], perPage: number): CaptionPage[] {
  const pages: CaptionPage[] = [];
  for (let i = 0; i < words.length; i += perPage) {
    const slice = words.slice(i, i + perPage);
    if (!slice.length) continue;
    pages.push({
      words: slice,
      startMs: slice[0].startMs,
      endMs: slice[slice.length - 1].endMs,
    });
  }
  return pages;
}

const PageView: React.FC<{
  page: CaptionPage;
  fontSize: number;
  color: string;
  highlightColor: string;
  bgColor: string;
  fontFamily: string;
}> = ({ page, fontSize, color, highlightColor, bgColor, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;

  const entrance = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const slideY = interpolate(entrance, [0, 1], [20, 0]);

  return (
    <AbsoluteFill style={{
      justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 80,
    }}>
      <div style={{
        opacity: entrance,
        transform: `translateY(${slideY}px)`,
        backgroundColor: bgColor,
        borderRadius: 12,
        padding: '14px 28px',
        maxWidth: '80%',
        textAlign: 'center',
      }}>
        <span style={{
          fontSize, fontWeight: 700, fontFamily, lineHeight: 1.4, whiteSpace: 'pre-wrap',
        }}>
          {page.words.map((w, j) => {
            const active = w.startMs <= nowMs && w.endMs > nowMs;
            const past = w.endMs <= nowMs;
            return (
              <span key={`${w.startMs}-${j}`} style={{
                color: active ? highlightColor : past ? color : `${color}99`,
                textShadow: active
                  ? `0 0 20px ${highlightColor}66, 0 2px 4px rgba(0,0,0,0.5)`
                  : '0 2px 4px rgba(0,0,0,0.5)',
              }}>
                {w.word}{j < page.words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const CaptionOverlay: React.FC<CaptionOverlayProps> = ({
  words,
  wordsPerPage = 6,
  fontSize = 42,
  color = '#F8FAFC',
  highlightColor = '#F5E500',
  bgColor = 'rgba(0, 0, 0, 0.75)',
  fontFamily = "Inter, system-ui, sans-serif",
}) => {
  const { fps } = useVideoConfig();
  const pages = paginate(words, wordsPerPage);

  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const from = Math.round((page.startMs / 1000) * fps);
        const nextStart = pages[i + 1]?.startMs ?? page.endMs + 500;
        const dur = Math.max(1, Math.round(((nextStart - page.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <PageView
              page={page} fontSize={fontSize}
              color={color} highlightColor={highlightColor}
              bgColor={bgColor} fontFamily={fontFamily}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
