import React from 'react';

export const ProFigure: React.FC<{
  gender?: 'male' | 'female';
  pose?: 'standing';
  x?: number;
  y?: number;
  s?: number;
  color?: string;
}> = (props) => {
  const { x = 0, y = 0, s = 1, color = '#FFF' } = props;

  const strokeBody = 4;
  const strokeLimb = 2.5;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${s})`,
        transformOrigin: 'bottom center',
      }}
    >
      <svg width="150" height="260" viewBox="0 0 150 260" style={{ overflow: 'visible' }}>
        <circle cx="75" cy="40" r="16" stroke={color} strokeWidth={strokeBody} fill="none" />
        <circle cx="69" cy="38" r="1.5" fill={color} />
        <circle cx="81" cy="38" r="1.5" fill={color} />
        <path d="M 71 46 Q 75 48 79 46" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" />

        <path d="M 75 56 L 75 130" stroke={color} strokeWidth={strokeBody} strokeLinecap="round" fill="none" />
        <path d="M 65 130 L 85 130" stroke={color} strokeWidth={strokeBody} strokeLinecap="round" fill="none" />

        <path
          d="M 75 62 C 60 62 53 68 53 85 L 53 125"
          stroke={color}
          strokeWidth={strokeLimb}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 75 62 C 90 62 97 68 97 85 L 97 125"
          stroke={color}
          strokeWidth={strokeLimb}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        <circle cx="53" cy="125" r="3" fill={color} />
        <circle cx="97" cy="125" r="3" fill={color} />

        <path
          d="M 67 130 L 62 190 L 62 250 L 48 250"
          stroke={color}
          strokeWidth={strokeLimb}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 83 130 L 88 190 L 88 250 L 102 250"
          stroke={color}
          strokeWidth={strokeLimb}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        <circle cx="62" cy="190" r="2.5" fill={color} />
        <circle cx="88" cy="190" r="2.5" fill={color} />
      </svg>
    </div>
  );
};
