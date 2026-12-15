# Joyee — A birthday surprise from Baban

A romantic, responsive birthday website with a countdown gate and a development-only preview mode.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For development preview controls, append `?preview=1`.

## Personalise

- Edit written placeholders in `src/content.js`, including the Chapter Six `giftMessage`.
- Add 9 photos as `public/assets/photos/photo-01.jpg` through `photo-09.jpg` (Chapter Two displays them in a 3 × 3 grid).
- Add one video as `public/assets/videos/video-01.mp4`.
- Add the background song as `public/assets/music/darkhast.mp3`.
- See `PERSONALISATION_GUIDE.md` for details.

The birthday unlock remains `2026-12-16T00:00:00+05:30`. The development preview is excluded from production builds. This is a client-side experience gate, not real file-level media security.
"# Joyee-bday-site" 
