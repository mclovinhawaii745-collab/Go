# Пустомити — Частина 3 (Remotion, 9:16, 1080×1920, 30 fps)

    npm install
    npm run dev       # Remotion Studio
    npm run render    # out/pustomyty.mp4

- Озвучка: `public/voiceover.mp3` (77.8 с). Звукові ефекти (синтезовані): `public/sfx/`.
- Таймінг 16 кадрів — масив `SHOT_STARTS` у `src/config.ts` (секунди від початку озвучки).
- Персонаж — `src/Character.tsx`, локації — `src/art.tsx`, кадри — `src/shots.tsx`.
- Якщо версії пакетів Remotion розійшлися: `npx remotion upgrade`.
