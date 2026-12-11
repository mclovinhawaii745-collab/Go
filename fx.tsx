import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/RussoOne';
import {C, H, W} from './theme';

const {fontFamily} = loadFont('normal', {subsets: ['cyrillic', 'latin'], weights: ['400']});
export const FONT = `${fontFamily}, Impact, sans-serif`;

type R2 = [number, number];

/** Камера: зум, фокус на точці сцени, зсув, нахил, тряска. */
export const Cam: React.FC<{
  dur: number;
  z?: R2;
  c?: R2; // 0 = фокус лишається на місці, 1 = фокус їде в центр кадру
  fx?: number;
  fy?: number;
  x?: R2;
  y?: R2;
  r?: R2;
  shake?: number;
  ease?: (t: number) => number;
  children: React.ReactNode;
}> = ({dur, z = [1, 1], c = [0, 0], fx = 540, fy = 960, x = [0, 0], y = [0, 0], r = [0, 0], shake = 0, ease = Easing.inOut(Easing.quad), children}) => {
  const f = useCurrentFrame();
  const p = ease(interpolate(f, [0, Math.max(1, dur)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const L = (a: R2) => a[0] + (a[1] - a[0]) * p;
  const zz = L(z);
  const cc = L(c);
  const tx = -(fx - W / 2) * (zz - 1 + cc) + L(x) + Math.sin(f * 2.3) * shake;
  const ty = -(fy - H / 2) * (zz - 1 + cc) + L(y) + Math.cos(f * 3.1) * shake;
  return (
    <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${zz}) rotate(${L(r)}deg)`}}>
      {children}
    </AbsoluteFill>
  );
};

/** SVG-сцена 1080x1920 із «киплячим» грубим контуром (line boil). */
export const Scene: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 3) % 6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.02" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#rough)">{children}</g>
    </svg>
  );
};

export const Flash: React.FC<{at?: number; len?: number; color?: string}> = ({at = 0, len = 7, color = '#fff'}) => {
  const f = useCurrentFrame();
  const o = f < at ? 0 : interpolate(f, [at, at + len], [1, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

export const FadeBlack: React.FC<{from: number; to: number; out?: boolean}> = ({from, to, out = true}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [from, to], out ? [0, 1] : [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: '#000', opacity: o, pointerEvents: 'none'}} />;
};

export const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export type Part = {t: string; c?: string};

/** Важкий український текст-оверлей з акцентом червоним/жовтим. */
export const Big: React.FC<{
  parts: Part[];
  top?: number;
  size?: number;
  at?: number;
  mode?: 'slam' | 'rise' | 'blink' | 'still';
  rot?: number;
  color?: string;
  lineHeight?: number;
}> = ({parts, top = 300, size = 120, at = 0, mode = 'slam', rot = 0, color = '#f1e9d8', lineHeight = 1.02}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lf = f - at;
  if (lf < 0) return null;
  let scale = 1;
  let opacity = 1;
  if (mode === 'slam') {
    const s = spring({frame: lf, fps, config: {damping: 11, stiffness: 220, mass: 0.6}});
    scale = interpolate(s, [0, 1], [2.6, 1]);
    opacity = interpolate(lf, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  } else if (mode === 'rise') {
    const s = spring({frame: lf, fps, config: {damping: 16, stiffness: 120}});
    scale = interpolate(s, [0, 1], [0.8, 1]);
    opacity = interpolate(lf, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  } else if (mode === 'blink') {
    opacity = Math.floor(lf / 5) % 2 === 0 ? 1 : 0.1;
  }
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        top,
        textAlign: 'center',
        fontFamily: FONT,
        fontSize: size,
        lineHeight,
        color,
        transform: `scale(${scale}) rotate(${rot}deg)`,
        opacity,
        paintOrder: 'stroke fill',
        WebkitTextStroke: `${Math.round(size * 0.14)}px ${C.ink}`,
        textShadow: `0 ${Math.round(size * 0.07)}px 0 ${C.ink}`,
        letterSpacing: 1,
        whiteSpace: 'pre-line',
      }}
    >
      {parts.map((p, i) => (
        <span key={i} style={{color: p.c ?? color}}>
          {p.t}
        </span>
      ))}
    </div>
  );
};

/** Зернистість плівки. */
export const Grain: React.FC<{strength?: number}> = ({strength = 0.3}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: strength, pointerEvents: 'none'}}>
      <svg width={W} height={H}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 8} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.65}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

export const Tint: React.FC<{color: string; opacity?: number; blend?: string}> = ({color, opacity = 0.25, blend = 'multiply'}) => (
  <AbsoluteFill style={{background: color, opacity, mixBlendMode: blend as any, pointerEvents: 'none'}} />
);

export type SfxName = 'hit' | 'error' | 'ding' | 'whoosh' | 'tick' | 'steps' | 'level';

export const Sfx: React.FC<{name: SfxName; at?: number; vol?: number}> = ({name, at = 0, vol = 0.5}) => (
  <Sequence from={at} durationInFrames={60}>
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

export const lerp = (f: number, a: number, b: number, from: number, to: number, ease?: (t: number) => number) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
