import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Character} from './Character';
import {
  Big, Black, Cam, FadeBlack, Flash, FONT, Scene, Sfx, Tint, lerp,
} from './fx';
import {
  ClassScene, CorridorScene, DarkRoomScene, LionsScene, LyceumScene, McdScene, ParkScene,
  R, ShopScene, Sky, StadiumScene, StreetScene, T, TownScene, memoryArts,
} from './art';

type P = {dur: number};
const outC = Easing.out(Easing.cubic);
const inOut = Easing.inOut(Easing.cubic);

// ============================================================ СЦЕНА 1
// Кадр 1. Минуло кілька років
export const Shot1: React.FC<P> = ({dur}) => {
  const cut = 84;
  const Clock: React.FC = () => {
    const f = useCurrentFrame();
    const zoom = lerp(f, 58, cut, 1, 7, Easing.in(Easing.cubic));
    const op = lerp(f, 66, cut, 1, 0);
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', opacity: 0.45}}>
          <circle cx={540} cy={960} r={330} fill="none" stroke={C.dust} strokeWidth={16} />
          {Array.from({length: 12}).map((_, i) => (
            <path key={i} d="M540 650 V690" stroke={C.dust} strokeWidth={12} transform={`rotate(${i * 30} 540 960)`} />
          ))}
          <path d="M540 960 V720" stroke={C.beige} strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 22} 540 960)`} />
          <path d="M540 960 V820" stroke={C.beige} strokeWidth={22} strokeLinecap="round" transform={`rotate(${f * 1.8} 540 960)`} />
        </svg>
        <AbsoluteFill style={{transform: `scale(${zoom})`, opacity: op}}>
          <Big at={14} mode="rise" top={680} size={130} parts={[{t: 'МИНУЛО\nКІЛЬКА\n'}, {t: 'РОКІВ…', c: C.red}]} />
        </AbsoluteFill>
        <FadeBlack from={0} to={26} out={false} />
      </AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence durationInFrames={cut}><Clock /></Sequence>
      <Sequence from={cut}>
        <Cam dur={dur - cut} z={[1.05, 1.28]} fy={1000}><Scene><LyceumScene /></Scene></Cam>
        <Flash len={5} />
      </Sequence>
      {[0, 8, 16, 24, 32, 40, 48].map((a) => <Sfx key={a} name="tick" at={a} vol={0.35} />)}
      <Sfx name="whoosh" at={cut - 4} vol={0.5} />
    </AbsoluteFill>
  );
};

// Кадр 2. Новий ліцей
export const Shot2: React.FC<P> = ({dur}) => {
  const cut = 80;
  const A: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <>
        <Cam dur={cut} z={[1, 1.2]} fy={1200}>
          <Scene>
            <LyceumScene />
            <Character x={lerp(f, 0, cut, -120, 540)} y={1510} scale={0.72} prop="backpack" walk={f * 0.5} bob={Math.abs(Math.sin(f * 0.5)) * 8} mood="neutral" />
          </Scene>
        </Cam>
        <Big at={18} top={330} size={210} parts={[{t: '10 ', c: C.yellow}, {t: 'КЛАС'}]} rot={-3} />
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={cut}><A /></Sequence>
      <Sequence from={cut}>
        <Cam dur={dur - cut} z={[1.12, 1]}>
          <Scene>
            <CorridorScene>
              <Character x={150} y={1300} scale={0.5} hoodie="#5b6b4a" mood="neutral" />
              <Character x={930} y={1290} scale={0.5} hoodie="#7a4a3a" flip mood="tired" />
              <Character x={400} y={1200} scale={0.34} hoodie={C.grey} mood="neutral" />
              <Character x={690} y={1200} scale={0.34} hoodie={C.beige} mood="neutral" />
            </CorridorScene>
            <Character x={540} y={1560} scale={1.05} prop="backpack" mood="serious" />
          </Scene>
        </Cam>
        <Flash len={5} />
      </Sequence>
      <Sfx name="whoosh" at={cut - 2} vol={0.45} />
    </AbsoluteFill>
  );
};

// Кадр 3. Домашнє завдання
export const Shot3: React.FC<P> = ({dur}) => {
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const down = lerp(f, 70, 100, 0, 280, inOut);
    return (
      <Cam dur={dur} z={[1, 1.35]} fy={1000}>
        <Scene>
          <ClassScene>
            <Character x={540} y={1590} scale={1.2} bust mood={f < 30 ? 'neutral' : 'tired'} lookY={f < 30 ? 0 : 1} headDown={down} tilt={lerp(f, 70, 100, 0, 8)} />
          </ClassScene>
        </Scene>
      </Cam>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      <Big at={52} top={380} size={175} rot={-4} parts={[{t: 'ДОМАШНЄ\n'}, {t: 'ЗАВДАННЯ', c: C.red}]} />
      <Flash at={52} len={4} />
      <Sfx name="hit" at={52} vol={0.8} />
    </AbsoluteFill>
  );
};

// Кадр 4. Вибір профілю
export const Shot4: React.FC<P> = ({dur}) => {
  const opts = ['ФІЗИКО-МАТЕМАТИЧНИЙ', 'ГУМАНІТАРНИЙ', 'ІНФОРМАЦІЙНІ ТЕХНОЛОГІЇ', 'БІОЛОГО-ХІМІЧНИЙ'];
  const tClick = Math.round(dur * 0.46);
  const tDone = Math.round(dur * 0.58);
  const tBlack = Math.round(dur * 0.76);
  const Game: React.FC = () => {
    const f = useCurrentFrame();
    const sel = f < tClick - 14 ? Math.floor(f / 3) % 4 : 2;
    const cx = lerp(f, tClick - 34, tClick - 14, 860, 700, outC);
    const cy = lerp(f, tClick - 34, tClick - 14, 1560, 700 + 2 * 170 + 70, outC);
    const pressed = f >= tClick - 2 && f < tClick + 6;
    return (
      <Scene>
        <rect x={-40} y={-40} width={1160} height={2000} fill="#12161a" />
        {Array.from({length: 20}).map((_, i) => (
          <path key={i} d={`M${i * 60} 0 V1920`} stroke="#1d252b" strokeWidth={4} />
        ))}
        <R x={80} y={520} w={920} h={940} fill="#20262b" />
        <T x={540} y={640} size={74} fill={C.yellow}>ОБЕРИ ПРОФІЛЬ</T>
        {opts.map((o, i) => (
          <g key={i}>
            <R x={130} y={700 + i * 170} w={820} h={135} fill={sel === i ? C.yellow : '#2e383e'} />
            <T x={540} y={785 + i * 170} size={o.length > 20 ? 40 : 48} fill={sel === i ? C.ink : C.paper}>{o}</T>
          </g>
        ))}
        <g transform={`translate(${cx} ${cy}) scale(${pressed ? 0.88 : 1})`}>
          <polygon points="0,0 0,120 34,92 58,142 82,130 58,82 100,78" fill={C.paper} {...{stroke: C.ink, strokeWidth: 7, strokeLinejoin: 'round' as const}} />
        </g>
        {Array.from({length: 48}).map((_, i) => (
          <rect key={i} x={0} y={i * 40} width={1080} height={4} fill="#000" opacity={0.18} />
        ))}
      </Scene>
    );
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Cam dur={tClick} z={[1.1, 1]}><Game /></Cam>
      <Big at={tDone} top={1600} size={115} color="#9ec07a" parts={[{t: 'ВИБІР ЗРОБЛЕНО'}]} />
      <Sfx name="tick" at={tClick - 2} vol={0.6} />
      <Sfx name="ding" at={tDone} vol={0.35} />
      <Sequence from={tBlack}>
        <Black />
        <Big at={6} top={760} size={190} color={C.red} rot={-3} parts={[{t: 'СПОЙЛЕР:\nНІ'}]} />
        <Sfx name="error" at={0} vol={0.5} />
      </Sequence>
    </AbsoluteFill>
  );
};

// Кадр 5. Дедлайн
export const Shot5: React.FC<P> = ({dur}) => {
  const stop = 150;
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const cs = 8399 - Math.min(f, stop) * 54;
    const mm = String(Math.floor(cs / 6000)).padStart(2, '0');
    const ss = String(Math.floor((cs % 6000) / 100)).padStart(2, '0');
    const cc = String(cs % 100).padStart(2, '0');
    const turn = lerp(f, 165, 177, 0, 1);
    const frozenBlink = f >= stop && Math.floor((f - stop) / 6) % 2 === 0;
    return (
      <>
        <Cam dur={dur - 20} z={[1.55, 0.95]} fy={1000}>
          <Scene>
            <DarkRoomScene>
              <Character
                x={540} y={1590} scale={1.1} bust
                mood={turn > 0.5 ? 'deadpan' : 'tired'}
                headDown={40 * (1 - turn)} tilt={6 * (1 - turn)} lookY={1 - turn}
              />
            </DarkRoomScene>
          </Scene>
        </Cam>
        <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 118, color: frozenBlink || f < stop ? C.red : '#5a1713', WebkitTextStroke: `10px ${C.ink}`, paintOrder: 'stroke fill'}}>
          {mm}:{ss}:{cc}
        </div>
        <FadeBlack from={dur - 14} to={dur} />
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      {Array.from({length: Math.floor(stop / 6)}).map((_, i) => <Sfx key={i} name="tick" at={i * 6} vol={0.25} />)}
      <Sfx name="hit" at={stop} vol={0.6} />
    </AbsoluteFill>
  );
};

// ============================================================ СЦЕНА 2
// Кадр 6. Закінчення школи
export const Shot6: React.FC<P> = ({dur}) => {
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const toss = 44;
    const t = lerp(f, toss, dur, 0, 1, outC);
    const camY = lerp(f, toss, dur, 0, 300, inOut);
    return (
      <AbsoluteFill style={{transform: `translateY(${camY}px)`}}>
        <Scene>
          <CorridorScene bright />
          <Character x={540} y={1560} scale={1.05} prop={f < toss ? 'cert' : 'none'} armsUp={lerp(f, toss, toss + 10, 0, 1)} mood={f < toss ? 'deadpan' : 'happy'} />
          {f >= toss && (
            <g transform={`translate(${650 - t * 60} ${1230 - t * 1500}) rotate(${f * 16})`}>
              <R x={-46} y={-60} w={92} h={120} fill={C.paper} />
              <rect x={-30} y={-30} width={60} height={8} fill={C.ink} />
              <circle cx={20} cy={34} r={13} fill={C.red} stroke={C.ink} strokeWidth={6} />
            </g>
          )}
        </Scene>
      </AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      <Big at={8} top={300} size={135} parts={[{t: '11 КЛАС —\n'}, {t: 'ПРОЙДЕНО', c: C.yellow}]} />
      <Sfx name="level" at={8} vol={0.45} />
      <Flash len={5} />
    </AbsoluteFill>
  );
};

// Кадр 7. Спогади
export const Shot7: React.FC<P> = ({dur}) => {
  const per = 14;
  const N = memoryArts.length;
  return (
    <AbsoluteFill>
      {memoryArts.map((m, i) => (
        <Sequence key={i} from={i * per} durationInFrames={per}>
          <Cam dur={per} z={[1, 1.12]} r={[i % 2 ? -1.5 : 1.5, 0]}><Scene>{m.art}</Scene></Cam>
          <Big mode="still" top={1380} size={80} parts={[{t: m.label}]} />
          <Flash len={5} />
        </Sequence>
      ))}
      <Sequence from={N * per}>
        <Cam dur={dur - N * per} z={[1, 1.15]} fy={1100}>
          <Scene>
            <TownScene>
              <Character x={540} y={1580} scale={1.05} mood="serious" />
            </TownScene>
          </Scene>
        </Cam>
        <Flash len={6} />
      </Sequence>
      <Sfx name="whoosh" at={0} vol={0.4} />
      <Sfx name="whoosh" at={N * per - 4} vol={0.4} />
    </AbsoluteFill>
  );
};

// Кадр 8. Стадіон «Будівельник»
export const Shot8: React.FC<P> = ({dur}) => {
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const a = Math.round(dur * 0.42);
    const b = Math.round(dur * 0.52);
    const c = Math.round(dur * 0.62);
    const sx = f < b ? lerp(f, a, b, 1, 0.12) : lerp(f, b, c, 0.12, 1);
    return (
      <Cam dur={dur} z={[1, 1.3]} x={[0, 70]} fy={1450}>
        <Scene>
          <StadiumScene sway={Math.sin(f * 0.2) * 7} />
          <Character x={540} y={1540} scale={0.85} prop="beer" mood="deadpan" view={f < b ? 'back' : 'front'} sx={sx} />
        </Scene>
      </Cam>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      <Tint color="#e0a060" opacity={0.18} />
      <Sfx name="whoosh" at={0} vol={0.35} />
    </AbsoluteFill>
  );
};

// Кадр 9. Драматичний момент
export const Shot9: React.FC<P> = ({dur}) => {
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const k = Math.floor(f / 8);
    const frame = (x: number, y: number, rot: number, idx: number) => (
      <g transform={`rotate(${rot} ${x + 150} ${y + 266})`}>
        <svg x={x} y={y} width={300} height={533} viewBox="0 0 1080 1920" overflow="hidden">
          <rect width={1080} height={1920} fill="#222" />
          {memoryArts[idx % memoryArts.length].art}
        </svg>
        <rect x={x} y={y} width={300} height={533} fill="none" stroke={C.paper} strokeWidth={12} />
      </g>
    );
    return (
      <Cam dur={dur} z={[1, 1.12]} fy={900} ease={Easing.linear}>
        <Scene>
          <Sky a="#33292f" b="#a9602f" c="#e0a24f" h={1920} sunX={540} />
          <g transform={`rotate(${f * 0.6} 540 800)`} opacity={0.2}>
            {Array.from({length: 12}).map((_, i) => (
              <polygon key={i} points={`540,800 ${540 - 60},-900 ${540 + 60},-900`} fill="#f5d78a" transform={`rotate(${i * 30} 540 800)`} />
            ))}
          </g>
          {frame(30, 120, -6, k)}
          {frame(750, 120, 6, k + 3)}
          <Character x={540} y={2070} scale={2.2} mood={f < 52 ? 'serious' : 'tired'} />
        </Scene>
      </Cam>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      <Big at={52} top={1420} size={190} rot={-3} parts={[{t: 'ТИ\n'}, {t: 'ВИЖИВ', c: C.yellow}]} />
      <Sfx name="ding" at={52} vol={0.5} />
    </AbsoluteFill>
  );
};

// Кадр 10. НМТ
export const Shot10: React.FC<P> = ({dur}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Cam dur={18} z={[0.8, 1.25]} fy={900} ease={Easing.out(Easing.cubic)}>
      <Scene>
        <Character x={540} y={2100} scale={2.3} mood="deadpan" />
      </Scene>
    </Cam>
    <Big at={12} mode="blink" top={1250} size={118} color={C.red} parts={[{t: 'РЕЗУЛЬТАТИ\nНМТ\nОЧІКУЮТЬСЯ'}]} />
    <Sfx name="error" at={12} vol={0.5} />
    <Sfx name="hit" at={0} vol={0.5} />
  </AbsoluteFill>
);

// ============================================================ СЦЕНА 3
// Кадр 11. Повернення додому
export const Shot11: React.FC<P> = ({dur}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Cam dur={dur} z={[1.35, 1]} x={[60, -40]}>
      <Scene>
        <TownScene>
          <Character x={540} y={1590} scale={0.85} mood="neutral" />
        </TownScene>
      </Scene>
    </Cam>
    <Tint color="#e0b070" opacity={0.28} />
    <FadeBlack from={0} to={16} out={false} />
  </AbsoluteFill>
);

// Кадр 12. Місцеві краєвиди
export const Shot12: React.FC<P> = ({dur}) => {
  const seg = Math.floor(dur / 5);
  const places = [<StreetScene />, <ShopScene />, <LionsScene />, <ParkScene />, <StadiumScene />];
  return (
    <AbsoluteFill>
      {places.map((p, i) => {
        const last = i === 4;
        return (
          <Sequence key={i} from={i * seg} durationInFrames={last ? dur - 4 * seg : seg}>
            <Cam dur={last ? dur - 4 * seg : seg} z={[1, last ? 1.4 : 1.18]} fy={last ? 1300 : 960} c={[0, last ? 0.6 : 0]}>
              <Scene>
                {p}
                {last && <Character x={540} y={1500} scale={0.8} mood="neutral" />}
              </Scene>
            </Cam>
            <Tint color="#e0b070" opacity={0.2} />
            <Sfx name="whoosh" at={0} vol={0.2} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// Кадр 13. Фінальний портрет
export const Shot13: React.FC<P> = ({dur}) => (
  <AbsoluteFill>
    <Cam dur={dur - 24} z={[1, 1.25]} fy={1300}>
      <Scene>
        <TownScene>
          <T x={540} y={930} size={140} fill={C.yellow} rot={-4} stroke>ПУСТОМИТИ</T>
        </TownScene>
        <Character x={540} y={1620} scale={1.1} mood="deadpan" />
      </Scene>
    </Cam>
    <Tint color="#e0b070" opacity={0.2} />
  </AbsoluteFill>
);

// ============================================================ СЦЕНА 4
// Кадр 14. Головне питання
export const Shot14: React.FC<P> = ({dur}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={36}>
      <Black />
      <Big at={6} top={730} size={125} parts={[{t: 'А ТЕПЕР\n'}, {t: 'ГОЛОВНЕ\n', c: C.yellow}, {t: 'ПИТАННЯ…'}]} />
      <Sfx name="hit" at={6} vol={0.8} />
    </Sequence>
    <Sequence from={36}>
      <Cam dur={dur - 36} z={[1, 1.2]} fy={1300}>
        <Scene>
          <TownScene>
            <Character x={540} y={1590} scale={0.9} mood="serious" />
          </TownScene>
        </Scene>
      </Cam>
      <Tint color="#000" opacity={0.35} blend="normal" />
      <Big at={32} mode="rise" top={230} size={92} lineHeight={1.05}
        parts={[{t: 'ЧИ ХОТІВ БИ ТИ\n'}, {t: 'НАРОДИТИСЯ\n', c: C.red}, {t: 'Й ЖИТИ В ТАКОМУ\n'}, {t: 'МІСТІ?', c: C.yellow}]} />
    </Sequence>
  </AbsoluteFill>
);

// Кадр 15. Варіанти відповідей
export const Shot15: React.FC<P> = ({dur}) => {
  const Inner: React.FC = () => {
    const f = useCurrentFrame();
    const z = f < 225 ? lerp(f, 0, 30, 1.25, 1, outC) : lerp(f, 225, dur, 1, 2.2, inOut);
    const c = f < 225 ? 0 : lerp(f, 225, dur, 0, 1, inOut);
    const whip = f < 150 ? lerp(f, 112, 135, 0, 420, outC) : lerp(f, 190, 202, 420, 0, outC);
    const fx = 270;
    const fy = 1280;
    const tx = -(fx - 540) * (z - 1 + c) + whip;
    const ty = -(fy - 960) * (z - 1 + c);

    const cards = [
      {at: 8, y: 560, lines: ['Так, це', 'мій рай'], icon: 'ok'},
      {at: 108, y: 800, lines: ['Ні, я', 'хочу вийти'], icon: 'no'},
      {at: 208, y: 1040, lines: ['Я вже тут,', 'допоможіть'], icon: 'help'},
    ];

    let hero: React.ReactNode = null;
    if (f < 112) {
      hero = <Character x={270} y={1560} scale={0.85} mood="happy" armsUp={lerp(f, 10, 20, 0, 1)} bob={Math.abs(Math.sin(f * 0.35)) * 14} />;
    } else if (f < 145) {
      hero = <Character x={lerp(f, 112, 140, 270, -420)} y={1560} scale={0.85} mood="shock" flip walk={f * 1.2} bob={Math.abs(Math.sin(f * 1.2)) * 10} />;
    } else if (f >= 196) {
      hero = <Character x={270} y={1560} scale={0.85} mood="sad" sit={f >= 222} look={f >= 250 ? 0 : 0.6} />;
    }

    return (
      <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
        <Scene>
          <TownScene />
          <rect x={-200} y={-200} width={1500} height={2400} fill="#000" opacity={0.35} />
          {hero}
          {cards.map((cd, i) => {
            if (f < cd.at) return null;
            const ox = lerp(f, cd.at, cd.at + 8, 520, 0, outC);
            const iconOn = f >= cd.at + 10;
            return (
              <g key={i} transform={`translate(${ox} 0)`}>
                <R x={500} y={cd.y} w={540} h={190} fill={C.paper} />
                <T x={810} y={cd.y + 82} size={40} fill={C.ink}>{cd.lines[0]}</T>
                <T x={810} y={cd.y + 134} size={40} fill={C.ink}>{cd.lines[1]}</T>
                {iconOn && cd.icon === 'ok' && (
                  <g>
                    <circle cx={575} cy={cd.y + 95} r={52} fill="#5f8a4a" stroke={C.ink} strokeWidth={7} />
                    <path d={`M550 ${cd.y + 95} l18 22 l36 -44`} stroke={C.paper} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}
                {iconOn && cd.icon === 'no' && (
                  <g>
                    <circle cx={575} cy={cd.y + 95} r={52} fill={C.red} stroke={C.ink} strokeWidth={7} />
                    <path d={`M553 ${cd.y + 73} l44 44 M597 ${cd.y + 73} l-44 44`} stroke={C.paper} strokeWidth={14} strokeLinecap="round" />
                  </g>
                )}
                {iconOn && cd.icon === 'help' && (
                  <g>
                    <circle cx={575} cy={cd.y + 95} r={52} fill={C.yellow} stroke={C.ink} strokeWidth={7} />
                    <T x={575} y={cd.y + 118} size={72} fill={C.ink}>!</T>
                  </g>
                )}
              </g>
            );
          })}
        </Scene>
      </AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill>
      <Inner />
      <Sfx name="ding" at={18} vol={0.35} />
      <Sfx name="steps" at={112} vol={0.45} />
      <Sfx name="whoosh" at={112} vol={0.4} />
      <Sfx name="whoosh" at={190} vol={0.3} />
      <Sfx name="hit" at={222} vol={0.4} />
    </AbsoluteFill>
  );
};

// Кадр 16. Останній жарт
export const Shot16: React.FC<P> = ({dur}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence from={20} durationInFrames={60}>
      <Black />
      <Big mode="blink" top={500} size={118} parts={[{t: 'ПОМИЛКУ НЕ\nВИПРАВЛЕНО.\n'}, {t: 'ВИ ВЖЕ\nВ ПУСТОМИТАХ', c: C.red}]} />
      <Sfx name="error" at={0} vol={0.5} />
    </Sequence>
    <Sequence from={80}>
      <Scene>
        <TownScene />
        <rect x={-200} y={-200} width={1500} height={2400} fill="#000" opacity={0.4} />
        <Character x={540} y={2232} scale={2.4} mood="deadpan" />
      </Scene>
    </Sequence>
  </AbsoluteFill>
);

export const ShotList = [Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7, Shot8, Shot9, Shot10, Shot11, Shot12, Shot13, Shot14, Shot15, Shot16];
