# Joyee's birthday website — quick personalisation guide

Keep it simple: you only need to edit `src/content.js` for words and add media files to `public/assets/`.

## Written content — `src/content.js`

Replace the bracketed placeholders only. Keep quotation marks, commas, property names and array structure.

- `birthdayLine`: one short birthday wish.
- `intro`: one short introduction on the opening page.
- `reasons`: four short reasons you love Joyee.
- `letter`: two short love-letter paragraphs.
- `timeline`: two milestones; the first already uses your relationship start date.
- `photos`: nine captions and optional dates/places.
- `videos`: one video title and caption.
- `hiddenNotes`: two small notes.
- `promises`: two future promises.
- `finalMessage`: one closing birthday message.
- `giftMessage`: your own message revealed when Chapter Six gift is opened.

## Photos — Chapter Two: 3 × 3 grid (9 slots)

Put your JPG files in `public/assets/photos/` with these names:

`photo-01.jpg` through `photo-09.jpg`

Edit the matching captions in `photos` inside `src/content.js`. The hero photograph is a separate featured placeholder in the hero layout; its styling is already included.

## Chapter Five — birthday cake
The three candle flames are animated and start lit. Click **Blow the candles** once; the flames go out, a little smoke animation appears, and the button changes to **Candles blown out**.

## Chapter Six — your gift message
Write your own text in the `giftMessage` field in `src/content.js`. It appears when Joyee opens the gift.

## One video slot

Put your MP4 file here: `public/assets/videos/video-01.mp4`

Update its title/caption in `videos` inside `src/content.js`.

## Background music

Put your audio file at `public/assets/music/darkhast.mp3`.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints. Add `?preview=1` to show the development-only preview controls.

Do not change `unlockTimestamp` if the real unlock should remain midnight on 16 December 2026, India time. The countdown is a visual gate, not secure media protection.
