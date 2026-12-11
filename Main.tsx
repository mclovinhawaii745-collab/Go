import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {SHOTS} from './config';
import {Grain, Vignette} from './fx';
import {ShotList} from './shots';

export const Main: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('voiceover.mp3')} />
    {/* загальна «брудна» кольорокорекція: приглушені землисті кольори, сильний контраст */}
    <AbsoluteFill style={{filter: 'saturate(0.8) contrast(1.12) sepia(0.1)'}}>
      {SHOTS.map((s, i) => {
        const Shot = ShotList[i];
        return (
          <Sequence key={i} from={s.from} durationInFrames={s.dur}>
            <Shot dur={s.dur} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
    <Grain strength={0.28} />
    <Vignette strength={0.6} />
  </AbsoluteFill>
);
