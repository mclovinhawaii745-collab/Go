export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const AUDIO_SECONDS = 77.79; // довжина озвучки

/**
 * ТАЙМІНГ. Старти кадрів (у секундах від початку озвучки).
 * 16 значень = 16 кадрів зі сценарію. Підігнано під паузи між реченнями.
 * Якщо якась сцена йде не в такт — міняй лише цей масив.
 */
export const SHOT_STARTS = [
  0, 4.0, 9.3, 13.05, 21.76, 28.3, 31.86, 37.5,
  43.2, 46.25, 48.65, 52.75, 56.66, 59.06, 63.3, 73.5,
];

export const TOTAL = Math.ceil(AUDIO_SECONDS * FPS);

export const SHOTS = SHOT_STARTS.map((s, i) => {
  const from = Math.round(s * FPS);
  const end = i < SHOT_STARTS.length - 1 ? Math.round(SHOT_STARTS[i + 1] * FPS) : TOTAL;
  return {from, dur: end - from};
});
