import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img, staticFile } from 'remotion';

// ═══════════════════════════════════════════════════════════════════
// CORE DNA — Locked (cloned from TheHook)
// ═══════════════════════════════════════════════════════════════════
const C = {
  bg: '#0A0A0C',
  white: '#FFFFFF',
  yellow: '#F5E500',
  red: '#CC0000',
  darkRed: '#330000',
  green: '#22C55E',
};

// ── Film Grain ──
const FilmGrain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, zIndex: 999, pointerEvents: 'none', opacity: 0.05 }}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={f * 3} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
};

// ── Vignette ──
const Vignette: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 998, pointerEvents: 'none',
    background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)' }} />
);

// ── Cinematic Scene Wrapper (zoom + cross-fade) ──
const Scene: React.FC<{ children: React.ReactNode; start: number; dur: number }> = ({ children, start, dur }) => {
  const frame = useCurrentFrame();
  const end = start + dur;
  if (frame < start || frame >= end) return null;
  const local = frame - start;
  const zoom = interpolate(local, [0, dur], [1, 1.04], { extrapolateRight: 'clamp' });
  const fadeIn = interpolate(local, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(local, [dur - 8, dur], [1, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, opacity: fadeIn * fadeOut, transform: `scale(${zoom})` }}>
      {children}
    </AbsoluteFill>
  );
};

// ── SVG Icon ──
const Icon: React.FC<{ src: string; w?: number; op?: number; glow?: number }> = ({ src, w = 300, op = 1, glow = 0.5 }) => (
  <div style={{ opacity: op, display: 'flex', justifyContent: 'center' }}>
    <Img src={src} style={{ width: w,
      filter: `invert(1) drop-shadow(0 0 10px rgba(255,255,255,${glow})) drop-shadow(0 0 25px rgba(255,255,255,${glow * 0.3}))` }} />
  </div>
);

// ── Text Animations ──
const BlurReveal: React.FC<{ text: string; color?: string; size?: number; delay?: number; glow?: boolean; style?: React.CSSProperties }> =
  ({ text, color = C.white, size = 60, delay = 0, glow = false, style = {} }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const blur = interpolate(f, [delay, delay + 18], [15, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <div style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 3, textAlign: 'center',
        textTransform: 'uppercase' as const, lineHeight: 1.3, opacity: op,
        filter: `blur(${blur}px)${glow ? ` drop-shadow(0 0 20px ${color}) drop-shadow(0 0 40px ${color})` : ''}`,
        ...style }}>
        {text}
      </div>
    );
  };

const ScalePunch: React.FC<{ text: string; color?: string; size?: number; delay?: number }> =
  ({ text, color = C.red, size = 140, delay = 0 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const s = interpolate(f, [delay, delay + 8], [3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    return (
      <div style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 8, textAlign: 'center',
        textTransform: 'uppercase' as const, opacity: op, transform: `scale(${s})`,
        filter: `drop-shadow(0 0 30px ${color}) drop-shadow(0 0 60px ${color})` }}>
        {text}
      </div>
    );
  };

const WordByWord: React.FC<{ words: string[]; color?: string; size?: number; startDelay?: number; glow?: boolean }> =
  ({ words, color = C.yellow, size = 64, startDelay = 0, glow = false }) => {
    const f = useCurrentFrame();
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18 }}>
        {words.map((word, i) => {
          const d = startDelay + i * 5;
          const op = interpolate(f, [d, d + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const y = interpolate(f, [d, d + 8], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
          return (
            <span key={i} style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 3,
              textTransform: 'uppercase' as const, opacity: op, transform: `translateY(${y}px)`, display: 'inline-block',
              filter: glow ? `drop-shadow(0 0 15px ${color})` : 'none' }}>
              {word}
            </span>
          );
        })}
      </div>
    );
  };

// ── Flowchart Badge ──
const Badge: React.FC<{ text: string; delay: number; strikeDelay?: number; color?: string }> =
  ({ text, delay, strikeDelay, color = C.white }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const x = interpolate(f, [delay, delay + 10], [-30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    const strikeW = strikeDelay ? interpolate(f, [strikeDelay, strikeDelay + 6], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
    const strikeOp = strikeDelay ? interpolate(f, [strikeDelay, strikeDelay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
    return (
      <div style={{ opacity: op, transform: `translateX(${x}px)`, position: 'relative', display: 'inline-block' }}>
        <div style={{ padding: '10px 28px', border: `2px solid ${color}`, color, fontSize: 30, fontWeight: 900,
          letterSpacing: 2, textTransform: 'uppercase' as const }}>
          {text}
        </div>
        {strikeDelay && (
          <div style={{ position: 'absolute', top: '50%', left: 0, width: `${strikeW}%`, height: 3,
            backgroundColor: C.red, opacity: strikeOp, transform: 'translateY(-50%)' }} />
        )}
      </div>
    );
  };

// ── Counter Animation ──
const Counter: React.FC<{ target: number; color?: string; size?: number; delay?: number; suffix?: string }> =
  ({ target, color = C.yellow, size = 120, delay = 0, suffix = '' }) => {
    const f = useCurrentFrame();
    const progress = interpolate(f, [delay, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    const value = Math.round(target * progress);
    const op = interpolate(f, [delay, delay + 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <div style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 4, textAlign: 'center', opacity: op,
        filter: `drop-shadow(0 0 25px ${color}) drop-shadow(0 0 50px ${color})` }}>
        {value.toLocaleString()}{suffix}
      </div>
    );
  };

// ═══════════════════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════════════════
const ICONS = {
  person: staticFile("icons/Business Pictograms/employee-svgrepo-com.svg"),
  lecture: staticFile("icons/Business Pictograms/lecture-conference-svgrepo-com.svg"),
  celebration: staticFile("icons/Business Pictograms/celebration-businessmen-svgrepo-com.svg"),
  meeting: staticFile("icons/Business Pictograms/meeting-svgrepo-com.svg"),
};

// ═══════════════════════════════════════════════════════════════════
// 12 SCENES — "THE HOOK" FULL SCRIPT (82 seconds = 2460 frames @ 30fps)
// ═══════════════════════════════════════════════════════════════════

// Timeline (frames): 0  150  390  480  600  780  1020  1140  1380  1560  1860  2100  2460
const T = [0,   150,  390,  480,  600,  780, 1020, 1140, 1380, 1560, 1860, 2100];
const D = [150,  240,   90,  120,  180,  240,  120,  240,  180,  300,  240,  360];

// ── Scene 1: "YOU ARE WATCHING THIS BECAUSE YOU WANT TO CHANGE" ──
const S1: React.FC = () => (
  <Scene start={T[0]} dur={D[0]}>
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '0 200px' }}>
      <WordByWord words={['YOU','ARE','WATCHING','THIS','BECAUSE','YOU','WANT','TO','CHANGE']} color={C.yellow} size={64} startDelay={5} glow />
    </div>
  </Scene>
);

// ── Scene 2: Self-help books, saved videos ──
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const local = f - T[1];
  const iconOp = interpolate(local, [5, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const iconY = interpolate(local, [5, 18], [25, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <Scene start={T[1]} dur={D[1]}>
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${iconY}px)` }}>
        <Icon src={ICONS.lecture} w={380} op={iconOp} glow={0.4} />
      </div>
      <div style={{ position: 'absolute', bottom: 320, left: 0, right: 0 }}>
        <BlurReveal text="SELF-HELP BOOKS" color={C.white} size={44} delay={T[1] + 20} />
      </div>
      <div style={{ position: 'absolute', bottom: 240, left: 0, right: 0 }}>
        <BlurReveal text="BUILD DISCIPLINE" color={C.white} size={38} delay={T[1] + 40} />
      </div>
      <div style={{ position: 'absolute', bottom: 175, left: 0, right: 0 }}>
        <BlurReveal text="PLAN YOUR LIFE" color={C.white} size={38} delay={T[1] + 55} />
      </div>
      <div style={{ position: 'absolute', bottom: 110, left: 0, right: 0 }}>
        <BlurReveal text="WAKE UP AT 5 AM" color={C.white} size={38} delay={T[1] + 70} />
      </div>
    </Scene>
  );
};

// ── Scene 3: "ONE MORE VIDEO... ONE MORE BOOK..." ──
const S3: React.FC = () => (
  <Scene start={T[2]} dur={D[2]}>
    <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
      <BlurReveal text="ONE MORE VIDEO..." color={C.white} size={50} delay={T[2] + 5} />
      <BlurReveal text="ONE MORE BOOK..." color={C.white} size={50} delay={T[2] + 25} />
    </div>
  </Scene>
);

// ── Scene 4: "WRONG." (Scale Punch) ──
const S4: React.FC = () => (
  <Scene start={T[3]} dur={D[3]}>
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <ScalePunch text="WRONG." color={C.red} size={160} delay={T[3] + 5} />
    </div>
  </Scene>
);

// ── Scene 5: "10,000 HOURS" with counter + character ──
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const local = f - T[4];
  const iconOp = interpolate(local, [5, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Scene start={T[4]} dur={D[4]}>
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 100 }}>
        <div style={{ flex: '0 0 auto' }}>
          <Icon src={ICONS.person} w={320} op={iconOp} glow={0.4} />
        </div>
        <div>
          <Counter target={10000} color={C.yellow} size={120} delay={T[4] + 10} />
          <BlurReveal text="HOURS" color={C.yellow} size={80} delay={T[4] + 18} glow style={{ marginTop: -10 }} />
          <BlurReveal text="MORE THAN 6 YEARS OF MY LIFE" color={C.white} size={28} delay={T[4] + 35} style={{ marginTop: 30, opacity: 0.8 }} />
        </div>
      </div>
    </Scene>
  );
};

// ── Scene 6: "I READ ALL THE BOOKS..." ──
const S6: React.FC = () => (
  <Scene start={T[5]} dur={D[5]}>
    <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '0 200px' }}>
      <BlurReveal text="I READ ALL THE BOOKS" color={C.white} size={44} delay={T[5] + 5} />
      <BlurReveal text="I WATCHED THOUSANDS OF VIDEOS" color={C.white} size={40} delay={T[5] + 30} />
      <BlurReveal text="I LISTENED TO EVERY PODCAST" color={C.white} size={40} delay={T[5] + 55} />
      <BlurReveal text="I LEARNED EVERY SKILL" color={C.white} size={40} delay={T[5] + 80} />
    </div>
  </Scene>
);

// ── Scene 7: "I TRIED EVERYTHING" + flowchart badges with strikethrough ──
const S7: React.FC = () => {
  const items = ['PRODUCTIVITY', 'MINDSET', 'MANIFESTING', 'ALL OF IT'];
  const offset = T[6];
  const badgeGap = 12;
  const firstBadge = offset + 15;
  const lastBadgeEnd = firstBadge + (items.length - 1) * badgeGap + 10;
  const strikePause = 20;
  const strikeGap = 8;
  return (
    <Scene start={T[6]} dur={D[6]}>
      <div style={{ position: 'absolute', top: 140, left: 0, right: 0 }}>
        <BlurReveal text="I TRIED EVERYTHING" color={C.yellow} size={56} delay={offset + 5} glow />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center', alignItems: 'center',
        position: 'absolute', top: 320, left: 200, right: 200, bottom: 200 }}>
        {items.map((item, i) => (
          <Badge key={i} text={item} delay={firstBadge + i * badgeGap} strikeDelay={lastBadgeEnd + strikePause + i * strikeGap} color={C.white} />
        ))}
      </div>
    </Scene>
  );
};

// ── Scene 8: "THE SHOCKING TRUTH" ──
const S8: React.FC = () => (
  <Scene start={T[7]} dur={D[7]}>
    <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 25, padding: '0 200px' }}>
      <BlurReveal text="AND THE SHOCKING TRUTH" color={C.yellow} size={56} delay={T[7] + 5} glow />
      <BlurReveal text="I REALIZED AFTER ALL THAT TIME" color={C.white} size={42} delay={T[7] + 40} />
      <BlurReveal text="IS THIS:" color={C.yellow} size={80} delay={T[7] + 80} glow />
    </div>
  </Scene>
);

// ── Scene 9: "YOU DON'T NEED 10,000 HOURS" ──
const S9: React.FC = () => (
  <Scene start={T[8]} dur={D[8]}>
    <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 15 }}>
      <BlurReveal text="YOU DON'T NEED" color={C.white} size={48} delay={T[8] + 5} />
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <BlurReveal text="10,000 HOURS" color={C.red} size={100} delay={T[8] + 20} glow />
        {/* Strikethrough over 10,000 */}
        <StrikeThrough delay={T[8] + 50} color={C.red} />
      </div>
      <BlurReveal text="TO CHANGE YOUR LIFE" color={C.white} size={48} delay={T[8] + 60} />
    </div>
  </Scene>
);

// ── Strikethrough helper ──
const StrikeThrough: React.FC<{ delay: number; color: string }> = ({ delay, color }) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [delay, delay + 10], [0, 110], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = interpolate(f, [delay, delay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: '50%', left: '-5%', width: `${w}%`, height: 5,
      backgroundColor: color, opacity: op, transform: 'translateY(-50%)',
      filter: `drop-shadow(0 0 8px ${color})` }} />
  );
};

// ── Scene 10: Split Screen 10,000 vs 500 ──
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const local = f - T[9];
  const leftOp = interpolate(local, [5, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightOp = interpolate(local, [50, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const strikeW = interpolate(local, [25, 40], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dividerH = interpolate(local, [0, 25], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Scene start={T[9]} dur={D[9]}>
      <div style={{ display: 'flex', height: '100%' }}>
        {/* Left — 10,000 (red, crossed out) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          opacity: leftOp, backgroundColor: 'rgba(50,0,0,0.3)' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ color: C.red, fontSize: 120, fontWeight: 900, letterSpacing: 4, opacity: 0.6 }}>10,000</div>
            <div style={{ position: 'absolute', top: '50%', left: '-5%', width: `${strikeW}%`, height: 5,
              backgroundColor: C.red, transform: 'translateY(-50%)', filter: `drop-shadow(0 0 8px ${C.red})` }} />
          </div>
          <div style={{ color: C.red, fontSize: 28, fontWeight: 700, marginTop: 15, opacity: 0.5 }}>HOURS</div>
        </div>

        {/* Divider */}
        <div style={{ width: 3, backgroundColor: C.white, opacity: 0.3, height: `${dividerH}%`, alignSelf: 'center' }} />

        {/* Right — 500 (yellow, glowing) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: rightOp }}>
          <Counter target={500} color={C.yellow} size={140} delay={T[9] + 55} />
          <div style={{ color: C.yellow, fontSize: 28, fontWeight: 700, marginTop: 15 }}>HOURS</div>
        </div>
      </div>
    </Scene>
  );
};

// ── Scene 11: "POINTED IN THE EXACT RIGHT DIRECTION" ──
const S11: React.FC = () => (
  <Scene start={T[10]} dur={D[10]}>
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '0 150px' }}>
      <WordByWord words={['POINTED','IN','THE','EXACT','RIGHT','DIRECTION']} color={C.yellow} size={72} startDelay={T[10] + 5} glow />
    </div>
  </Scene>
);

// ── Scene 12: "PERMANENTLY" (Scale Punch closing) ──
const S12: React.FC = () => {
  const f = useCurrentFrame();
  const local = f - T[11];
  const celebOp = interpolate(local, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Scene start={T[11]} dur={D[11]}>
      <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div style={{ opacity: celebOp, display: 'flex', justifyContent: 'center' }}>
          <Icon src={ICONS.celebration} w={280} op={celebOp} glow={0.6} />
        </div>
        <BlurReveal text="TO START CHANGING IT" color={C.white} size={48} delay={T[11] + 5} />
        <ScalePunch text="PERMANENTLY." color={C.yellow} size={100} delay={T[11] + 60} />
      </div>
    </Scene>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPOSITION — 82 seconds (2460 frames)
// ═══════════════════════════════════════════════════════════════════
export const TheHookFull: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: "'Impact','Arial Black','Helvetica Neue',sans-serif" }}>
    <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 /><S8 /><S9 /><S10 /><S11 /><S12 />
    <FilmGrain />
    <Vignette />
  </AbsoluteFill>
);
