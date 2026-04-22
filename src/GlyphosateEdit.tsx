import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  spring,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';

// ═══════════════════════════════════════════════════════════════
// GLYPHOSATE EDITORIAL — Monochromatic Fact-Check
// Category: EDUCATION | Style: Editorial Collage | 16:9
// Pipeline: Phase 1-9 compliant | Tier: 60/20/20
// ═══════════════════════════════════════════════════════════════

const { fontFamily } = loadFont();

// ─── PALETTE (Monochromatic — DNA base + grayscale variants) ──
const C = {
  bg: '#08080A',
  white: '#FFFFFF',
  g95: '#F2F2F2',
  g80: '#CCCCCC',
  g60: '#999999',
  g40: '#666666',
  g25: '#404042',
  g15: '#262628',
};

// ─── SPRINGS (Mechanical, snap, audio-driven) ────────────────
const SNAP = { mass: 0.6, stiffness: 500, damping: 14 };
const POP = { mass: 0.4, stiffness: 600, damping: 12 };

// ─── TIMELINE ────────────────────────────────────────────────
const D = [150, 180, 210, 90, 180, 150, 180, 150, 120];
const T: number[] = [];
{ let a = 0; for (const d of D) { T.push(a); a += d; } }
const TOTAL = D.reduce((a, b) => a + b, 0);

// ═══ OVERLAYS (CORE — every scene) ══════════════════════════

const EditorialGrain: React.FC = () => (
  <AbsoluteFill style={{ zIndex: 998, opacity: 0.08, pointerEvents: 'none', mixBlendMode: 'overlay' }}>
    <svg width="100%" height="100%">
      <filter id="eg">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" seed={42} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#eg)" />
    </svg>
  </AbsoluteFill>
);

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      zIndex: 999, pointerEvents: 'none',
      background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)',
    }}
  />
);

// ═══ HELPERS ═════════════════════════════════════════════════

const useSnap = (delay: number, config = SNAP) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - delay), fps, config });
};

const useFade = (delay: number, dur = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
};

// Thin editorial line drawing from center
const DrawLine: React.FC<{
  delay: number; w?: number; color?: string; top?: string;
}> = ({ delay, w = 400, color = C.g40, top = '50%' }) => {
  const s = useSnap(delay, { mass: 1, stiffness: 200, damping: 25 });
  return (
    <div style={{
      position: 'absolute', top, left: '50%',
      transform: 'translate(-50%, -50%)',
      width: s * w, height: 2, background: color,
    }} />
  );
};

// Text with paper-cutout shadow + mechanical snap
const CutText: React.FC<{
  children: string; size: number; delay: number;
  color?: string; weight?: number; top?: string;
  maxW?: number; ls?: string; tt?: string;
}> = ({
  children, size, delay, color = C.white, weight = 800,
  top = '50%', maxW = 1600, ls = '0.04em', tt = 'uppercase',
}) => {
  const s = useSnap(delay);
  const ty = interpolate(s, [0, 1], [24, 0]);
  return (
    <div style={{
      position: 'absolute', top, left: '50%',
      transform: `translate(-50%, calc(-50% + ${ty}px))`,
      opacity: s, textAlign: 'center', color, fontSize: size,
      fontFamily, fontWeight: weight, letterSpacing: ls,
      textTransform: tt as any,
      textShadow: '3px 3px 0 rgba(0,0,0,0.4), 6px 6px 0 rgba(0,0,0,0.12)',
      lineHeight: 1.15, maxWidth: maxW,
    }}>
      {children}
    </div>
  );
};

// Lighter sub-text
const SubText: React.FC<{
  children: string; size: number; delay: number;
  color?: string; top?: string; weight?: number;
}> = ({ children, size, delay, color = C.g60, top = '50%', weight = 500 }) => {
  const o = useFade(delay, 15);
  const ty = interpolate(o, [0, 1], [12, 0]);
  return (
    <div style={{
      position: 'absolute', top, left: '50%',
      transform: `translate(-50%, calc(-50% + ${ty}px))`,
      opacity: o, textAlign: 'center', color, fontSize: size,
      fontFamily, fontWeight: weight, letterSpacing: '0.02em',
      lineHeight: 1.4, maxWidth: 1200,
    }}>
      {children}
    </div>
  );
};

// Slow camera pull-back (CORE)
const CameraWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, TOTAL], [1.06, 1.0], {
    extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
      {children}
    </AbsoluteFill>
  );
};

// ═══ SCENE 1 — HOOK ═════════════════════════════════════════
// "GLYPHOSATE" — full-screen editorial reveal
const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      <DrawLine delay={10} w={600} top="42%" />
      <CutText size={120} delay={20} top="50%" weight={900}>
        GLYPHOSATE
      </CutText>
      <DrawLine delay={30} w={600} top="58%" />
      <SubText size={28} delay={40} top="66%" color={C.g40}>
        THE HERBICIDE  ·  THE CONTROVERSY  ·  THE SCIENCE
      </SubText>
      {/* Corner labels — editorial framing */}
      <div style={{
        position: 'absolute', top: 60, right: 80,
        opacity: useFade(50), color: C.g25, fontSize: 14,
        fontFamily, fontWeight: 600, letterSpacing: '0.1em',
      }}>
        FACT CHECK
      </div>
    </AbsoluteFill>
  );
};

// ═══ SCENE 2 — EXECUTIVE ORDER ══════════════════════════════
const S2Order: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      {/* Date stamp */}
      <CutText size={22} delay={8} top="28%" color={C.g60} weight={600} ls="0.12em">
        FEB. 18, 2025
      </CutText>
      <DrawLine delay={15} w={300} top="33%" />
      {/* Title */}
      <CutText size={56} delay={20} top="42%">
        EXECUTIVE ORDER
      </CutText>
      {/* Key phrase */}
      <SubText size={24} delay={35} top="54%" color={C.g80}>
        Promotes production of glyphosate-based herbicides
      </SubText>
      {/* Context line */}
      <SubText size={20} delay={50} top="62%" color={C.g40}>
        Originated 1974 by Monsanto as Roundup — now owned by Bayer
      </SubText>
      <DrawLine delay={60} w={500} top="70%" />
      {/* Contradiction callout */}
      <CutText size={28} delay={70} top="78%" color={C.g95} weight={700}>
        CONTRADICTS THE MAHA MOVEMENT
      </CutText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 3 — THE CLAIMS ═══════════════════════════════════
const S3Claims: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {/* Header */}
      <CutText size={20} delay={5} top="15%" color={C.g40} weight={600} ls="0.1em">
        DEMOCRAT RESPONSES
      </CutText>
      <DrawLine delay={10} w={800} top="20%" />

      {/* Quote 1 — Booker */}
      <div style={{
        position: 'absolute', top: '28%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', maxWidth: 900,
      }}>
        <div style={{
          opacity: useFade(18),
          color: C.g80, fontSize: 34, fontFamily, fontWeight: 800,
          letterSpacing: '0.01em', lineHeight: 1.3,
          textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
        }}>
          {'"'}A SLAP IN THE FACE TO THE THOUSANDS OF AMERICANS WHO HAVE GOTTEN CANCER{'"'}
        </div>
        <div style={{
          opacity: useFade(40), marginTop: 16,
          color: C.g40, fontSize: 16, fontFamily, fontWeight: 600,
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          — SEN. CORY BOOKER (D-NJ)
        </div>
      </div>

      <DrawLine delay={55} w={200} top="50%" color={C.g25} />

      {/* Quote 2 — Markey */}
      <div style={{
        position: 'absolute', top: '65%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', maxWidth: 900,
      }}>
        <div style={{
          opacity: useFade(60),
          color: C.g80, fontSize: 30, fontFamily, fontWeight: 800,
          letterSpacing: '0.01em', lineHeight: 1.3,
          textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
        }}>
          TRUMP IS {'"'}SIDING WITH THE CHEMICAL COMPANY THAT IS CAUSING THE CANCERS{'"'}
        </div>
        <div style={{
          opacity: useFade(80), marginTop: 16,
          color: C.g40, fontSize: 16, fontFamily, fontWeight: 600,
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          — SEN. ED MARKEY (D-MA) · FEB. 25 HEARING
        </div>
      </div>

      {/* Bottom note */}
      <SubText size={18} delay={100} top="85%" color={C.g25}>
        Kennedy also indicated glyphosate is dangerous on the Joe Rogan Experience
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 4 — TRANSITION ═══════════════════════════════════
// "THE SCIENCE IS NUANCED" — dramatic editorial break
const S4Transition: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      <DrawLine delay={5} w={1200} top="44%" color={C.g25} />
      <CutText size={80} delay={12} top="50%" weight={900} color={C.white}>
        THE SCIENCE
      </CutText>
      <CutText size={40} delay={25} top="60%" weight={500} color={C.g60}>
        IS NUANCED
      </CutText>
      <DrawLine delay={30} w={1200} top="68%" color={C.g25} />
    </AbsoluteFill>
  );
};

// ═══ SCENE 5 — EVIDENCE ═════════════════════════════════════
// Evidence points — stacked list with editorial markers
const S5Evidence: React.FC = () => {
  const items = [
    { text: 'SOME EVIDENCE IN LAB ANIMALS', sub: 'Links to cancers in controlled studies' },
    { text: 'NHL IN AGRICULTURAL WORKERS', sub: 'Non-Hodgkin lymphoma association observed' },
    { text: 'FINDINGS HAVE BEEN INCONSISTENT', sub: 'Results vary across studies and methodologies' },
  ];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <CutText size={18} delay={5} top="14%" color={C.g40} weight={600} ls="0.1em">
        WHAT THE STUDIES SHOW
      </CutText>
      <DrawLine delay={10} w={600} top="19%" />
      {items.map((item, i) => {
        const baseDelay = 20 + i * 30;
        const yPct = 32 + i * 18;
        return (
          <React.Fragment key={i}>
            {/* Bullet marker */}
            <div style={{
              position: 'absolute', top: `${yPct}%`, left: 'calc(50% - 380px)',
              transform: 'translateY(-50%)',
              width: 10, height: 10, borderRadius: '50%',
              background: C.g40, opacity: useFade(baseDelay),
            }} />
            {/* Main text */}
            <div style={{
              position: 'absolute', top: `${yPct}%`, left: 'calc(50% - 350px)',
              transform: 'translateY(-50%)',
              opacity: useFade(baseDelay + 3),
            }}>
              <div style={{
                color: C.g95, fontSize: 32, fontFamily, fontWeight: 800,
                letterSpacing: '0.03em',
                textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
              }}>
                {item.text}
              </div>
              <div style={{
                color: C.g40, fontSize: 18, fontFamily, fontWeight: 400,
                marginTop: 8, letterSpacing: '0.01em',
              }}>
                {item.sub}
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <DrawLine delay={110} w={600} top="86%" />
      <SubText size={16} delay={115} top="91%" color={C.g25}>
        Source: Multiple peer-reviewed studies, NIH Agricultural Health Study
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 6 — REGULATORY CONCLUSION ════════════════════════
const S6Regulatory: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      <CutText size={18} delay={5} top="25%" color={C.g40} weight={600} ls="0.1em">
        REGULATORY CONSENSUS
      </CutText>
      <DrawLine delay={10} w={700} top="30%" />
      <CutText size={24} delay={18} top="40%" color={C.g60} weight={600}>
        U.S. ENVIRONMENTAL PROTECTION AGENCY
      </CutText>
      <CutText size={48} delay={28} top="52%" color={C.white} weight={900} maxW={1000}>
        UNLIKELY TO POSE CARCINOGENIC RISKS
      </CutText>
      <DrawLine delay={45} w={400} top="64%" />
      <SubText size={22} delay={55} top="72%" color={C.g40}>
        2017 NIH Agricultural Health Study: No association found
      </SubText>
      <SubText size={18} delay={65} top="80%" color={C.g25}>
        between glyphosate and NHL or other cancers in 54,000+ workers
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 7 — THE SPLIT: WHO vs EPA ════════════════════════
const S7Split: React.FC = () => {
  const frame = useCurrentFrame();
  // Center divider draws down
  const divH = interpolate(frame, [15, 45], [0, 600], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <CutText size={16} delay={5} top="10%" color={C.g25} weight={600} ls="0.1em">
        TWO CONCLUSIONS · ONE CHEMICAL
      </CutText>

      {/* Center divider */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        width: 2, height: divH, background: C.g25,
      }} />

      {/* LEFT — WHO/IARC */}
      <div style={{
        position: 'absolute', top: '35%', left: '25%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', width: 400,
      }}>
        <div style={{
          opacity: useFade(20), color: C.g40, fontSize: 14,
          fontFamily, fontWeight: 600, letterSpacing: '0.1em',
        }}>
          WHO / IARC · 2015
        </div>
        <div style={{
          opacity: useFade(30), color: C.white, fontSize: 36,
          fontFamily, fontWeight: 900, marginTop: 20, lineHeight: 1.2,
          textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
          letterSpacing: '0.02em',
        }}>
          PROBABLY CARCINOGENIC
        </div>
        <div style={{
          opacity: useFade(45), color: C.g40, fontSize: 16,
          fontFamily, fontWeight: 400, marginTop: 16, lineHeight: 1.5,
        }}>
          Based on lab animal data and "limited" real-world evidence
        </div>
      </div>

      {/* RIGHT — EPA */}
      <div style={{
        position: 'absolute', top: '35%', left: '75%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', width: 400,
      }}>
        <div style={{
          opacity: useFade(25), color: C.g40, fontSize: 14,
          fontFamily, fontWeight: 600, letterSpacing: '0.1em',
        }}>
          U.S. EPA · 2017
        </div>
        <div style={{
          opacity: useFade(35), color: C.white, fontSize: 36,
          fontFamily, fontWeight: 900, marginTop: 20, lineHeight: 1.2,
          textShadow: '2px 2px 0 rgba(0,0,0,0.4)',
          letterSpacing: '0.02em',
        }}>
          UNLIKELY CARCINOGENIC
        </div>
        <div style={{
          opacity: useFade(50), color: C.g40, fontSize: 16,
          fontFamily, fontWeight: 400, marginTop: 16, lineHeight: 1.5,
        }}>
          Large-scale study of 54,000+ agricultural workers
        </div>
      </div>

      {/* Bottom — "VS" tension */}
      <DrawLine delay={55} w={800} top="60%" color={C.g15} />
      <SubText size={20} delay={60} top="70%" color={C.g60}>
        Different agencies, different methodologies, different conclusions
      </SubText>

      {/* Kennedy callout */}
      <SubText size={16} delay={80} top="82%" color={C.g25}>
        RFK Jr. has long said glyphosate causes cancer — but defended the executive order
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 8 — EXPERT QUOTE ═════════════════════════════════
// "THE OVERALL PICTURE IS MESSY" — oversized keyword snap
const S8Expert: React.FC = () => {
  const messy = useSnap(40, POP);
  const messyScale = interpolate(messy, [0, 1], [1.4, 1]);
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      {/* Quote marks */}
      <div style={{
        position: 'absolute', top: '25%', left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: useFade(8), color: C.g15, fontSize: 200,
        fontFamily, fontWeight: 900, lineHeight: 1,
      }}>
        {'\u201C'}
      </div>

      <SubText size={28} delay={12} top="38%" color={C.g60} weight={400}>
        The overall picture with glyphosate is
      </SubText>

      {/* MESSY — oversized keyword with aggressive pop */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${messyScale})`,
        opacity: messy, color: C.white, fontSize: 120,
        fontFamily, fontWeight: 900, letterSpacing: '0.06em',
        textShadow: '4px 4px 0 rgba(0,0,0,0.5), 8px 8px 0 rgba(0,0,0,0.15)',
      }}>
        MESSY
      </div>

      <DrawLine delay={55} w={500} top="62%" />

      <SubText size={18} delay={60} top="70%" color={C.g40} weight={600}>
        DAVID EASTMOND · PROFESSOR EMERITUS · UC RIVERSIDE
      </SubText>
      <SubText size={16} delay={70} top="78%" color={C.g25}>
        Genetic toxicology and chemical carcinogenesis researcher
      </SubText>
      <SubText size={16} delay={80} top="85%" color={C.g25}>
        WHO/FAO committee member · 2016
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ SCENE 9 — CLOSE ════════════════════════════════════════
const S9Close: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: 'center', alignItems: 'center' }}>
      <DrawLine delay={5} w={800} top="38%" color={C.g25} />
      <SubText size={24} delay={10} top="44%" color={C.g40}>
        The evidence is
      </SubText>
      <CutText size={72} delay={18} top="52%" weight={900}>
        INCONSISTENT
      </CutText>
      <DrawLine delay={30} w={800} top="62%" color={C.g25} />
      <SubText size={20} delay={38} top="72%" color={C.g40}>
        "Different people interpret that in different ways"
      </SubText>
      <SubText size={14} delay={50} top="90%" color={C.g15} weight={600}>
        SOURCE: FACTCHECK.ORG · MULTIPLE PEER-REVIEWED STUDIES · NIH · WHO/IARC
      </SubText>
    </AbsoluteFill>
  );
};

// ═══ MAIN COMPOSITION ═══════════════════════════════════════

export const GlyphosateEdit: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <CameraWrap>
        <Sequence from={T[0]} durationInFrames={D[0]}><S1Hook /></Sequence>
        <Sequence from={T[1]} durationInFrames={D[1]}><S2Order /></Sequence>
        <Sequence from={T[2]} durationInFrames={D[2]}><S3Claims /></Sequence>
        <Sequence from={T[3]} durationInFrames={D[3]}><S4Transition /></Sequence>
        <Sequence from={T[4]} durationInFrames={D[4]}><S5Evidence /></Sequence>
        <Sequence from={T[5]} durationInFrames={D[5]}><S6Regulatory /></Sequence>
        <Sequence from={T[6]} durationInFrames={D[6]}><S7Split /></Sequence>
        <Sequence from={T[7]} durationInFrames={D[7]}><S8Expert /></Sequence>
        <Sequence from={T[8]} durationInFrames={D[8]}><S9Close /></Sequence>
      </CameraWrap>
      <EditorialGrain />
      <Vignette />
    </AbsoluteFill>
  );
};
