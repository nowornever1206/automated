import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  useVideoConfig,
} from 'remotion';

// ═══════════════════════════════════════════════════════════════════
// DNA TOKENS
// ═══════════════════════════════════════════════════════════════════
const C = {
  bg: '#0B0E11',
  white: '#FFFFFF',
  dim: '#8A8F98',
  yellow: '#FFD700',
  red: '#E23636',
  teal: '#5BC0BE',
  pink: '#D4856B',
  purple: '#9B7FD4',
  green: '#6BCB77',
  cyan: '#56C7E3',
};
const FONT = "'Inter', 'Helvetica Neue', Arial, sans-serif";

// ═══════════════════════════════════════════════════════════════════
// OVERLAYS
// ═══════════════════════════════════════════════════════════════════
const FilmGrain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, zIndex: 999, pointerEvents: 'none', opacity: 0.04 }}>
      <filter id="grV3"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={f * 3} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#grV3)" />
    </svg>
  );
};

const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.6 }) => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 998, pointerEvents: 'none',
    background: `radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,${intensity}) 100%)` }} />
);

// ═══════════════════════════════════════════════════════════════════
// ATOM: Stickman SVG
// ═══════════════════════════════════════════════════════════════════
const Stickman: React.FC<{
  x: number; y: number; scale?: number;
  emotion?: 'neutral' | 'sad' | 'angry' | 'phone';
  color?: string; glow?: boolean;
}> = ({ x, y, scale = 1, emotion = 'neutral', color = C.white, glow = false }) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f * 0.08) * 1.5;
  const lpx = emotion === 'sad' ? 17 : emotion === 'phone' ? 20 : 18;
  const rpx = emotion === 'sad' ? 29 : emotion === 'phone' ? 32 : 30;
  const py = emotion === 'sad' ? 18 : 16;
  const mouth = emotion === 'sad' ? 'M17 26Q23 22 30 26' : emotion === 'angry' ? 'M17 24L30 24' : 'M17 25Q23 28 30 25';

  return (
    <g transform={`translate(${x},${y + breathe}) scale(${scale})`}
       style={{ filter: glow ? 'drop-shadow(0 0 18px rgba(255,255,255,0.4))' : 'none' }}>
      <circle cx={24} cy={16} r={16} fill={color} stroke="#111" strokeWidth={2} />
      <circle cx={17} cy={15} r={5} fill="white" stroke="#111" strokeWidth={1} />
      <circle cx={lpx} cy={py} r={2.5} fill="#111" />
      <circle cx={30} cy={15} r={5} fill="white" stroke="#111" strokeWidth={1} />
      <circle cx={rpx} cy={py} r={2.5} fill="#111" />
      <path d={mouth} fill="none" stroke="#111" strokeWidth={1.5} strokeLinecap="round" />
      <rect x={14} y={32} width={20} height={28} rx={8} fill={color} stroke="#111" strokeWidth={2} />
      {emotion === 'sad' ? (
        <><path d="M14 40Q5 45 10 55" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
          <path d="M34 40Q43 45 38 55" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" /></>
      ) : emotion === 'phone' ? (
        <><path d="M14 40Q5 45 10 55" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
          <path d="M34 38Q42 32 38 25" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
          <rect x={36} y={22} width={6} height={10} rx={1} fill="#888" stroke="#555" strokeWidth={1} /></>
      ) : (
        <><path d="M14 38Q2 42 6 52" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
          <path d="M34 38Q46 42 42 52" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" /></>
      )}
      <path d="M18 60L14 78" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      <path d="M30 60L34 78" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// ═══════════════════════════════════════════════════════════════════
// ATOM: Connector (curved line between two points)
// ═══════════════════════════════════════════════════════════════════
const Connector: React.FC<{
  x1: number; y1: number; x2: number; y2: number;
  delay: number; color?: string; dur?: number; sw?: number;
}> = ({ x1, y1, x2, y2, delay, color = 'rgba(255,255,255,0.3)', dur = 25, sw = 2 }) => {
  const f = useCurrentFrame();
  if (f < delay) return null;
  const l = f - delay;
  const mx = (x1 + x2) / 2;
  const d = `M${x1} ${y1}C${mx} ${y1},${mx} ${y2},${x2} ${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.5 + 50;
  const draw = dur > 0 ? interpolate(l, [0, dur], [len, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }) : 0;
  const op = interpolate(l, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', zIndex: 5 }}>
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={len} strokeDashoffset={draw} strokeLinecap="round" opacity={op} />
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════════
// ATOM: FlowNode (rounded box)
// ═══════════════════════════════════════════════════════════════════
const FlowNode: React.FC<{
  label: string; sub?: string; x: number; y: number;
  borderColor?: string; delay: number; w?: number; h?: number; rotate?: number;
}> = ({ label, sub, x, y, borderColor = C.yellow, delay, w = 200, h = 60, rotate = 0 }) => {
  const f = useCurrentFrame();
  if (f < delay) return null;
  const l = f - delay;
  const op = interpolate(l, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const scl = interpolate(l, [0, 15], [0.85, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5)) });
  return (
    <div style={{
      position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h,
      border: `2px solid ${borderColor}`, borderRadius: 12,
      background: 'rgba(20,24,30,0.9)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', opacity: op,
      transform: `scale(${scl}) rotate(${rotate}deg)`, backdropFilter: 'blur(4px)',
    }}>
      <div style={{ color: C.white, fontSize: 16, fontFamily: FONT, fontWeight: 700, letterSpacing: 2 }}>{label}</div>
      {sub && <div style={{ color: borderColor, fontSize: 11, fontFamily: FONT, fontWeight: 500, marginTop: 2 }}>{sub}</div>}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// ATOM: StepPill
// ═══════════════════════════════════════════════════════════════════
const StepPill: React.FC<{ text: string; x: number; y: number; color?: string; delay: number }> = 
  ({ text, x, y, color = C.yellow, delay }) => {
  const f = useCurrentFrame();
  if (f < delay) return null;
  const l = f - delay;
  const op = interpolate(l, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const sx = interpolate(l, [0, 12], [20, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <div style={{
      position: 'absolute', left: x, top: y - 10,
      background: `${color}18`, border: `1px solid ${color}40`, borderRadius: 6,
      padding: '4px 12px', fontSize: 12, fontFamily: FONT, fontWeight: 600,
      color, opacity: op, transform: `translateX(${sx}px)`, whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// ATOM: TextLine
// ═══════════════════════════════════════════════════════════════════
const TL: React.FC<{
  text: string; delay: number; size?: number; color?: string;
  x?: number | string; y?: number | string; bold?: boolean; center?: boolean;
  glow?: boolean; lh?: number;
}> = ({ text, delay, size = 36, color = C.white, x, y, bold = false, center = false, glow = false, lh }) => {
  const f = useCurrentFrame();
  if (f < delay) return null;
  const l = f - delay;
  const op = interpolate(l, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const sy = interpolate(l, [0, 20], [12, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <div style={{
      position: 'absolute', left: x ?? (center ? '50%' : undefined), top: y,
      transform: center ? `translate(-50%,0) translateY(${sy}px)` : `translateY(${sy}px)`,
      color, fontSize: size, fontFamily: FONT, fontWeight: bold ? 800 : 400,
      letterSpacing: bold ? 3 : 0.5, opacity: op, lineHeight: lh ? `${lh}px` : undefined,
      textAlign: center ? 'center' : 'left', whiteSpace: 'pre-line',
      filter: glow ? 'drop-shadow(0 0 20px rgba(255,215,0,0.5))' : 'none',
    }}>{text}</div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// SCENE WRAPPER
// ═══════════════════════════════════════════════════════════════════
const Scene: React.FC<{ start: number; dur: number; children: React.ReactNode; fi?: number; fo?: number }> = 
  ({ start, dur, children, fi = 20, fo = 15 }) => {
  const f = useCurrentFrame();
  if (f < start || f >= start + dur) return null;
  const safeFi = Math.max(fi, 1);
  const safeFo = Math.max(fo, 1);
  const op = Math.min(
    interpolate(f - start, [0, safeFi], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(f, [start + dur - safeFo, start + dur], [1, 0], { extrapolateRight: 'clamp' })
  );
  return <div style={{ position: 'absolute', inset: 0, opacity: op }}>{children}</div>;
};

// ═══════════════════════════════════════════════════════════════════
// TIMELINE: 60s = 1800f @30fps
// ACT 1: Centered Text Cascade          0–240   (0-8s)
// ACT 2: Text → Phone DM Zoom-Out       240–420 (8-14s)
// ACT 3: Center Icon + 3 child nodes    420–660 (14-22s)
// ACT 4: Scattered Phases               660–1080(22-36s)
// ACT 5: Disclaimer + blurred phases    1080–1290(36-43s)
// ACT 6: Single word punch              1290–1380(43-46s)
// ACT 7: Center icon zoom→3 children    1380–1680(46-56s)
// ACT 8: Center-to-center arrow         1680–1800(56-60s)
// ═══════════════════════════════════════════════════════════════════

// ─── ACT 1: CENTERED Text Cascade ────────────────────────────────
const Act1: React.FC = () => {
  const f = useCurrentFrame();
  // FIX #1: text centered on screen
  // FIX #2: at end, zoom out to become small (transition into phone)
  const zoomOut = interpolate(f, [180, 240], [1, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const moveY = interpolate(f, [180, 240], [0, -80], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOp = interpolate(f, [220, 240], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Scene start={0} dur={240} fo={0}>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: fadeOp }}>
        <div style={{ transform: `scale(${zoomOut}) translateY(${moveY}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <TL text="You need to stop texting her..." delay={10} size={32} color={C.dim} center />
          <TL text="you need to stop talking to her..." delay={50} size={32} color={C.dim} center />
          <TL text={"go work on yourself and she\nwill come back to you..."} delay={90} size={32} color={C.dim} center lh={42} />
          <TL text={"The moment she fully has you\nyou lose her..."} delay={140} size={32} color={C.white} center lh={42} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

// ─── ACT 2: Phone DM (text already shrank into phone) ────────────
const Act2: React.FC = () => {
  const f = useCurrentFrame();
  const o = 240;
  if (f < o || f >= o + 180) return null;
  const l = f - o;
  const phoneScale = interpolate(l, [0, 25], [0.85, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const fadeOp = Math.min(
    interpolate(l, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [160, 180], [1, 0], { extrapolateRight: 'clamp' })
  );
  const msgs = [
    'You need to stop texting her...',
    'you need to stop talking to her...',
    'go work on yourself and she will come back...',
    'The moment she fully has you, you lose her...',
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fadeOp }}>
      <div style={{
        width: 360, height: 680, borderRadius: 40, border: '3px solid #333',
        background: '#111', overflow: 'hidden', transform: `scale(${phoneScale})`,
        boxShadow: '0 0 60px rgba(0,0,0,0.8)',
      }}>
        <div style={{ height: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: 11, color: C.dim, fontFamily: FONT }}>
          <span>3:31</span>
          <span style={{ fontWeight: 700, color: C.white, fontSize: 14 }}>YOU_:/  ✓</span>
          <span>⚡🔋</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 20px', fontSize: 13, fontFamily: FONT, fontWeight: 700 }}>
          <span style={{ color: C.white }}>Messages</span>
          <span style={{ color: C.dim }}>Requests</span>
        </div>
        <div style={{ padding: '8px 12px' }}>
          {msgs.map((msg, i) => {
            const md = o + 10 + i * 12;
            const mo = f >= md ? interpolate(f - md, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) : 0;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', opacity: mo }}>
                <div style={{ width: 44, height: 44, borderRadius: 22, background: 'linear-gradient(135deg,#E1306C,#F77737,#FCAF45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 19, background: '#222' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: C.white, fontSize: 12, fontFamily: FONT, lineHeight: '16px' }}>{msg}</div>
                  <div style={{ color: C.dim, fontSize: 10, fontFamily: FONT, marginTop: 2 }}>2h ago</div>
                </div>
              </div>
            );
          })}
          {[0,1,2,3].map(i => (
            <div key={`n${i}`} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', opacity: 0.5 }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: 'linear-gradient(135deg,#C13584,#833AB4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 38, height: 38, borderRadius: 19, background: '#222' }} />
              </div>
              <div style={{ color: C.dim, fontSize: 12, fontFamily: FONT }}>4+ new messages</div>
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', bottom: 10, left: 0, right: 0, display: 'flex', justifyContent: 'space-around', padding: '10px 30px' }}>
          {['⌂','⊞','▷','Q','☺'].map((ic, i) => <span key={i} style={{ color: C.dim, fontSize: 18 }}>{ic}</span>)}
        </div>
      </div>
    </div>
  );
};

// ─── ACT 3: CENTER icon → camera pans to 3 child nodes ──────────
const Act3: React.FC = () => {
  const f = useCurrentFrame();
  const o = 420;
  if (f < o || f >= o + 240) return null;
  const l = f - o;

  // FIX #3: Icon centered, then camera pans to each child
  // Camera movement: center → child1 → child2 → child3
  const camX = interpolate(l, [0, 60, 80, 140, 160, 220], [0, 0, -350, -350, 350, 350], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const camY = interpolate(l, [0, 60, 80, 140, 160, 220], [0, 0, -200, -200, 200, 200], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const camScale = interpolate(l, [0, 30, 60, 80, 140, 160, 220], [1.3, 1, 1, 1.4, 1.4, 1.4, 1.4], { extrapolateRight: 'clamp' });

  const fadeOp = Math.min(
    interpolate(l, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [220, 240], [1, 0], { extrapolateRight: 'clamp' })
  );

  // Center position: 960, 540 (1920x1080 center)
  const cx = 960, cy = 540;
  const children = [
    { label: 'She pulled away', x: cx - 400, y: cy - 250, emotion: 'sad' as const, color: C.pink },
    { label: 'New guy appeared', x: cx + 400, y: cy - 250, emotion: 'phone' as const, color: C.dim },
    { label: 'Memory fading', x: cx, y: cy + 300, emotion: 'neutral' as const, color: C.dim },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOp }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${-camX}px,${-camY}px) scale(${camScale})`, transformOrigin: `${cx}px ${cy}px` }}>
        {/* Center main icon */}
        <svg viewBox="0 0 100 120" style={{ position: 'absolute', left: cx - 80, top: cy - 100, width: 160, height: 200 }}>
          <Stickman x={20} y={10} scale={1.5} emotion="sad" glow />
        </svg>
        <TL text="YOU" delay={o + 5} size={20} color={C.teal} x={cx - 15} y={cy + 100} bold />

        {/* 3 child nodes */}
        {children.map((ch, i) => {
          const chDelay = o + 40 + i * 35;
          return (
            <React.Fragment key={i}>
              <Connector x1={cx} y1={cy} x2={ch.x} y2={ch.y} delay={chDelay} color={`${ch.color}60`} dur={20} sw={2} />
              <svg viewBox="0 0 80 100" style={{ position: 'absolute', left: ch.x - 50, top: ch.y - 60, width: 100, height: 120 }}>
                <Stickman x={15} y={5} scale={1} emotion={ch.emotion} color={ch.color} />
              </svg>
              {f >= chDelay + 8 && (
                <div style={{
                  position: 'absolute', left: ch.x - 60, top: ch.y + 60, width: 120,
                  textAlign: 'center', color: C.white, fontSize: 14, fontFamily: FONT, fontWeight: 600,
                  opacity: interpolate(f - chDelay - 8, [0, 12], [0, 1], { extrapolateRight: 'clamp' }),
                }}>{ch.label}</div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

// ─── ACT 4: SCATTERED Phases (tilted, zigzag) ───────────────────
const Act4: React.FC = () => {
  const f = useCurrentFrame();
  const o = 660;
  if (f < o || f >= o + 420) return null;
  const l = f - o;
  const fadeOp = Math.min(
    interpolate(l, [0, 20], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [400, 420], [1, 0], { extrapolateRight: 'clamp' })
  );

  // Camera slow zoom
  const camScale = interpolate(l, [0, 420], [0.8, 1.05], { extrapolateRight: 'clamp' });
  const camX = interpolate(l, [0, 420], [60, -40], { extrapolateRight: 'clamp' });
  const camY = interpolate(l, [0, 420], [30, -30], { extrapolateRight: 'clamp' });

  // FIX #4: Phases scattered, tilted, alternating left/right
  const phases = [
    { label: 'PHASE 1', sub: 'STOP CONTACT', x: 550, y: 130, rot: -4, color: C.yellow,
      steps: [{ t: 'No texting first', dx: 280 }, { t: 'Delete her number', dx: 300 }, { t: 'Mute notifications', dx: 260 }] },
    { label: 'PHASE 2', sub: 'PROTECT YOUR HEART', x: 1050, y: 280, rot: 3, color: C.cyan,
      steps: [{ t: 'Journal daily', dx: -280 }, { t: 'Identify triggers', dx: -300 }, { t: 'Build support', dx: -260 }] },
    { label: 'PHASE 3', sub: 'PERSONAL COMEBACK', x: 480, y: 450, rot: -5, color: C.purple,
      steps: [{ t: 'Hit the gym', dx: 280 }, { t: 'New hobbies', dx: 300 }, { t: 'Level up career', dx: 260 }] },
    { label: 'PHASE 4', sub: 'DETACHMENT', x: 1100, y: 600, rot: 4, color: C.yellow,
      steps: [{ t: 'Accept outcome', dx: -280 }, { t: 'Stop hoping', dx: -260 }] },
    { label: 'PHASE 5', sub: 'RE-ENGAGE', x: 600, y: 760, rot: -3, color: C.green,
      steps: [{ t: 'Casual contact', dx: 280 }, { t: 'Build tension', dx: 300 }, { t: 'Strategic timing', dx: 260 }] },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOp }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${camX}px,${camY}px) scale(${camScale})`, transformOrigin: 'center center' }}>
        {/* Spine connectors between phases */}
        {phases.slice(0, -1).map((p, i) => (
          <Connector key={`sp${i}`} x1={p.x} y1={p.y + 30} x2={phases[i + 1].x} y2={phases[i + 1].y - 30}
            delay={o + 30 + i * 50} color="rgba(255,255,255,0.12)" dur={30} />
        ))}

        {/* Phase nodes + step branches */}
        {phases.map((p, i) => {
          const pd = o + 20 + i * 50;
          return (
            <React.Fragment key={i}>
              <FlowNode label={p.label} sub={p.sub} x={p.x} y={p.y} borderColor={p.color} delay={pd} rotate={p.rot} />
              {p.steps.map((s, j) => {
                const sd = pd + 15 + j * 8;
                const sx = p.x + s.dx;
                const sy = p.y - 15 + j * 28;
                return (
                  <React.Fragment key={j}>
                    <Connector x1={p.x + (s.dx > 0 ? 100 : -100)} y1={p.y} x2={sx + (s.dx > 0 ? 0 : 120)} y2={sy}
                      delay={sd} color={`${p.color}35`} dur={15} />
                    <StepPill text={s.t} x={sx} y={sy} color={p.color} delay={sd + 5} />
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          );
        })}

        {/* DAY ONE / FINAL DAY */}
        <TL text="DAY ONE" delay={o + 180} size={34} color={C.yellow} x={300} y={60} bold glow />
        <TL text="FINAL DAY" delay={o + 300} size={34} color={C.yellow} x={750} y={830} bold glow />

        {/* Yellow dashed timeline */}
        {f >= o + 180 && (
          <svg style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
            <line x1={420} y1={90} x2={720} y2={860} stroke={C.yellow} strokeWidth={2} opacity={0.25}
              strokeDasharray="8,8" strokeDashoffset={-(f - o - 180)} />
          </svg>
        )}
      </div>
    </div>
  );
};

// ─── ACT 5: Disclaimer with blurred phase background ─────────────
const Act5: React.FC = () => {
  const f = useCurrentFrame();
  const o = 1080;
  if (f < o || f >= o + 210) return null;
  const l = f - o;
  const fadeOp = Math.min(
    interpolate(l, [0, 20], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [190, 210], [1, 0], { extrapolateRight: 'clamp' })
  );

  // FIX #5: Phase structure visible but blurred behind
  // Rebuild a simplified ghost of Act4
  const ghostPhases = [
    { x: 550, y: 130, rot: -4, color: C.yellow, label: 'PHASE 1' },
    { x: 1050, y: 280, rot: 3, color: C.cyan, label: 'PHASE 2' },
    { x: 480, y: 450, rot: -5, color: C.purple, label: 'PHASE 3' },
    { x: 1100, y: 600, rot: 4, color: C.yellow, label: 'PHASE 4' },
    { x: 600, y: 760, rot: -3, color: C.green, label: 'PHASE 5' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOp }}>
      {/* Ghost phase structure */}
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(6px)', opacity: 0.15, transform: 'scale(0.85)', transformOrigin: 'center' }}>
        {ghostPhases.map((p, i) => (
          <div key={i} style={{
            position: 'absolute', left: p.x - 100, top: p.y - 30, width: 200, height: 60,
            border: `2px solid ${p.color}`, borderRadius: 12, background: 'rgba(20,24,30,0.9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `rotate(${p.rot}deg)`,
          }}>
            <span style={{ color: C.white, fontSize: 14, fontFamily: FONT, fontWeight: 700, letterSpacing: 2 }}>{p.label}</span>
          </div>
        ))}
        {/* Ghost connectors */}
        <svg style={{ position: 'absolute', inset: 0 }}>
          {ghostPhases.slice(0, -1).map((p, i) => {
            const nx = ghostPhases[i + 1];
            const mx = (p.x + nx.x) / 2;
            return <path key={i} d={`M${p.x} ${p.y + 30}C${mx} ${p.y + 30},${mx} ${nx.y - 30},${nx.x} ${nx.y - 30}`}
              fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />;
          })}
        </svg>
      </div>

      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,10,14,0.85)' }} />

      {/* Disclaimer text */}
      <TL text="DISCLAIMER" delay={o + 15} size={48} color={C.yellow} center y={300} bold glow />
      <TL text={`What you're about to watch isn't nice.\nIt isn't politically correct. And it should be used with caution.\nThe tactics, techniques, and mind-control strategies\ndetailed in this video have one purpose and one purpose only:\nso you get that "one girl."`}
        delay={o + 40} size={24} color={C.white} center y={380} lh={38} />
    </div>
  );
};

// ─── ACT 6: Single Word Punch ────────────────────────────────────
const Act6: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = useCurrentFrame();
  const o = 1290;
  if (f < o || f >= o + 90) return null;
  const l = f - o;
  const spr = spring({ frame: l, fps, config: { damping: 12, stiffness: 180, mass: 0.8 } });
  const fo = interpolate(l, [70, 90], [1, 0], { extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fo }}>
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: `translate(-50%,-50%) scale(${spr})`,
        color: C.white, fontSize: 80, fontFamily: FONT, fontWeight: 900, letterSpacing: 8,
      }}>UNDERSTAND</div>
    </div>
  );
};

// ─── ACT 7: CENTER icon → zoom out → 3 child nodes ──────────────
const Act7: React.FC = () => {
  const f = useCurrentFrame();
  const o = 1380;
  if (f < o || f >= o + 300) return null;
  const l = f - o;
  const fadeOp = Math.min(
    interpolate(l, [0, 20], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [280, 300], [1, 0], { extrapolateRight: 'clamp' })
  );

  // FIX #6: Start zoomed in on center, zoom out to reveal 3 children
  const zoomScale = interpolate(l, [0, 40, 80], [1.8, 1.8, 1], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });

  // Background red glow
  const redI = interpolate(l, [30, 80], [0, 1], { extrapolateRight: 'clamp' });

  const cx = 960, cy = 480;
  const nodes = [
    { label: 'TEXT THREE\nDAYS LATER', x: cx + 420, y: cy - 220, emotion: 'phone' as const },
    { label: 'THE\nEXPLANATION', x: cx - 420, y: cy + 50, emotion: 'neutral' as const },
    { label: 'THE\nAPOLOGY', x: cx + 380, y: cy + 280, emotion: 'sad' as const },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOp }}>
      <div style={{ position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 45%, rgba(120,20,20,${redI * 0.45}) 0%, ${C.bg} 65%)` }} />

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoomScale})`, transformOrigin: `${cx}px ${cy}px` }}>
        {/* Center icons */}
        <svg viewBox="0 0 200 150" style={{ position: 'absolute', left: cx - 120, top: cy - 100, width: 240, height: 200 }}>
          <Stickman x={30} y={10} scale={1.5} emotion="angry" glow />
          <Stickman x={100} y={10} scale={1.5} emotion="sad" glow />
        </svg>
        <TL text={"YOUR\nINSTINCTS"} delay={o + 25} size={28} color={C.red} x={cx - 55} y={cy + 95} bold lh={34} />

        {/* 3 child nodes with connectors */}
        {nodes.map((n, i) => {
          const nd = o + 80 + i * 30;
          return (
            <React.Fragment key={i}>
              <Connector x1={cx} y1={cy} x2={n.x} y2={n.y} delay={nd} color="rgba(255,255,255,0.3)" dur={20} />
              <svg viewBox="0 0 80 100" style={{ position: 'absolute', left: n.x - 50, top: n.y - 50, width: 100, height: 120 }}>
                <Stickman x={15} y={5} scale={1} emotion={n.emotion} color={C.pink} />
              </svg>
              <TL text={n.label} delay={nd + 10} size={20} color={C.white} x={n.x - 50} y={n.y + 65} bold lh={26} />
            </React.Fragment>
          );
        })}

        <TL text="NONE OF IT WORKS" delay={o + 200} size={40} color={C.yellow} center y={cy + 380} bold glow />
      </div>
    </div>
  );
};

// ─── ACT 8: Center-to-Center arrow ──────────────────────────────
const Act8: React.FC = () => {
  const f = useCurrentFrame();
  const o = 1680;
  if (f < o || f >= o + 120) return null;
  const l = f - o;
  const fadeOp = Math.min(
    interpolate(l, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
    interpolate(l, [100, 120], [1, 0], { extrapolateRight: 'clamp' })
  );

  // FIX #7: center-to-center line with icons at both ends
  const leftCx = 450, rightCx = 1470, cy = 540;

  // Arrow draw animation
  const arrowLen = rightCx - leftCx;
  const draw = interpolate(l, [20, 50], [arrowLen + 20, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const arrowOp = interpolate(l, [20, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOp }}>
      {/* Left: Center icon pair */}
      <svg viewBox="0 0 200 150" style={{ position: 'absolute', left: leftCx - 120, top: cy - 100, width: 240, height: 200 }}>
        <Stickman x={30} y={10} scale={1.5} emotion="angry" />
        <Stickman x={100} y={10} scale={1.5} emotion="sad" />
      </svg>
      <TL text={"YOUR\nINSTINCTS"} delay={o + 5} size={20} color={C.red} x={leftCx - 50} y={cy + 95} bold lh={26} />

      {/* Arrow */}
      <svg style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
        <defs>
          <marker id="ah2" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
            <polygon points="0 0,10 4,0 8" fill={C.white} />
          </marker>
        </defs>
        <line x1={leftCx + 130} y1={cy} x2={rightCx - 130} y2={cy}
          stroke={C.white} strokeWidth={3} strokeDasharray={arrowLen + 20} strokeDashoffset={draw}
          markerEnd="url(#ah2)" opacity={arrowOp} />
      </svg>

      {/* Right: Fix Mode icon */}
      <svg viewBox="0 0 100 120" style={{ position: 'absolute', left: rightCx - 80, top: cy - 90, width: 160, height: 200 }}>
        <Stickman x={25} y={10} scale={1.5} emotion="neutral" glow />
        {/* Star/wrench icon above head */}
        <g transform="translate(55,2) scale(0.7)">
          <path d="M20 5L25 15 35 15 28 22 30 32 20 26 10 32 12 22 5 15 15 15Z" fill={C.yellow} />
        </g>
      </svg>
      <TL text={"FIX\nMODE"} delay={o + 45} size={32} color={C.yellow} x={rightCx - 35} y={cy + 100} bold glow lh={38} />
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════════
export const ReAttract: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <Act1 /><Act2 /><Act3 /><Act4 /><Act5 /><Act6 /><Act7 /><Act8 />
    <Vignette /><FilmGrain />
  </AbsoluteFill>
);
