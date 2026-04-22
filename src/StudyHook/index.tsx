import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img, staticFile } from 'remotion';

const C = { bg: '#0A0A0C', white: '#FFFFFF', yellow: '#F5E500', red: '#CC0000', green: '#22C55E', dim: 'rgba(255,255,255,0.55)' };

const FilmGrain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width="100%" height="100%" style={{ position:'absolute', inset:0, zIndex:999, pointerEvents:'none', opacity:0.05 }}>
      <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={f*3}/><feColorMatrix type="saturate" values="0"/></filter>
      <rect width="100%" height="100%" filter="url(#g)"/>
    </svg>
  );
};

const Vignette: React.FC = () => (
  <div style={{ position:'absolute', inset:0, zIndex:998, pointerEvents:'none',
    background:'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)' }} />
);

const Scene: React.FC<{ children: React.ReactNode; start: number; dur: number }> = ({ children, start, dur }) => {
  const f = useCurrentFrame();
  if (f < start || f >= start + dur) return null;
  const l = f - start;
  const zoom = interpolate(l, [0, dur], [1, 1.04], { extrapolateRight:'clamp' });
  const fi = interpolate(l, [0, 8], [0, 1], { extrapolateRight:'clamp' });
  const fo = interpolate(l, [dur-8, dur], [1, 0], { extrapolateRight:'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor:C.bg, opacity:fi*fo, transform:`scale(${zoom})` }}>
      {children}
    </AbsoluteFill>
  );
};

const BR: React.FC<{ text:string; color?:string; size?:number; delay?:number; glow?:boolean; style?:React.CSSProperties }> =
  ({ text, color=C.white, size=54, delay=0, glow=false, style={} }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay+12], [0,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
    const blur = interpolate(f, [delay, delay+18], [15,0], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
    return (
      <div style={{ color, fontSize:size, fontWeight:900, letterSpacing:2, textAlign:'center',
        textTransform:'uppercase' as const, lineHeight:1.25, opacity:op,
        filter:`blur(${blur}px)${glow?` drop-shadow(0 0 20px ${color}) drop-shadow(0 0 40px ${color})`:''}`, ...style }}>
        {text}
      </div>
    );
  };

const SP: React.FC<{ text:string; color?:string; size?:number; delay?:number }> =
  ({ text, color=C.red, size=130, delay=0 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [delay, delay+3], [0,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
    const s = interpolate(f, [delay, delay+8], [3,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic) });
    return (
      <div style={{ color, fontSize:size, fontWeight:900, letterSpacing:6, textAlign:'center',
        textTransform:'uppercase' as const, opacity:op, transform:`scale(${s})`,
        filter:`drop-shadow(0 0 30px ${color}) drop-shadow(0 0 60px ${color})` }}>
        {text}
      </div>
    );
  };

const WBW: React.FC<{ words:string[]; color?:string; size?:number; startDelay?:number; glow?:boolean }> =
  ({ words, color=C.yellow, size=60, startDelay=0, glow=false }) => {
    const f = useCurrentFrame();
    return (
      <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:14 }}>
        {words.map((w,i) => {
          const d = startDelay + i*5;
          const op = interpolate(f, [d, d+6], [0,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
          const y = interpolate(f, [d, d+8], [20,0], { extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic) });
          return <span key={i} style={{ color, fontSize:size, fontWeight:900, letterSpacing:2,
            textTransform:'uppercase' as const, opacity:op, transform:`translateY(${y}px)`, display:'inline-block',
            filter:glow?`drop-shadow(0 0 15px ${color})`:'none' }}>{w}</span>;
        })}
      </div>
    );
  };

const Badge: React.FC<{ text:string; delay:number; color?:string }> = ({ text, delay, color=C.white }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [delay, delay+8], [0,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
  const x = interpolate(f, [delay, delay+10], [-30,0], { extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic) });
  return (
    <div style={{ opacity:op, transform:`translateX(${x}px)` }}>
      <div style={{ padding:'8px 24px', border:`2px solid ${color}`, color, fontSize:26, fontWeight:900,
        letterSpacing:2, textTransform:'uppercase' as const }}>{text}</div>
    </div>
  );
};

const Bullet: React.FC<{ items:string[]; startDelay?:number; color?:string; size?:number }> =
  ({ items, startDelay=0, color=C.white, size=34 }) => {
    const f = useCurrentFrame();
    return (
      <div style={{ display:'flex', flexDirection:'column', gap:18, alignItems:'flex-start', padding:'0 200px' }}>
        {items.map((item,i) => {
          const d = startDelay + i*18;
          const op = interpolate(f, [d, d+10], [0,1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
          const x = interpolate(f, [d, d+12], [-20,0], { extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic) });
          return (
            <div key={i} style={{ opacity:op, transform:`translateX(${x}px)`, display:'flex', alignItems:'center', gap:20 }}>
              <span style={{ color:C.yellow, fontSize:size*0.7, lineHeight:1 }}>▸</span>
              <span style={{ color, fontSize:size, fontWeight:800, letterSpacing:1.5,
                textTransform:'uppercase' as const }}>{item}</span>
            </div>
          );
        })}
      </div>
    );
  };

// ── Timeline: 14 scenes × avg 6.5s = ~90s = 2700 frames ──
// T[i] = start frame, D[i] = duration frames
const T = [0, 180, 330, 480, 630, 810, 990, 1170, 1380, 1560, 1740, 1950, 2130, 2370];
const D = [180,150, 150, 150, 180, 180, 180, 210,  180,  180,  210,  180,  240,  300];

// S1: "You don't hate studying, you hate feeling like you're wasting hours"
const S1 = () => (
  <Scene start={T[0]} dur={D[0]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20, padding:'0 180px' }}>
      <BR text="YOU DON'T HATE STUDYING" color={C.yellow} size={62} delay={T[0]+5} glow />
      <BR text="YOU HATE FEELING LIKE YOU'RE" color={C.white} size={42} delay={T[0]+30} />
      <BR text="WASTING HOURS AND GETTING NOWHERE" color={C.white} size={38} delay={T[0]+55} />
    </div>
  </Scene>
);

// S2: Scroll for hours but can't study
const S2 = () => (
  <Scene start={T[1]} dur={D[1]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, padding:'0 180px' }}>
      <BR text="IF YOU CAN SCROLL FOR HOURS" color={C.white} size={44} delay={T[1]+5} />
      <BR text="BUT CAN'T STUDY FOR 20 MINUTES" color={C.red} size={44} delay={T[1]+28} glow />
      <BR text="YOUR PROBLEM ISN'T DISCIPLINE" color={C.white} size={36} delay={T[1]+55} />
      <BR text="YOU'RE AVOIDING SOMETHING BIGGER" color={C.yellow} size={36} delay={T[1]+78} glow />
    </div>
  </Scene>
);

// S3: Not dumb — study like a weapon
const S3 = () => (
  <Scene start={T[2]} dur={D[2]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16, padding:'0 180px' }}>
      <BR text="MOST PEOPLE DON'T FAIL BECAUSE THEY'RE DUMB" color={C.white} size={40} delay={T[2]+5} />
      <BR text="THEY FAIL BECAUSE THEY STUDY LIKE" color={C.white} size={38} delay={T[2]+35} />
      <div style={{ display:'flex', gap:24, alignItems:'center', marginTop:8 }}>
        <BR text="A CHORE" color={C.red} size={60} delay={T[2]+60} glow />
        <BR text="NOT A" color={C.white} size={38} delay={T[2]+70} />
        <BR text="WEAPON" color={C.yellow} size={60} delay={T[2]+80} glow />
      </div>
    </div>
  </Scene>
);

// S4: Motivation shows up AFTER you start
const S4 = () => (
  <Scene start={T[3]} dur={D[3]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18 }}>
      <BR text="YOU KEEP WAITING TO 'FEEL MOTIVATED'" color={C.white} size={40} delay={T[3]+5} />
      <BR text="MOTIVATION SHOWS UP" color={C.yellow} size={62} delay={T[3]+30} glow />
      <BR text="AFTER YOU START" color={C.yellow} size={62} delay={T[3]+50} glow />
      <BR text="NOT BEFORE" color={C.red} size={80} delay={T[3]+75} glow />
    </div>
  </Scene>
);

// S5: Notifications stealing your future
const S5 = () => (
  <Scene start={T[4]} dur={D[4]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16 }}>
      <BR text="YOU DON'T NEED MORE TIME" color={C.white} size={48} delay={T[4]+5} />
      <BR text="YOU NEED FEWER DISTRACTIONS" color={C.yellow} size={48} delay={T[4]+25} glow />
      <div style={{ display:'flex', flexDirection:'column', gap:12, marginTop:12 }}>
        <Badge text="Every notification" delay={T[4]+50} color={C.red} />
        <Badge text="Every scroll" delay={T[4]+65} color={C.red} />
        <Badge text="Every 'just 5 minutes'" delay={T[4]+80} color={C.red} />
      </div>
      <BR text="IS QUIETLY STEALING YOUR FUTURE" color={C.white} size={36} delay={T[4]+110} />
    </div>
  </Scene>
);

// S6: Clarity vs Confusion
const S6 = () => (
  <Scene start={T[5]} dur={D[5]}>
    <div style={{ display:'flex', height:'100%' }}>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14, backgroundColor:'rgba(245,229,0,0.06)' }}>
        <BR text="CLARITY" color={C.yellow} size={70} delay={T[5]+5} glow />
        <BR text="MAKES STUDYING" color={C.white} size={34} delay={T[5]+25} />
        <BR text="ADDICTIVE" color={C.green} size={50} delay={T[5]+40} glow />
      </div>
      <div style={{ width:2, backgroundColor:C.white, opacity:0.2, alignSelf:'stretch', margin:'60px 0' }} />
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14, backgroundColor:'rgba(204,0,0,0.06)' }}>
        <BR text="CONFUSION" color={C.red} size={70} delay={T[5]+60} glow />
        <BR text="MAKES IT" color={C.white} size={34} delay={T[5]+80} />
        <BR text="UNBEARABLE" color={C.red} size={50} delay={T[5]+95} glow />
      </div>
    </div>
  </Scene>
);

// S7: Broken cycle — Read→Forget→Panic→Repeat
const S7 = () => (
  <Scene start={T[6]} dur={D[6]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20 }}>
      <BR text="MOST PEOPLE STUDY LIKE THIS:" color={C.white} size={44} delay={T[6]+5} />
      <div style={{ display:'flex', gap:20, alignItems:'center', marginTop:8 }}>
        {['READ','FORGET','PANIC','REPEAT'].map((w,i) => (
          <React.Fragment key={i}>
            <Badge text={w} delay={T[6]+30+i*15} color={i===2?C.red:C.white} />
            {i<3 && <BR text="→" color={C.dim} size={30} delay={T[6]+38+i*15} />}
          </React.Fragment>
        ))}
      </div>
      <BR text="THAT'S A BROKEN SYSTEM" color={C.red} size={54} delay={T[6]+110} glow />
      <BR text="YOU KEEP TRUSTING" color={C.white} size={42} delay={T[6]+130} />
    </div>
  </Scene>
);

// S8: Weak reasons — not lazy people
const S8 = () => (
  <Scene start={T[7]} dur={D[7]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18 }}>
      <BR text="YOU THINK YOU NEED MOTIVATION" color={C.white} size={44} delay={T[7]+5} />
      <BR text="WHAT YOU ACTUALLY NEED:" color={C.yellow} size={52} delay={T[7]+30} glow />
      <Bullet items={['A SYSTEM','A CLEAR TARGET','A REASON THAT SCARES YOU']} startDelay={T[7]+55} color={C.white} size={32} />
      <BR text="LAZY PEOPLE DON'T EXIST" color={C.red} size={52} delay={T[7]+125} glow />
    </div>
  </Scene>
);

// S9: Trading hours for regret
const S9 = () => (
  <Scene start={T[8]} dur={D[8]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18 }}>
      <BR text="YOU DON'T NEED TO STUDY HARDER" color={C.white} size={44} delay={T[8]+5} />
      <BR text="STUDY LIKE IT MATTERS" color={C.yellow} size={70} delay={T[8]+30} glow />
      <div style={{ display:'flex', gap:30, marginTop:10 }}>
        <div style={{ textAlign:'center' as const }}>
          <BR text="HOURS OF COMFORT" color={C.red} size={38} delay={T[8]+65} />
        </div>
        <BR text="→" color={C.dim} size={38} delay={T[8]+80} />
        <div style={{ textAlign:'center' as const }}>
          <BR text="YEARS OF REGRET" color={C.red} size={38} delay={T[8]+85} glow />
        </div>
      </div>
      <SP text="LOSING DEAL." color={C.red} size={90} delay={T[8]+120} />
    </div>
  </Scene>
);

// S10: Action steps — turn off phone, timer, one task
const S10 = () => (
  <Scene start={T[9]} dur={D[9]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14 }}>
      <BR text="IF YOU WANT TO STUDY BETTER:" color={C.yellow} size={52} delay={T[9]+5} glow />
      <Bullet items={['TURN OFF YOUR PHONE','SET A TIMER','PICK ONE TASK','FINISH IT FULLY']} startDelay={T[9]+30} color={C.white} size={34} />
      <BR text="MULTITASKING = BUSY + ACHIEVE NOTHING" color={C.red} size={34} delay={T[9]+120} glow />
    </div>
  </Scene>
);

// S11: Procrastination = fear wearing a mask
const S11 = () => (
  <Scene start={T[10]} dur={D[10]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18 }}>
      <BR text="IF YOU KEEP PROCRASTINATING, ASK:" color={C.white} size={40} delay={T[10]+5} />
      <Bullet items={["WHAT AM I AVOIDING?","WHY DOES THIS FEEL HEAVY?","WHAT'S THE SMALLEST STEP?"]} startDelay={T[10]+30} color={C.yellow} size={32} />
      <BR text="PROCRASTINATION ISN'T LAZINESS" color={C.white} size={42} delay={T[10]+110} />
      <SP text="IT'S FEAR." color={C.red} size={100} delay={T[10]+140} />
    </div>
  </Scene>
);

// S12: Mastery built on ugly beginnings
const S12 = () => (
  <Scene start={T[11]} dur={D[11]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16 }}>
      <BR text="STUDY BECOMES POWERFUL WHEN YOU:" color={C.yellow} size={48} delay={T[11]+5} glow />
      <Bullet items={['STOP CHASING PERFECTION','START TRACKING PROGRESS','ACCEPT BEING BAD AT FIRST']} startDelay={T[11]+30} color={C.white} size={32} />
      <BR text="MASTERY IS BUILT ON" color={C.white} size={40} delay={T[11]+110} />
      <BR text="UGLY BEGINNINGS" color={C.yellow} size={60} delay={T[11]+130} glow />
    </div>
  </Scene>
);

// S13: Test yourself — active effort
const S13 = () => (
  <Scene start={T[12]} dur={D[12]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16 }}>
      <BR text="FOR REAL RESULTS:" color={C.yellow} size={56} delay={T[12]+5} glow />
      <Bullet items={['TEST YOURSELF','TEACH WHAT YOU LEARN','REPEAT DAILY','REST WITHOUT GUILT']} startDelay={T[12]+30} color={C.white} size={32} />
      <BR text="INFORMATION DOESN'T STICK" color={C.dim} size={36} delay={T[12]+120} />
      <BR text="ACTIVE EFFORT DOES" color={C.yellow} size={52} delay={T[12]+145} glow />
    </div>
  </Scene>
);

// S14: Real progress — understand deeper, quit excuses
const S14 = () => (
  <Scene start={T[13]} dur={D[13]}>
    <div style={{ display:'flex', height:'100%', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18 }}>
      <BR text="REAL PROGRESS COMES FROM:" color={C.yellow} size={52} delay={T[13]+5} glow />
      <Bullet items={['UNDERSTANDING DEEPER','FOCUSING LONGER','QUITTING EXCUSES SOONER']} startDelay={T[13]+30} color={C.white} size={34} />
      <div style={{ marginTop:24 }}>
        <WBW words={['NOT','MORE.','BETTER.']} color={C.yellow} size={90} startDelay={T[13]+110} glow />
      </div>
    </div>
  </Scene>
);

// Total: T[13]+D[13] = 2370+300 = 2670 frames (~89s)
export const StudyHook: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor:C.bg, fontFamily:"'Impact','Arial Black','Helvetica Neue',sans-serif" }}>
    <S1/><S2/><S3/><S4/><S5/><S6/><S7/><S8/><S9/><S10/><S11/><S12/><S13/><S14/>
    <FilmGrain/>
    <Vignette/>
  </AbsoluteFill>
);
