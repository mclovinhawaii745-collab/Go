import React from 'react';
import {C} from './theme';

export type Mood = 'neutral' | 'serious' | 'deadpan' | 'happy' | 'shock' | 'sad' | 'tired';

const st = {stroke: C.ink, strokeWidth: 8, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

// bo/bi — зміщення зовнішнього/внутрішнього краю брови, lid — повіко (0..1), eye — розмір ока
const MOODS: Record<Mood, {bo: number; bi: number; lid: number; eye: number}> = {
  neutral: {bo: 0, bi: 0, lid: 0, eye: 1},
  serious: {bo: -6, bi: 16, lid: 0.15, eye: 1},
  deadpan: {bo: 2, bi: 2, lid: 0.5, eye: 0.9},
  happy: {bo: -16, bi: -16, lid: 0, eye: 1},
  shock: {bo: -34, bi: -34, lid: 0, eye: 1.2},
  sad: {bo: 8, bi: -18, lid: 0.2, eye: 1},
  tired: {bo: 6, bi: 6, lid: 0.45, eye: 0.9},
};

const Mouth: React.FC<{mood: Mood}> = ({mood}) => {
  switch (mood) {
    case 'happy':
      return (
        <g>
          <path d="M-48 -470 Q0 -395 48 -470 Z" fill="#3a1d18" {...st} />
          <ellipse cx={0} cy={-433} rx={20} ry={11} fill="#a8493f" />
        </g>
      );
    case 'shock':
      return <ellipse cx={0} cy={-440} rx={20} ry={29} fill="#3a1d18" {...st} />;
    case 'sad':
      return <path d="M-30 -438 Q0 -470 30 -438" fill="none" {...st} />;
    case 'serious':
      return <path d="M-30 -447 L30 -452" fill="none" {...st} />;
    case 'deadpan':
      return <path d="M-24 -450 H24" fill="none" {...st} />;
    case 'tired':
      return <path d="M-26 -448 Q-8 -440 0 -448 T26 -446" fill="none" {...st} />;
    default:
      return <path d="M-22 -452 Q0 -444 22 -452" fill="none" {...st} />;
  }
};

export type CharProps = {
  x: number;
  y: number; // позиція ступень (або низу торса для bust)
  scale?: number;
  mood?: Mood;
  hoodie?: string;
  pants?: string;
  view?: 'front' | 'back';
  sx?: number; // стиск по ширині (ефект повороту)
  armsUp?: number; // 0..1
  prop?: 'none' | 'backpack' | 'beer' | 'cert';
  look?: number; // -1..1 погляд убік
  lookY?: number; // -1..1 погляд вниз
  tilt?: number; // нахил голови, градуси
  headDown?: number; // голова вниз (одиниці персонажа)
  walk?: number; // фаза ходьби (радіани)
  bob?: number;
  sit?: boolean;
  flip?: boolean;
  bust?: boolean; // тільки торс і голова (за партою)
  opacity?: number;
  hair?: string;
};

export const Character: React.FC<CharProps> = ({
  x,
  y,
  scale = 1,
  mood = 'neutral',
  hoodie = C.orange,
  pants = C.denim,
  view = 'front',
  sx = 1,
  armsUp = 0,
  prop = 'none',
  look = 0,
  lookY = 0,
  tilt = 0,
  headDown = 0,
  walk = 0,
  bob = 0,
  sit = false,
  flip = false,
  bust = false,
  opacity = 1,
  hair = C.hair,
}) => {
  const m = MOODS[mood];
  const sw = Math.sin(walk);
  const legA = sw * 28;
  let aL = 6 + armsUp * 160 - sw * 25;
  let aR = -(6 + armsUp * 160) - sw * 25;
  if (armsUp === 0 && prop === 'beer') aR = -22;
  if (armsUp === 0 && prop === 'cert') aR = -30;
  const ry = 33 * m.eye;
  const eyeY = -525;
  const browBase = -578;
  const clipId = `ecl-${mood}`;
  const back = view === 'back';

  const leg = (hx: number, a: number) => (
    <g transform={`rotate(${sit ? -90 : a} ${hx} -210)`}>
      <rect x={hx - 27} y={-215} width={54} height={195} rx={12} fill={pants} {...st} />
      <path d={`M${hx - 31} -28 h72 q20 0 20 20 v18 h-108 v-18 q0 -20 16 -20z`} fill={C.paper} {...st} />
      <path d={`M${hx - 31} 4 h108`} stroke={C.ink} strokeWidth={8} />
    </g>
  );

  const arm = (side: 'L' | 'R', angle: number) => {
    const px = side === 'L' ? -104 : 104;
    return (
      <g transform={`translate(${px} -405) rotate(${angle})`}>
        <rect x={-24} y={-12} width={48} height={190} rx={24} fill={hoodie} {...st} />
        <circle cx={0} cy={190} r={26} fill={C.skin} {...st} />
        {side === 'R' && prop === 'beer' && armsUp === 0 && (
          <g transform="translate(0 8)">
            <rect x={-24} y={-34} width={48} height={78} rx={9} fill={C.yellow} {...st} />
            <rect x={-24} y={-10} width={48} height={28} fill={C.red} {...st} />
            <ellipse cx={0} cy={-34} rx={24} ry={6} fill={C.grey} {...st} />
          </g>
        )}
        {side === 'R' && prop === 'cert' && armsUp === 0 && (
          <g transform="translate(6 -8) rotate(14)">
            <rect x={-46} y={-30} width={92} height={120} fill={C.paper} {...st} />
            <rect x={-30} y={-6} width={60} height={8} fill={C.ink} />
            <rect x={-30} y={14} width={44} height={8} fill={C.ink} />
            <circle cx={22} cy={64} r={13} fill={C.red} {...st} />
          </g>
        )}
      </g>
    );
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * sx * (flip ? -1 : 1)} ${scale})`} opacity={opacity}>
      <g transform={`translate(0 ${sit ? 200 : 0})`}>
        {!bust && <ellipse cx={0} cy={6} rx={130} ry={20} fill="rgba(0,0,0,0.3)" />}
        <g transform={`translate(0 ${-bob})`}>
          {prop === 'backpack' && (
            <path d="M-132 -400 Q-142 -420 -110 -420 H110 Q142 -420 132 -400 V-250 Q132 -225 105 -225 H-105 Q-132 -225 -132 -250 Z" fill="#4c3a2a" {...st} />
          )}
          {!bust && (
            <g>
              {leg(-38, legA)}
              {leg(38, -legA)}
            </g>
          )}
          {/* торс — худі */}
          <path d="M-104 -430 Q-116 -300 -98 -195 H98 Q116 -300 104 -430 Q0 -465 -104 -430Z" fill={hoodie} {...st} />
          {!back && (
            <g>
              <path d="M-60 -290 H60 L72 -220 H-72 Z" fill="none" {...st} strokeWidth={6} />
              <path d="M-26 -425 V-340 M26 -425 V-340" stroke={C.ink} strokeWidth={6} />
            </g>
          )}
          {prop === 'backpack' && !back && <path d="M-70 -430 V-250 M70 -430 V-250" stroke={C.ink} strokeWidth={14} />}
          {arm('L', aL)}
          {arm('R', aR)}
          {/* голова */}
          <g transform={`translate(0 ${headDown}) rotate(${tilt} 0 -430)`}>
            <path d="M-125 -455 Q0 -375 125 -455 L108 -415 Q0 -350 -108 -415Z" fill={hoodie} {...st} />
            <rect x={-26} y={-460} width={52} height={40} fill={C.skin} {...st} />
            <ellipse cx={0} cy={-530} rx={106} ry={116} fill={C.skin} {...st} />
            <circle cx={-106} cy={-520} r={20} fill={C.skin} {...st} />
            <circle cx={106} cy={-520} r={20} fill={C.skin} {...st} />
            {back ? (
              <ellipse cx={0} cy={-535} rx={108} ry={114} fill={hair} {...st} />
            ) : (
              <g>
                <path d="M-110 -535 Q-125 -662 0 -656 Q125 -662 110 -535 Q96 -585 40 -596 Q-30 -572 -80 -592 Q-104 -576 -110 -535Z" fill={hair} {...st} />
                {[-1, 1].map((s) => (
                  <g key={s}>
                    <defs>
                      <clipPath id={`${clipId}${s}`}>
                        <ellipse cx={s * 40} cy={eyeY} rx={28} ry={ry} />
                      </clipPath>
                    </defs>
                    <ellipse cx={s * 40} cy={eyeY} rx={28} ry={ry} fill="#f4efe4" {...st} strokeWidth={7} />
                    <circle cx={s * 40 + look * 11} cy={eyeY + lookY * 11} r={13} fill={C.ink} />
                    {m.lid > 0 && (
                      <g clipPath={`url(#${clipId}${s})`}>
                        <rect x={s * 40 - 32} y={eyeY - ry - 4} width={64} height={ry * 2 * m.lid + 4} fill={C.skin} />
                        <path d={`M${s * 40 - 32} ${eyeY - ry + ry * 2 * m.lid} H${s * 40 + 32}`} stroke={C.ink} strokeWidth={7} />
                      </g>
                    )}
                    <path
                      d={`M${s * 74} ${browBase + m.bo} L${s * 12} ${browBase + m.bi}`}
                      stroke={C.ink}
                      strokeWidth={19}
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                <Mouth mood={mood} />
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
};
