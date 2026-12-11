import React, {useId} from 'react';
import {C} from './theme';
import {FONT} from './fx';

const S = {stroke: C.ink, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const R: React.FC<{x: number; y: number; w: number; h: number; fill: string; rx?: number; sw?: number}> = ({x, y, w, h, fill, rx = 0, sw = 7}) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} {...S} strokeWidth={sw} />
);

export const T: React.FC<{x: number; y: number; size: number; fill?: string; children: React.ReactNode; rot?: number; stroke?: boolean}> = ({x, y, size, fill = C.paper, children, rot = 0, stroke = false}) => (
  <text
    x={x}
    y={y}
    fontFamily={FONT}
    fontSize={size}
    fill={fill}
    textAnchor="middle"
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
    stroke={stroke ? C.ink : 'none'}
    strokeWidth={stroke ? size * 0.12 : 0}
    paintOrder="stroke"
  >
    {children}
  </text>
);

export const Sky: React.FC<{a?: string; b?: string; c?: string; h?: number; sun?: boolean; sunX?: number}> = ({a = C.sky1, b = C.sky2, c = C.sky3, h = 1400, sun = true, sunX = 760}) => {
  const id = 'sk' + useId().replace(/:/g, '');
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.62" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <rect x={-60} y={-60} width={1200} height={h + 60} fill={`url(#${id})`} />
      {sun && <circle cx={sunX} cy={h - 250} r={135} fill="#e9b85a" opacity={0.92} />}
      <ellipse cx={210} cy={330} rx={170} ry={42} fill="#6a4a46" opacity={0.55} />
      <ellipse cx={880} cy={520} rx={190} ry={38} fill="#6a4a46" opacity={0.45} />
    </g>
  );
};

const Ground: React.FC<{y: number; fill?: string}> = ({y, fill = C.dust}) => <R x={-40} y={y} w={1160} h={1920 - y + 60} fill={fill} />;

const WinRow: React.FC<{y: number; n: number; x0: number; dx: number; w: number; h: number; skip?: number[]; lit?: boolean}> = ({y, n, x0, dx, w, h, skip = [], lit = false}) => (
  <g>
    {Array.from({length: n}).map((_, i) =>
      skip.includes(i) ? null : <R key={i} x={x0 + i * dx} y={y} w={w} h={h} fill={lit && i % 2 === 0 ? '#e5c26a' : '#5c6b73'} />,
    )}
  </g>
);

// ---------------------------------------------------------------- ЛІЦЕЙ
export const LyceumScene: React.FC = () => (
  <g>
    <Sky h={1400} />
    <Ground y={1380} />
    <path d="M300 1900 L460 1380 H680 L840 1900Z" fill={C.sand} {...S} />
    <R x={40} y={640} w={1000} h={740} fill={C.beige} />
    <R x={20} y={590} w={1040} h={70} fill={C.dgrey} />
    <WinRow y={850} n={6} x0={86} dx={160} w={108} h={130} lit />
    <WinRow y={1040} n={6} x0={86} dx={160} w={108} h={130} skip={[2, 3]} />
    <R x={380} y={1030} w={320} h={350} fill={C.sand} />
    <R x={440} y={1110} w={200} h={270} fill={C.dgrey} />
    <path d="M540 1110 V1380" stroke={C.ink} strokeWidth={7} />
    {[400, 660].map((x) => (
      <R key={x} x={x} y={1030} w={20} h={350} fill={C.beige} />
    ))}
    <R x={150} y={690} w={780} h={130} fill={C.green} />
    <T x={540} y={748} size={40}>ЛІЦЕЙ ІМЕНІ</T>
    <T x={540} y={800} size={44} fill={C.yellow}>ВОЛОДИМИРА СТЕРНЮКА</T>
  </g>
);

// ---------------------------------------------------------------- КОРИДОР
const wallY = (x: number, f: number) => {
  const top = (620 * x) / 340;
  const bot = 1920 - (740 * x) / 340;
  return top + (bot - top) * f;
};
export const CorridorScene: React.FC<{bright?: boolean; children?: React.ReactNode}> = ({bright = true, children}) => {
  const wall = bright ? '#bfb49c' : '#8b8272';
  const floor = bright ? '#8d7a62' : '#5b5144';
  const xs = [0, 90, 170, 235, 285, 322, 340];
  return (
    <g>
      <rect x={-40} y={-40} width={1160} height={2000} fill="#d9d0bb" />
      <polygon points="340,620 740,620 740,1180 340,1180" fill={bright ? '#e9dfc6' : '#a79e8c'} {...S} />
      <polygon points="0,1920 1080,1920 740,1180 340,1180" fill={floor} {...S} />
      <polygon points="0,0 340,620 340,1180 0,1920" fill={wall} {...S} />
      <polygon points="1080,0 740,620 740,1180 1080,1920" fill={wall} {...S} />
      <polygon points="0,0 1080,0 740,620 340,620" fill="#6b655b" {...S} />
      {/* шафки */}
      {xs.slice(0, -1).map((x, i) => {
        const x2 = xs[i + 1];
        const col = i % 2 ? C.green : C.lgreen;
        const L = `${x},${wallY(x, 0.32)} ${x2},${wallY(x2, 0.32)} ${x2},${wallY(x2, 0.74)} ${x},${wallY(x, 0.74)}`;
        const Rr = `${1080 - x},${wallY(x, 0.32)} ${1080 - x2},${wallY(x2, 0.32)} ${1080 - x2},${wallY(x2, 0.74)} ${1080 - x},${wallY(x, 0.74)}`;
        return (
          <g key={i}>
            <polygon points={L} fill={col} {...S} strokeWidth={5} />
            <polygon points={Rr} fill={col} {...S} strokeWidth={5} />
          </g>
        );
      })}
      {/* жорсткі лампи */}
      <polygon points="420,150 660,150 620,300 460,300" fill="#fff6d0" {...S} />
      <polygon points="470,360 610,360 590,450 490,450" fill="#fff6d0" {...S} />
      {/* вікно в кінці */}
      <R x={470} y={780} w={140} h={200} fill="#d7a35a" />
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- КЛАС
export const ClassScene: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect x={-40} y={-40} width={1160} height={1500} fill="#b8a888" />
    <rect x={-40} y={1300} width={1160} height={700} fill="#6b4e37" />
    <R x={90} y={330} w={560} h={380} fill="#d3a35a" />
    <path d="M370 330 V710 M90 520 H650" stroke={C.ink} strokeWidth={7} />
    <R x={700} y={380} w={330} h={260} fill={C.green} />
    <path d="M740 450 q40 -30 70 0 t80 0 M740 520 h200 M740 570 h140" stroke="#cfc7b0" strokeWidth={6} fill="none" />
    <polygon points="90,710 650,710 760,1300 -60,1300" fill="#e0a64d" opacity={0.18} />
    {children}
    <R x={-40} y={1360} w={1160} h={150} fill="#7a5b3f" />
    <R x={80} y={1500} w={60} h={420} fill={C.dgrey} />
    <R x={940} y={1500} w={60} h={420} fill={C.dgrey} />
    <R x={140} y={1318} w={220} h={50} fill={C.paper} />
    <R x={720} y={1325} w={190} h={40} fill={C.sand} />
  </g>
);

// ---------------------------------------------------------------- ТЕМНА КІМНАТА
export const DarkRoomScene: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const id = 'lg' + useId().replace(/:/g, '');
  return (
    <g>
      <rect x={-40} y={-40} width={1160} height={2000} fill="#0d0c0d" />
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#f0c36a" stopOpacity={0.75} />
          <stop offset="1" stopColor="#f0c36a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <polygon points="700,560 1020,1450 300,1450" fill={`url(#${id})`} />
      {/* купи зошитів */}
      {[
        [60, 1250, 220, 60, -6],
        [40, 1190, 240, 60, 4],
        [70, 1130, 200, 60, -3],
        [780, 1230, 240, 60, 5],
        [800, 1170, 220, 60, -4],
        [770, 1110, 240, 60, 3],
        [820, 1050, 180, 60, -2],
      ].map(([x, y, w, h, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
          <R x={x} y={y} w={w} h={h} fill={i % 3 === 0 ? C.orange : i % 3 === 1 ? C.paper : C.green} />
        </g>
      ))}
      {children}
      <R x={-40} y={1400} w={1160} h={560} fill="#3a2a1e" />
      <R x={110} y={1420} w={260} h={70} fill={C.paper} />
      <R x={640} y={1440} w={300} h={60} fill={C.beige} />
      {/* лампа */}
      <path d="M840 1400 L880 1180 L960 1020" stroke={C.ink} strokeWidth={14} fill="none" />
      <polygon points="900,960 1020,960 1060,1060 860,1060" fill={C.red} {...S} />
      <ellipse cx={960} cy={1066} rx={96} ry={14} fill="#fbe29a" />
    </g>
  );
};

// ---------------------------------------------------------------- СТАДІОН
export const StadiumScene: React.FC<{sway?: number}> = ({sway = 0}) => (
  <g>
    <Sky a="#33292f" b="#9a5a35" c="#d9954c" h={1050} sunX={300} />
    {/* трибуни */}
    <polygon points="-40,1050 -40,780 380,830 380,1050" fill={C.grey} {...S} />
    <polygon points="700,1050 700,830 1120,780 1120,1050" fill={C.grey} {...S} />
    {Array.from({length: 14}).map((_, i) => (
      <circle key={i} cx={20 + i * 26} cy={900 + (i % 3) * 30} r={11} fill={i % 2 ? C.orange : C.beige} />
    ))}
    {Array.from({length: 14}).map((_, i) => (
      <circle key={'b' + i} cx={720 + i * 26} cy={900 + (i % 3) * 30} r={11} fill={i % 2 ? C.beige : C.red} />
    ))}
    <R x={380} y={940} w={320} h={110} fill={C.dgrey} />
    <T x={540} y={1015} size={44} fill={C.yellow}>БУДІВЕЛЬНИК</T>
    {/* поле */}
    <R x={-40} y={1050} w={1160} h={900} fill={C.green} />
    {[0, 1, 2, 3, 4].map((i) => (
      <polygon key={i} points={`${-40 + i * 260},1050 ${i * 260 + 130},1050 ${i * 300 - 380},1950 ${i * 300 - 560},1950`} fill={C.lgreen} opacity={0.35} />
    ))}
    <path d="M100 1160 H980 M-40 1300 H1120 M540 1050 V1950" stroke="#d8d1b8" strokeWidth={9} fill="none" />
    <ellipse cx={540} cy={1500} rx={320} ry={110} fill="none" stroke="#d8d1b8" strokeWidth={9} />
    {/* ворота */}
    <path d="M460 1050 V960 H620 V1050" stroke="#e5decb" strokeWidth={9} fill="none" />
    {/* трава */}
    {Array.from({length: 18}).map((_, i) => {
      const gx = 40 + i * 62;
      const gy = 1560 + ((i * 97) % 300);
      return <path key={i} d={`M${gx} ${gy} l${6 + sway} -34 M${gx + 10} ${gy} l${sway} -42 M${gx + 20} ${gy} l${-6 + sway} -30`} stroke="#2c3825" strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

// ---------------------------------------------------------------- МІСТО
const House: React.FC<{x: number; y: number; w: number; h: number; wall: string; roof: string}> = ({x, y, w, h, wall, roof}) => (
  <g>
    <R x={x} y={y - h} w={w} h={h} fill={wall} />
    <polygon points={`${x - 14},${y - h} ${x + w / 2},${y - h - w * 0.35} ${x + w + 14},${y - h}`} fill={roof} {...S} />
    <R x={x + w * 0.12} y={y - h * 0.7} w={w * 0.24} h={h * 0.25} fill="#e0b960" sw={5} />
    <R x={x + w * 0.62} y={y - h * 0.7} w={w * 0.24} h={h * 0.25} fill="#5c6b73" sw={5} />
    <R x={x + w * 0.4} y={y - h * 0.42} w={w * 0.2} h={h * 0.42} fill={C.brown} sw={5} />
  </g>
);

export const TownScene: React.FC<{children?: React.ReactNode; warm?: boolean}> = ({children, warm = true}) => (
  <g>
    <Sky a={warm ? '#4a3a3a' : C.sky1} b="#b5622f" c="#e0a24f" h={1250} sunX={560} />
    <path d="M-40 1100 Q200 960 420 1060 T820 1020 T1120 1080 V1260 H-40Z" fill="#3a4630" {...S} />
    {/* вежа */}
    <R x={480} y={780} w={110} h={420} fill={C.beige} />
    <polygon points="470,780 535,640 600,780" fill={C.brown} {...S} />
    <R x={515} y={830} w={40} h={70} fill={C.dgrey} sw={5} />
    <House x={-20} y={1260} w={230} h={190} wall="#c8b698" roof="#7b4a34" />
    <House x={220} y={1260} w={200} h={250} wall="#a89572" roof="#5b3d30" />
    <House x={640} y={1260} w={210} h={220} wall="#b9a384" roof="#6b3c2c" />
    <House x={860} y={1260} w={240} h={180} wall="#9d8a6b" roof="#7b4a34" />
    <Ground y={1250} fill="#7a6a55" />
    <R x={-40} y={1480} w={1160} h={160} fill="#4b4640" />
    <path d="M-40 1560 H1120" stroke="#d8c89a" strokeWidth={8} strokeDasharray="60 50" />
    {/* ліхтарі і дроти */}
    {[120, 960].map((x) => (
      <g key={x}>
        <R x={x} y={880} w={18} h={600} fill={C.dgrey} sw={5} />
        <circle cx={x + 9} cy={870} r={26} fill="#f2d27b" {...S} />
      </g>
    ))}
    <path d="M129 900 Q540 1000 969 900" stroke={C.ink} strokeWidth={5} fill="none" />
    {children}
  </g>
);

export const StreetScene: React.FC = () => (
  <g>
    <Sky a="#3a3238" b="#a9602f" c="#d99a4e" h={1000} sunX={540} />
    <polygon points="0,300 360,640 360,1300 0,1500" fill="#9b8a6c" {...S} />
    <polygon points="1080,300 720,640 720,1300 1080,1500" fill="#8a7a60" {...S} />
    <polygon points="360,640 720,640 720,1300 360,1300" fill="#b7a687" {...S} />
    <polygon points="0,1500 360,1300 720,1300 1080,1500 1080,1920 0,1920" fill="#4b4640" {...S} />
    <path d="M540 1330 V1920" stroke="#d8c89a" strokeWidth={10} strokeDasharray="70 60" />
    {[[60, 520, 220, 140], [60, 760, 220, 140]].map(([x, y, w, h], i) => (
      <polygon key={i} points={`${x},${y} ${x + 200},${y + 110} ${x + 200},${y + 250} ${x},${y + 200}`} fill="#e0b960" {...S} />
    ))}
    <R x={150} y={760} w={22} h={640} fill={C.dgrey} sw={5} />
    <path d="M161 780 Q540 900 929 780" stroke={C.ink} strokeWidth={5} fill="none" />
  </g>
);

export const ShopScene: React.FC = () => (
  <g>
    <Sky a="#3a3238" b="#a9602f" c="#d99a4e" h={1300} sunX={880} />
    <Ground y={1300} fill="#6e6458" />
    <R x={40} y={760} w={1000} h={560} fill="#a79c88" />
    <R x={20} y={720} w={1040} h={150} fill={C.red} />
    <T x={540} y={830} size={96} fill={C.paper} stroke>РУКАВИЧКА</T>
    <R x={90} y={920} w={380} h={330} fill="#7f98a0" />
    <R x={610} y={920} w={380} h={330} fill="#7f98a0" />
    <R x={470} y={920} w={140} h={380} fill="#586a70" />
    <polygon points="20,880 1060,880 1020,960 60,960" fill={C.dgrey} {...S} />
    {[0, 1, 2].map((i) => (
      <R key={i} x={120 + i * 110} y={1130} w={90} h={120} fill={C.orange} sw={5} />
    ))}
    <R x={640} y={1240} w={90} h={60} fill={C.grey} sw={5} />
  </g>
);

const Lion: React.FC<{x: number; y: number; flip?: boolean}> = ({x, y, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <R x={-90} y={0} w={180} h={200} fill={C.grey} />
    <rect x={-80} y={-80} width={160} height={80} rx={30} fill={C.sand} {...S} />
    <circle cx={50} cy={-120} r={62} fill="#9c8660" {...S} />
    <circle cx={56} cy={-118} r={40} fill={C.sand} {...S} />
    <circle cx={70} cy={-125} r={5} fill={C.ink} />
    <path d="M50 -96 q14 10 28 0" stroke={C.ink} strokeWidth={6} fill="none" />
  </g>
);

export const LionsScene: React.FC = () => (
  <g>
    <Sky a="#3a3238" b="#a9602f" c="#d99a4e" h={1300} sunX={200} />
    <Ground y={1300} fill="#7a6a55" />
    <R x={200} y={700} w={680} h={600} fill={C.beige} />
    <polygon points="170,700 540,520 910,700" fill={C.brown} {...S} />
    {[240, 400, 540, 680, 800].map((x) => (
      <R key={x} x={x} y={820} w={36} h={480} fill="#e0d4b8" sw={6} />
    ))}
    <R x={480} y={1000} w={120} h={300} fill={C.dgrey} />
    <R x={80} y={1180} w={160} h={160} fill={C.grey} />
    <R x={840} y={1180} w={160} h={160} fill={C.grey} />
    <Lion x={160} y={1080} />
    <Lion x={920} y={1080} flip />
  </g>
);

const Tree: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <R x={-18} y={-220} w={36} h={220} fill={C.brown} sw={6} />
    <circle cx={0} cy={-300} r={120} fill="#3a4a30" {...S} />
    <circle cx={-70} cy={-250} r={80} fill="#46583a" {...S} />
    <circle cx={74} cy={-260} r={84} fill="#425436" {...S} />
  </g>
);

export const ParkScene: React.FC = () => (
  <g>
    <Sky a="#3a3238" b="#a9602f" c="#d99a4e" h={1250} sunX={850} />
    <Ground y={1250} fill="#4d5c3c" />
    <R x={140} y={820} w={800} h={440} fill="#d8cdb2" />
    <R x={450} y={700} w={180} h={130} fill="#d8cdb2" />
    <path d="M440 700 Q540 560 640 700Z" fill={C.green} {...S} />
    {[190, 320, 450, 580, 710, 840].map((x) => (
      <R key={x} x={x} y={900} w={40} h={360} fill="#efe6d2" sw={6} />
    ))}
    <polygon points="140,820 540,740 940,820" fill={C.brown} opacity={0.0} />
    <polygon points="120,1250 960,1250 1000,1340 80,1340" fill={C.sand} {...S} />
    <path d="M440 1340 L300 1920 M640 1340 L780 1920" stroke={C.sand} strokeWidth={90} />
    <Tree x={80} y={1360} s={1.1} />
    <Tree x={1000} y={1380} s={1.2} />
  </g>
);

export const MusicScene: React.FC = () => (
  <g>
    <Sky h={1300} sunX={300} />
    <Ground y={1300} fill="#7a6a55" />
    <R x={140} y={760} w={800} h={560} fill="#a98b66" />
    <polygon points="110,760 540,600 970,760" fill={C.dgrey} {...S} />
    <WinRow y={900} n={4} x0={200} dx={180} w={110} h={150} lit />
    <R x={470} y={1100} w={140} h={220} fill={C.brown} />
    <ellipse cx={540} cy={420} rx={56} ry={40} fill={C.yellow} {...S} />
    <path d="M590 420 V190 q70 20 70 110" stroke={C.ink} strokeWidth={20} fill="none" />
    <path d="M590 420 V190 q70 20 70 110" stroke={C.yellow} strokeWidth={8} fill="none" />
  </g>
);

export const MarshScene: React.FC = () => (
  <g>
    <Sky h={1300} sunX={820} />
    <Ground y={1300} fill="#4b4640" />
    <path d="M-40 1580 H1120" stroke="#d8c89a" strokeWidth={9} strokeDasharray="70 50" />
    <path d="M60 1280 V980 Q60 900 150 900 H780 Q880 900 940 1040 L1010 1180 Q1030 1280 960 1300 Z" fill={C.yellow} {...S} />
    <R x={140} y={960} w={150} h={140} fill="#7f98a0" sw={5} />
    <R x={320} y={960} w={150} h={140} fill="#7f98a0" sw={5} />
    <R x={500} y={960} w={150} h={140} fill="#7f98a0" sw={5} />
    <polygon points="700,960 790,960 880,1090 700,1090" fill="#7f98a0" {...S} />
    <R x={310} y={800} w={220} h={90} fill={C.dgrey} />
    <T x={420} y={875} size={74} fill={C.yellow}>141</T>
    {[260, 820].map((x) => (
      <g key={x}>
        <circle cx={x} cy={1300} r={80} fill={C.dgrey} {...S} />
        <circle cx={x} cy={1300} r={34} fill={C.grey} {...S} />
      </g>
    ))}
  </g>
);

export const MallScene: React.FC = () => (
  <g>
    <Sky a="#33292f" b="#8f5a3d" c="#c98a4a" h={1300} sunX={150} />
    <Ground y={1300} fill="#6e6458" />
    <R x={20} y={700} w={1040} h={620} fill="#6d848c" />
    <R x={20} y={640} w={1040} h={90} fill={C.dgrey} />
    <T x={540} y={715} size={52} fill={C.yellow}>ВІКТОРІЯ ГАРДЕНС</T>
    {[0, 1, 2, 3, 4].map((i) => (
      <R key={i} x={60 + i * 200} y={820} w={170} h={480} fill="#9db5bb" sw={5} />
    ))}
    <R x={430} y={1050} w={220} h={250} fill="#d4a94c" />
  </g>
);

export const McdScene: React.FC = () => (
  <g>
    <Sky h={1300} sunX={700} />
    <Ground y={1300} fill="#6e6458" />
    <R x={100} y={820} w={880} h={480} fill={C.red} />
    <R x={80} y={780} w={920} h={70} fill={C.dgrey} />
    <R x={200} y={950} w={680} h={230} fill="#c9d3d0" />
    <R x={470} y={1050} w={140} h={250} fill={C.dgrey} />
    <T x={540} y={680} size={400} fill={C.yellow} stroke>М</T>
    <T x={540} y={910} size={46} fill={C.paper}>МАКДОНАЛДЗ</T>
  </g>
);

export const memoryArts: {label: string; art: React.ReactNode}[] = [
  {label: 'ПУСТОМИТІВСЬКИЙ\nЛІЦЕЙ №1', art: <LyceumScene />},
  {label: 'МАГАЗИН\n«РУКАВИЧКА»', art: <ShopScene />},
  {label: 'МУЗИЧНА\nШКОЛА', art: <MusicScene />},
  {label: 'БУДИНОК\nІЗ ЛЕВАМИ', art: <LionsScene />},
  {label: 'ПУСТОМИТІВСЬКИЙ\nПАРК', art: <ParkScene />},
  {label: '141\nМАРШРУТКА', art: <MarshScene />},
  {label: 'ВІКТОРІЯ\nГАРДЕНС', art: <MallScene />},
  {label: 'МАКДОНАЛДЗ', art: <McdScene />},
  {label: 'ЛІЦЕЙ ІМЕНІ\nСТЕРНЮКА', art: <LyceumScene />},
];
