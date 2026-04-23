import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

// ═══════════════════════════════════════════════════════════════════
// DNA TOKENS — Phase 2 Art Direction: "Dark Confessional"
// ═══════════════════════════════════════════════════════════════════
const C = {
  bg: '#0A0A0C',
  white: '#FFF',
  yellow: '#F5E500',
  red: '#CC0000',
  burn: '#FF6B35',   // Accent: destruction/rejection
  steel: '#7CB9E8',  // Accent: truth/clarity
};

// ═══════════════════════════════════════════════════════════════════
// TIMELINE — Phase 3: 8 scenes, 1350 frames, 45 seconds
// ═══════════════════════════════════════════════════════════════════
const D = [120, 120, 270, 150, 210, 150, 180, 150];
const T: number[] = [];
let acc = 0;
for (const d of D) { T.push(acc); acc += d; }
// T = [0, 120, 240, 510, 660, 870, 1020, 1200]
// Total = 1350 frames = 45 seconds

// ═══════════════════════════════════════════════════════════════════
// OVERLAYS — DNA Standard (adjusted per Phase 2)
// ═══════════════════════════════════════════════════════════════════
const FilmGrain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, zIndex: 999, pointerEvents: 'none', opacity: 0.06 }}>
      <filter id="gTP"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={f * 3} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#gTP)" />
    </svg>
  );
};

const Vignette: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 998, pointerEvents: 'none',
    background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.7) 100%)' }} />
);

// Ember background glow — Phase 2: subtle radial Burn Orange pulse
const EmberBg: React.FC<{ start: number; dur: number }> = ({ start, dur }) => {
  const f = useCurrentFrame();
  if (f < start || f >= start + dur) return null;
  const local = f - start;
  const pulse = Math.sin(local * 0.08) * 0.015 + 0.03;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
      background: `radial-gradient(ellipse at center, rgba(255,107,53,${pulse}) 0%, transparent 70%)` }} />
  );
};

// ═══════════════════════════════════════════════════════════════════
// SCENE WRAPPER
// ═══════════════════════════════════════════════════════════════════
const Scene: React.FC<{ children: React.ReactNode; start: number; dur: number; drift?: number }> = 
  ({ children, start, dur, drift = 1.04 }) => {
  const frame = useCurrentFrame();
  if (frame < start || frame >= start + dur) return null;
  const local = frame - start;
  const zoom = interpolate(local, [0, dur], [1, drift], { extrapolateRight: 'clamp' });
  const fadeIn = interpolate(local, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(local, [dur - 8, dur], [1, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, opacity: fadeIn * fadeOut, transform: `scale(${zoom})`,
      fontFamily: "'Impact','Arial Black','Helvetica Neue',sans-serif" }}>
      {children}
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════════════════════
// TEXT PRIMITIVES — Phase 6
// ═══════════════════════════════════════════════════════════════════

// Blur-in text (existing, reused)
const Blur: React.FC<{ text: string; color?: string; size?: number; delay?: number; glow?: boolean; style?: React.CSSProperties }> =
  ({ text, color = C.white, size = 60, delay = 0, glow = false, style = {} }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const bl = interpolate(f, [delay, delay + 18], [15, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <div style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 3, textAlign: 'center',
        textTransform: 'uppercase' as const, lineHeight: 1.3, opacity: op,
        filter: `blur(${bl}px)${glow ? ` drop-shadow(0 0 20px ${color}) drop-shadow(0 0 40px ${color})` : ''}`,
        ...style }}>{text}</div>
    );
  };

// Scale-slam (existing, reused)
const Slam: React.FC<{ text: string; color?: string; size?: number; delay?: number }> =
  ({ text, color = C.white, size = 80, delay = 0 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const s = interpolate(f, [delay, delay + 6], [3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out((t) => 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.1) });
    return (
      <div style={{ color, fontSize: size, fontWeight: 900, letterSpacing: 5, textAlign: 'center',
        textTransform: 'uppercase' as const, opacity: op, transform: `scale(${s})`,
        filter: `drop-shadow(0 0 25px ${color})` }}>{text}</div>
    );
  };

// ══ NEW: StrikeText — Text with animated strikethrough ══
const StrikeText: React.FC<{ text: string; icon: React.ReactNode; delay: number; strikeDelay: number; y?: number }> =
  ({ text, icon, delay, strikeDelay, y = 0 }) => {
    const f = useCurrentFrame();
    // Text appears
    const textOp = interpolate(f, [delay, delay + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const textX = interpolate(f, [delay, delay + 10], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    // Icon appears
    const iconOp = interpolate(f, [delay + 5, delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const iconS = interpolate(f, [delay + 5, delay + 15], [0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    // Strikethrough sweeps L→R
    const strikeW = interpolate(f, [strikeDelay, strikeDelay + 12], [0, 102], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    const strikeOp = interpolate(f, [strikeDelay, strikeDelay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    // After strike, text dims
    const dimOp = interpolate(f, [strikeDelay + 8, strikeDelay + 18], [1, 0.25], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <div style={{ position: 'absolute', left: 200, right: 200, top: y,
        display: 'flex', alignItems: 'center', gap: 30, opacity: textOp * dimOp }}>
        {/* Icon */}
        <div style={{ opacity: iconOp, transform: `scale(${iconS})`, flexShrink: 0, width: 80, height: 80,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
        {/* Text + Strike */}
        <div style={{ position: 'relative', transform: `translateX(${textX}px)` }}>
          <div style={{ color: C.white, fontSize: 44, fontWeight: 900, letterSpacing: 3,
            textTransform: 'uppercase' as const, whiteSpace: 'nowrap' }}>{text}</div>
          {/* Strikethrough line */}
          <div style={{ position: 'absolute', left: '-2%', top: '50%', height: 3,
            width: `${strikeW}%`, backgroundColor: C.burn, opacity: strikeOp,
            transform: 'translateY(-50%)',
            filter: `drop-shadow(0 0 8px ${C.burn}) drop-shadow(0 0 16px ${C.burn})`,
            boxShadow: `0 0 12px ${C.burn}` }} />
        </div>
      </div>
    );
  };

// ══ NEW: XMarkItem — Text with ✕ rejection mark ══
const XMarkItem: React.FC<{ text: string; delay: number; y?: number }> =
  ({ text, delay, y = 0 }) => {
    const f = useCurrentFrame();
    // Text slams in
    const op = interpolate(f, [delay, delay + 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const s = interpolate(f, [delay, delay + 6], [2.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    // X mark appears after text
    const xOp = interpolate(f, [delay + 6, delay + 9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const xS = interpolate(f, [delay + 6, delay + 12], [3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    // Shake on impact
    const shake = f >= delay + 6 && f <= delay + 12
      ? Math.sin((f - delay - 6) * 4) * interpolate(f, [delay + 6, delay + 12], [4, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 0;
    return (
      <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center',
        opacity: op, transform: `scale(${s}) translateX(${shake}px)` }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 20 }}>
          {/* X mark */}
          <div style={{ color: C.red, fontSize: 50, fontWeight: 900, opacity: xOp,
            transform: `scale(${xS})`,
            filter: `drop-shadow(0 0 15px ${C.red})` }}>✕</div>
          {/* Text */}
          <div style={{ color: C.white, fontSize: 48, fontWeight: 900, letterSpacing: 4,
            textTransform: 'uppercase' as const }}>{text}</div>
        </div>
      </div>
    );
  };

// ══ NEW: PillarRise — Vertical bar rising from bottom ══
const PillarRise: React.FC<{ x: number; delay: number; label: string; number: string }> =
  ({ x, delay, label, number }) => {
    const f = useCurrentFrame();
    const h = interpolate(f, [delay, delay + 25], [0, 280], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic) });
    const op = interpolate(f, [delay, delay + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const labelOp = interpolate(f, [delay + 20, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const numOp = interpolate(f, [delay + 12, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const numBl = interpolate(f, [delay + 12, delay + 22], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <div style={{ position: 'absolute', left: x, bottom: 200, width: 120,
        display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: op }}>
        {/* Number on top */}
        <div style={{ color: C.steel, fontSize: 56, fontWeight: 900, letterSpacing: 3,
          opacity: numOp, filter: `blur(${numBl}px) drop-shadow(0 0 15px ${C.steel})`,
          marginBottom: 15 }}>{number}</div>
        {/* Pillar bar */}
        <div style={{ width: 6, height: h, backgroundColor: C.steel,
          filter: `drop-shadow(0 0 8px ${C.steel}) drop-shadow(0 0 20px rgba(124,185,232,0.3))`,
          borderRadius: 3 }} />
        {/* Label below */}
        <div style={{ color: C.white, fontSize: 18, fontWeight: 900, letterSpacing: 2,
          textTransform: 'uppercase' as const, opacity: labelOp, marginTop: 15,
          textAlign: 'center', whiteSpace: 'nowrap' }}>{label}</div>
      </div>
    );
  };

// ═══════════════════════════════════════════════════════════════════
// SVG LINE-ART ICONS — Phase 5 (Inline JSX, stroke-only)
// ═══════════════════════════════════════════════════════════════════
const IconStyle: React.CSSProperties = { stroke: C.white, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const CloudIcon: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 48 48" style={IconStyle}>
    <path d="M13 36h22a9 9 0 0 0 2-17.8A11 11 0 0 0 16 18a9 9 0 0 0-3 18z" />
    <path d="M20 24l4-4 4 4M24 20v12" opacity={0.5} />
  </svg>
);

const DiamondIcon: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 48 48" style={IconStyle}>
    <polygon points="24,4 44,18 24,44 4,18" />
    <line x1="4" y1="18" x2="44" y2="18" />
    <line x1="24" y1="4" x2="18" y2="18" /><line x1="24" y1="4" x2="30" y2="18" />
    <line x1="18" y1="18" x2="24" y2="44" /><line x1="30" y1="18" x2="24" y2="44" />
  </svg>
);

const GearIcon: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 48 48" style={IconStyle}>
    <circle cx="24" cy="24" r="6" />
    <path d="M24 4v4M24 40v4M4 24h4M40 24h4M9.9 9.9l2.8 2.8M35.3 35.3l2.8 2.8M9.9 38.1l2.8-2.8M35.3 12.7l2.8-2.8" />
    <circle cx="24" cy="24" r="14" strokeDasharray="4 3" />
  </svg>
);

const CageIcon: React.FC<{ breaking?: boolean; progress?: number }> = ({ breaking = false, progress = 0 }) => {
  const spread = breaking ? progress * 8 : 0;
  return (
    <svg width="100" height="100" viewBox="0 0 48 48" style={IconStyle}>
      <line x1={12 - spread} y1="6" x2={12 - spread} y2="42" />
      <line x1="18" y1="6" x2="18" y2="42" />
      <line x1="24" y1="6" x2="24" y2="42" />
      <line x1="30" y1="6" x2="30" y2="42" />
      <line x1={36 + spread} y1="6" x2={36 + spread} y2="42" />
      <line x1="8" y1="10" x2="40" y2="10" /><line x1="8" y1="38" x2="40" y2="38" />
      {breaking && <path d="M20 24l4-4 4 4" stroke={C.steel} strokeWidth={2.5} opacity={progress} />}
    </svg>
  );
};

const CrosshairIcon: React.FC = () => (
  <svg width="90" height="90" viewBox="0 0 48 48" style={{ ...IconStyle, stroke: C.steel }}>
    <circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="18" strokeDasharray="4 4" />
    <line x1="24" y1="2" x2="24" y2="12" /><line x1="24" y1="36" x2="24" y2="46" />
    <line x1="2" y1="24" x2="12" y2="24" /><line x1="36" y1="24" x2="46" y2="24" />
    <circle cx="24" cy="24" r="2" fill={C.steel} stroke="none" />
  </svg>
);

const HouseIcon: React.FC = () => (
  <svg width="100" height="100" viewBox="0 0 48 48" style={IconStyle}>
    <path d="M6 22L24 6l18 16" /><rect x="10" y="22" width="28" height="18" />
    <rect x="20" y="28" width="8" height="12" /><rect x="14" y="26" width="5" height="5" />
    <rect x="29" y="26" width="5" height="5" />
    {/* Sand waves */}
    <path d="M2 44c4-2 8 0 12-2s8 0 12-2 8 0 12-2 8 0 10-1" stroke={C.burn} opacity={0.6} />
    <path d="M0 47c5-2 10 1 15-1s10 1 15-1 10 1 15-1" stroke={C.burn} opacity={0.3} />
  </svg>
);

// ═══════════════════════════════════════════════════════════════════
// SCENES — Phase 9 Assembly
// ═══════════════════════════════════════════════════════════════════

// ── S1: Title Card — "THE PROMISE" ──
const S1_Title: React.FC = () => (
  <Scene start={T[0]} dur={D[0]}>
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <Blur text="THE PROMISE" color={C.yellow} size={90} delay={T[0] + 10} glow />
    </div>
  </Scene>
);

// ── S2: Channel Exists ──
const S2_Exists: React.FC = () => (
  <Scene start={T[1]} dur={D[1]}>
    <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '0 200px' }}>
      <Blur text="THIS IS EXACTLY WHY" color={C.white} size={42} delay={T[1] + 8} />
      <Blur text="THIS CHANNEL EXISTS" color={C.white} size={64} delay={T[1] + 20} glow />
    </div>
  </Scene>
);

// ── S3: Three False Promises (strikethrough + camera sweep) ──
const S3_FalsePromises: React.FC = () => {
  const o = T[2];
  return (
    <Scene start={T[2]} dur={D[2]} drift={1.02}>
      <EmberBg start={T[2]} dur={D[2]} />
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center' }}>
        <Blur text="THIS CHANNEL IS NOT HERE TO..." size={32} delay={o + 5} style={{ opacity: 0.5 }} />
      </div>
      <StrikeText
        text="SELL YOU A DREAM"
        icon={<CloudIcon />}
        delay={o + 25}
        strikeDelay={o + 55}
        y={250}
      />
      <StrikeText
        text="PAINT A PERFECT LIFE"
        icon={<DiamondIcon />}
        delay={o + 90}
        strikeDelay={o + 120}
        y={420}
      />
      <StrikeText
        text="TURN YOU INTO A MACHINE"
        icon={<GearIcon />}
        delay={o + 155}
        strikeDelay={o + 185}
        y={590}
      />
    </Scene>
  );
};

// ── S4: One Goal — Escape the Trap ──
const S4_OneGoal: React.FC = () => {
  const o = T[3];
  const f = useCurrentFrame();
  if (f < o || f >= o + D[3]) return null;
  const local = f - o;
  const cageProgress = interpolate(local, [60, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic) });
  return (
    <Scene start={T[3]} dur={D[3]}>
      <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
        <Slam text="ONE GOAL" color={C.yellow} size={72} delay={o + 8} />
        <div style={{ marginTop: 20 }}>
          <CageIcon breaking={local > 60} progress={cageProgress} />
        </div>
        <Blur text="ESCAPE THE TRAP — FASTER" color={C.steel} size={36} delay={o + 50} glow />
      </div>
    </Scene>
  );
};

// ── S5: Four Rejections (rapid-fire X marks) ──
const S5_Rejections: React.FC = () => {
  const o = T[4];
  return (
    <Scene start={T[4]} dur={D[4]}>
      <EmberBg start={T[4]} dur={D[4]} />
      <XMarkItem text='NO GIMMICKS' delay={o + 10} y={200} />
      <XMarkItem text='NO IDOLIZATION' delay={o + 50} y={340} />
      <XMarkItem text='NO "FAKE DEEP" BS' delay={o + 90} y={480} />
      <XMarkItem text='NO $99 COURSE' delay={o + 130} y={620} />
    </Scene>
  );
};

// ── S6: The Truth (PIVOT — mood shift to Steel Blue) ──
const S6_Truth: React.FC = () => {
  const o = T[5];
  return (
    <Scene start={T[5]} dur={D[5]} drift={1.03}>
      <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 25 }}>
        <div style={{ marginBottom: 10 }}>
          <CrosshairIcon />
        </div>
        <Blur text="JUST RAW, HONEST," color={C.steel} size={52} delay={o + 15} glow />
        <Blur text="AND ACTIONABLE TRUTH" color={C.steel} size={58} delay={o + 35} glow />
      </div>
    </Scene>
  );
};

// ── S7: Three Pillars ──
const S7_Pillars: React.FC = () => {
  const o = T[6];
  return (
    <Scene start={T[6]} dur={D[6]} drift={1.02}>
      <div style={{ position: 'absolute', top: 100, left: 0, right: 0, textAlign: 'center' }}>
        <Blur text="3 THINGS YOU MUST" color={C.white} size={40} delay={o + 8} />
        <Blur text="REDEFINE" color={C.yellow} size={64} delay={o + 22} glow style={{ marginTop: 10 }} />
      </div>
      <PillarRise x={480}  delay={o + 45} number="I"   label="FIRST" />
      <PillarRise x={900}  delay={o + 65} number="II"  label="SECOND" />
      <PillarRise x={1320} delay={o + 85} number="III" label="THIRD" />
    </Scene>
  );
};

// ── S8: House on Sand (closing) ──
const S8_HouseOnSand: React.FC = () => {
  const o = T[7];
  const f = useCurrentFrame();
  if (f < o || f >= o + D[7]) return null;
  const local = f - o;
  // House tilt
  const tilt = interpolate(local, [60, 100], [0, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic) });
  const drop = interpolate(local, [80, 120], [0, 60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad) });
  const houseOp = interpolate(local, [100, 130], [1, 0.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Scene start={T[7]} dur={D[7]}>
      <div style={{ display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <Blur text="OR YOU'RE JUST BUILDING" color={C.white} size={36} delay={o + 8} />
        <Slam text="A HOUSE ON SAND" color={C.burn} size={60} delay={o + 25} />
        <div style={{ marginTop: 20, opacity: houseOp,
          transform: `rotate(${tilt}deg) translateY(${drop}px)` }}>
          <HouseIcon />
        </div>
      </div>
    </Scene>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MAIN EXPORT — ThePromise: 8 scenes, 1350 frames, 45s
// ═══════════════════════════════════════════════════════════════════
export const ThePromise: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <S1_Title />
    <S2_Exists />
    <S3_FalsePromises />
    <S4_OneGoal />
    <S5_Rejections />
    <S6_Truth />
    <S7_Pillars />
    <S8_HouseOnSand />
    <FilmGrain />
    <Vignette />
  </AbsoluteFill>
);
