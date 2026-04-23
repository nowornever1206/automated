/**
 * FlaticonPromo — Promotional video: Flaticon Premium tại WSOVN
 * ~65s | 1950 frames @ 30fps
 * 
 * Scene Breakdown:
 *   0-4s    HOOK:        "Mệt mỏi tìm icon?"
 *   4-14s   PAIN:        Pain points crossed out
 *   14-19s  SOLUTION:    "FLATICON PREMIUM" reveal
 *   19-26s  STATS:       18.1 triệu icons counter
 *   26-38s  FEATURES:    Feature cards cascade
 *   38-44s  VALUE:       "Không cần ghi nguồn" emphasis
 *   44-54s  PRICE:       Price comparison bars
 *   54-60s  AUDIENCE:    Target audience
 *   60-65s  CTA:         WSOVN call to action
 */
import React from 'react';
import {
  AbsoluteFill, Sequence,
  interpolate, Easing, spring,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import { COLORS } from './motion/tokens';
import { ParticleOverlay } from './atoms/ParticleOverlay';
import { CameraRig } from './camera/CameraRig';
import { CinematicOverlays } from './layouts';
import { MeaningArrow } from './arrows';
import { getAssetById } from './assets';

const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);
const FORMAT_TAGS = ['format-png', 'format-svg', 'format-psd']
  .map((assetId) => getAssetById(assetId))
  .filter(Boolean) as Array<{ id: string; source: string }>;

// ── Shared Styles ───────────────────────────────────────────────────────────
const center: React.CSSProperties = {
  justifyContent: 'center', alignItems: 'center', display: 'flex', flexDirection: 'column',
};
const heroFont: React.CSSProperties = {
  fontFamily: "'Impact', 'Arial Black', 'Bebas Neue', sans-serif",
  fontWeight: 900, textTransform: 'uppercase' as const,
};

// ── Scene 1: HOOK ───────────────────────────────────────────────────────────
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(frame, [0, 12], [1.3, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const line2Op = interpolate(frame, [20, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line2Slide = interpolate(frame, [20, 30], [40, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background }}>
      <div style={{
        ...heroFont, fontSize: 90, color: COLORS.textPrimary,
        opacity: op, transform: `scale(${scale})`, letterSpacing: -1,
      }}>
        MỆT MỎI TÌM ICON?
      </div>
      <div style={{
        ...heroFont, fontSize: 48, color: COLORS.accent,
        opacity: line2Op, transform: `translateY(${line2Slide}px)`,
        marginTop: 16, letterSpacing: 2,
      }}>
        CÓ Ý TƯỞNG RỒI... NHƯNG
      </div>
      <ParticleOverlay type="sparkles" count={12} color={COLORS.accent} intensity={0.3} />
    </AbsoluteFill>
  );
};

// ── Scene 2: PAIN POINTS ────────────────────────────────────────────────────
const PAINS = [
  'Tìm icon mãi không ra bộ đẹp',
  'Dính giới hạn tải xuống',
  'Phải ghi nguồn / attribution',
  'Bị khóa định dạng SVG, PSD',
  'Nhảy qua quá nhiều tab',
];

const PainScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background, padding: 100 }}>
      <div style={{ width: '80%' }}>
        {PAINS.map((text, i) => {
          const delay = i * 35;
          const op = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const slideX = interpolate(frame, [delay, delay + 10], [-80, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          // Strikethrough animation
          const strikeDelay = delay + 20;
          const strikeW = interpolate(frame, [strikeDelay, strikeDelay + 8], [0, 100], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const textDim = interpolate(frame, [strikeDelay, strikeDelay + 8], [1, 0.35], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });

          return (
            <div key={i} style={{
              position: 'relative',
              opacity: op, transform: `translateX(${slideX}px)`,
              marginBottom: 24,
            }}>
              <div style={{
                ...heroFont, fontSize: 36, color: COLORS.textPrimary,
                opacity: textDim,
              }}>
                ✕ {text}
              </div>
              <div style={{
                position: 'absolute', top: '50%', left: 0,
                width: `${strikeW}%`, height: 3,
                backgroundColor: COLORS.label,
                transform: 'translateY(-50%)',
              }} />
            </div>
          );
        })}
      </div>
      <div style={{
        ...heroFont, fontSize: 32, color: COLORS.label,
        marginTop: 40, letterSpacing: 4,
        opacity: interpolate(frame, [180, 195], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
      }}>
        RẤT MẤT HỨNG. RẤT NGẮT FLOW.
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 3: SOLUTION REVEAL ────────────────────────────────────────────────
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boomScale = spring({ frame: frame - 10, fps, config: { stiffness: 300, damping: 10, mass: 0.8 } });
  const subtitleOp = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const glowPulse = 0.3 + Math.sin(frame / fps * 3) * 0.15;

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background }}>
      <div style={{
        ...heroFont, fontSize: 130, color: COLORS.accent,
        transform: `scale(${boomScale})`, transformOrigin: 'center',
        textShadow: `0 0 60px ${COLORS.accent}${Math.round(glowPulse * 255).toString(16).padStart(2, '0')}`,
        letterSpacing: -2,
      }}>
        FLATICON
      </div>
      <div style={{
        ...heroFont, fontSize: 60, color: COLORS.textPrimary,
        letterSpacing: 20, marginTop: -10,
        opacity: interpolate(frame, [20, 35], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
      }}>
        PREMIUM
      </div>
      <div style={{
        fontSize: 28, color: '#888', fontWeight: 600,
        opacity: subtitleOp, marginTop: 30, letterSpacing: 2,
      }}>
        GIẢI PHÁP CHO MỌI NHU CẦU ICON
      </div>
      <ParticleOverlay type="fireflies" count={25} color={COLORS.accent} intensity={0.5} />
    </AbsoluteFill>
  );
};

// ── Scene 4: STATS COUNTER ──────────────────────────────────────────────────
const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const countDur = fps * 2;
  const progress = interpolate(frame, [15, 15 + countDur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const value = (progress * 18.1).toFixed(1);
  const labelOp = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const scaleIn = spring({ frame, fps, config: { stiffness: 200, damping: 15 } });

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background }}>
      <div style={{ transform: `scale(${scaleIn})`, textAlign: 'center' }}>
        <div style={{
          ...heroFont, fontSize: 160, color: COLORS.accent, letterSpacing: -4,
        }}>
          {value}
          <span style={{ fontSize: 80 }}>M+</span>
        </div>
        <div style={{
          ...heroFont, fontSize: 40, color: COLORS.textPrimary,
          letterSpacing: 8, opacity: labelOp,
        }}>
          ICONS & STICKERS
        </div>
        <div style={{
          display: 'flex', gap: 24, marginTop: 40, justifyContent: 'center',
          opacity: labelOp,
        }}>
          {FORMAT_TAGS.map((asset, i) => (
            <div key={asset.id} style={{
              padding: '8px 20px', borderRadius: 6,
              border: `2px solid ${COLORS.accent}`,
              color: COLORS.accent, fontSize: 18, fontWeight: 700,
              letterSpacing: 2,
              opacity: interpolate(frame, [80 + i * 8, 88 + i * 8], [0, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
              }),
              transform: `scale(${interpolate(frame, [80 + i * 8, 90 + i * 8], [0.5, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              })})`,
            }}>
              {asset.source.replace('label:', '').toUpperCase()}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 5: FEATURES ───────────────────────────────────────────────────────
const FEATURES = [
  { icon: '📦', title: 'Collections', desc: 'Tạo bộ sưu tập riêng' },
  { icon: '✏️', title: 'Editor Online', desc: 'Chỉnh sửa icon ngay trên web' },
  { icon: '🔌', title: 'Adobe Plugin', desc: 'PS, AI, AE tích hợp trực tiếp' },
  { icon: '🚫', title: 'No Attribution', desc: 'Không cần ghi nguồn' },
  { icon: '⚡', title: 'Unlimited', desc: 'Tải không giới hạn' },
  { icon: '🎨', title: 'Style Packs', desc: 'Icon đồng bộ phong cách' },
];

const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      ...center, backgroundColor: COLORS.background, padding: 80,
      flexDirection: 'row', flexWrap: 'wrap', gap: 30,
    }}>
      {FEATURES.map((f, i) => {
        const delay = i * 18;
        const cardOp = interpolate(frame, [delay, delay + 12], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        const cardY = interpolate(frame, [delay, delay + 12], [30, 0], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });

        return (
          <div key={i} style={{
            width: 480, padding: '28px 32px',
            backgroundColor: '#111118',
            borderRadius: 16,
            border: '1px solid #222',
            opacity: cardOp,
            transform: `translateY(${cardY}px)`,
            display: 'flex', alignItems: 'center', gap: 20,
          }}>
            <div style={{ fontSize: 42 }}>{f.icon}</div>
            <div>
              <div style={{
                ...heroFont, fontSize: 24, color: COLORS.accent,
                letterSpacing: 2,
              }}>{f.title}</div>
              <div style={{
                fontSize: 18, color: '#aaa', marginTop: 4,
                fontWeight: 500,
              }}>{f.desc}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ── Scene 6: VALUE PROPOSITION ──────────────────────────────────────────────
const ValueScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boom = spring({ frame: frame - 15, fps, config: { stiffness: 250, damping: 12, mass: 0.8 } });
  const subOp = interpolate(frame, [50, 65], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const glowPulse = 0.4 + Math.sin(frame / fps * 2.5) * 0.2;

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background }}>
      <div style={{ textAlign: 'center', transform: `scale(${boom})` }}>
        <div style={{
          ...heroFont, fontSize: 70, color: COLORS.textPrimary,
          letterSpacing: 2,
        }}>
          KHÔNG CẦN
        </div>
        <div style={{
          ...heroFont, fontSize: 110, color: COLORS.accent,
          letterSpacing: -2, marginTop: -10,
          textShadow: `0 0 40px rgba(245, 229, 0, ${glowPulse})`,
        }}>
          GHI NGUỒN
        </div>
        <div style={{
          ...heroFont, fontSize: 36, color: '#888',
          letterSpacing: 6, marginTop: 20, opacity: subOp,
        }}>
          KHÔNG QUẢNG CÁO • KHÔNG GIỚI HẠN
        </div>
      </div>
      <ParticleOverlay type="lightRays" count={4} intensity={0.3} />
    </AbsoluteFill>
  );
};

// ── Scene 7: PRICE COMPARISON ───────────────────────────────────────────────
const PriceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Animated bar widths
  const bar1W = interpolate(frame, [20, 55], [0, 80], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const bar2W = interpolate(frame, [30, 60], [0, 28], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const saveOp = interpolate(frame, [80, 95], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const savePulse = 1 + Math.sin(frame / fps * 4) * 0.05;

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background, padding: 100 }}>
      <div style={{
        ...heroFont, fontSize: 36, color: COLORS.textPrimary,
        letterSpacing: 4, opacity: titleOp, marginBottom: 50,
      }}>
        SO SÁNH GIÁ / NĂM
      </div>

      <div style={{ width: '75%' }}>
        {/* Original price bar */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 30 }}>
          <div style={{ width: 180, color: '#888', fontSize: 20, fontWeight: 600, textAlign: 'right', marginRight: 20 }}>
            Mua gốc
          </div>
          <div style={{ flex: 1, height: 48, backgroundColor: '#1a1a2e', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{
              width: `${bar1W}%`, height: '100%',
              backgroundColor: '#FF4444',
              borderRadius: 8, display: 'flex', alignItems: 'center',
              justifyContent: 'flex-end', paddingRight: 16,
            }}>
              <span style={{ ...heroFont, fontSize: 22, color: '#fff' }}>
                89.99 EUR (~2.400.000đ)
              </span>
            </div>
          </div>
        </div>

        {/* WSOVN price bar */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 180, color: COLORS.accent, fontSize: 20, fontWeight: 700, textAlign: 'right', marginRight: 20 }}>
            WSOVN
          </div>
          <div style={{ flex: 1, height: 48, backgroundColor: '#1a1a2e', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{
              width: `${bar2W}%`, height: '100%',
              backgroundColor: COLORS.accent,
              borderRadius: 8, display: 'flex', alignItems: 'center',
              justifyContent: 'flex-end', paddingRight: 16,
            }}>
              <span style={{ ...heroFont, fontSize: 22, color: '#000' }}>
                497.000đ
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Savings callout */}
      <div style={{
        marginTop: 50, padding: '16px 40px',
        backgroundColor: `${COLORS.accent}15`,
        border: `2px solid ${COLORS.accent}`,
        borderRadius: 12,
        opacity: saveOp, transform: `scale(${savePulse})`,
      }}>
        <span style={{ ...heroFont, fontSize: 36, color: COLORS.accent, letterSpacing: 2 }}>
          TIẾT KIỆM ~80%
        </span>
      </div>
      <MeaningArrow
        from={{ x: 1200, y: 545 }}
        to={{ x: 840, y: 620 }}
        delay={62}
        duration={18}
        meaning="compare"
        color={COLORS.accent}
        thickness={4}
      />
    </AbsoluteFill>
  );
};

// ── Scene 8: AUDIENCE ───────────────────────────────────────────────────────
const ROLES = ['DESIGNER', 'DEVELOPER', 'MARKETER', 'GIÁO VIÊN', 'HỌC SINH', 'CREATOR'];

const AudienceScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ ...center, backgroundColor: COLORS.background }}>
      <div style={{
        ...heroFont, fontSize: 32, color: '#888', letterSpacing: 6,
        marginBottom: 40,
        opacity: interpolate(frame, [0, 10], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
      }}>
        PHÙ HỢP CHO
      </div>
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 20,
        justifyContent: 'center', maxWidth: 900,
      }}>
        {ROLES.map((role, i) => {
          const delay = 10 + i * 12;
          const op = interpolate(frame, [delay, delay + 8], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const sc = interpolate(frame, [delay, delay + 10], [0.6, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });

          return (
            <div key={i} style={{
              ...heroFont, fontSize: 28, color: COLORS.accent,
              padding: '12px 28px', borderRadius: 8,
              border: `2px solid ${COLORS.accent}44`,
              backgroundColor: '#111118',
              letterSpacing: 3, opacity: op,
              transform: `scale(${sc})`,
            }}>
              {role}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 9: CTA ────────────────────────────────────────────────────────────
const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 1 + Math.sin(frame / fps * 3) * 0.03;
  const bgGlow = 0.15 + Math.sin(frame / fps * 2) * 0.1;
  const mainOp = spring({ frame, fps, config: { stiffness: 200, damping: 20 } });

  return (
    <AbsoluteFill style={{
      ...center, backgroundColor: COLORS.background,
      background: `radial-gradient(circle at center, rgba(245,229,0,${bgGlow}) 0%, ${COLORS.background} 70%)`,
    }}>
      <div style={{ opacity: mainOp, textAlign: 'center' }}>
        <div style={{
          ...heroFont, fontSize: 80, color: COLORS.accent,
          letterSpacing: -1, transform: `scale(${pulse})`,
        }}>
          FLATICON PREMIUM
        </div>
        <div style={{
          ...heroFont, fontSize: 36, color: COLORS.textPrimary,
          letterSpacing: 8, marginTop: 10,
          opacity: interpolate(frame, [15, 30], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          }),
        }}>
          TẠI WSOVN
        </div>
        <div style={{
          marginTop: 40, padding: '16px 50px',
          backgroundColor: COLORS.accent,
          borderRadius: 12, display: 'inline-block',
          transform: `scale(${pulse})`,
          opacity: interpolate(frame, [30, 45], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          }),
        }}>
          <span style={{
            ...heroFont, fontSize: 30, color: '#000', letterSpacing: 4,
          }}>
            CHỈ 497.000Đ / NĂM
          </span>
        </div>
        <div style={{
          fontSize: 20, color: '#666', marginTop: 30, fontWeight: 500,
          opacity: interpolate(frame, [45, 60], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          }),
        }}>
          Nhanh hơn • Đẹp hơn • Chuyên nghiệp hơn
        </div>
      </div>
      <ParticleOverlay type="fireflies" count={30} color={COLORS.accent} intensity={0.4} />
    </AbsoluteFill>
  );
};

// ── Main Composition ────────────────────────────────────────────────────────
export const FlaticonPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <CameraRig mode="drift" startScale={1.01} endScale={1.04} strength={0.03}>
        <Sequence from={s(0)} durationInFrames={s(4)}>
          <HookScene />
        </Sequence>
        <Sequence from={s(4)} durationInFrames={s(10)}>
          <PainScene />
        </Sequence>
        <Sequence from={s(14)} durationInFrames={s(5)}>
          <SolutionScene />
        </Sequence>
        <Sequence from={s(19)} durationInFrames={s(7)}>
          <StatsScene />
        </Sequence>
        <Sequence from={s(26)} durationInFrames={s(12)}>
          <FeaturesScene />
        </Sequence>
        <Sequence from={s(38)} durationInFrames={s(6)}>
          <ValueScene />
        </Sequence>
        <Sequence from={s(44)} durationInFrames={s(10)}>
          <PriceScene />
        </Sequence>
        <Sequence from={s(54)} durationInFrames={s(6)}>
          <AudienceScene />
        </Sequence>
        <Sequence from={s(60)} durationInFrames={s(5)}>
          <CtaScene />
        </Sequence>
      </CameraRig>
      <CinematicOverlays grainOpacity={0.05} vignetteOpacity={0.42} />
    </AbsoluteFill>
  );
};

export const FLATICON_DURATION = s(65);
