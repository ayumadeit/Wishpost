# wishpost. 💌

> Every wish deserves a little envelope.

**Wishpost** is a playful, 100% frontend digital greeting-letter experience. Write personalised New Year wishes, customise an adorable envelope, wax seal, and stationery paper style, seal your letter, and share a compressed link that unfolds with a 3D envelope animation for the recipient.

No accounts. No backend. No database. Just Wishpost.

## Features

- **Playful landing page** with custom illustrated envelope mascot, floating stickers, scalloped cream section, and warm pastel palette.
- **Letter studio (`/create`)** with live preview, stationery-lined textarea, 1000-character counter, inline validation, and preserved paragraph breaks.
- **Customisation**:
  - 4 envelope themes: *Cloud Cream*, *Berry Pop*, *Sky Dream*, *Lavender Haze*
  - 3 paper styles: *Classic*, *Vintage*, *Minimal*
  - 3 wax seals: *Heart*, *Star*, *Flower*
- **Zero-backend shareable links (`/#letter=...`)**: JSON serialisation + **LZ-String** compression embedded directly in the URL hash with strict `version: 1` schema validation.
- **Interactive 3D recipient experience**: Pop the wax seal, watch the top flap unfold and the letter slide out, read on warm textured paper with subtle confetti, optional Web Audio sound effects (off by default), PNG download, and replay.
- **Mobile-friendly & accessible**: Fluid envelopes, responsive layouts, keyboard-friendly controls, and `prefers-reduced-motion` support.
- **Graceful error states** for missing, corrupted, oversized, or unsupported links.

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router v6
- `lz-string`

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Privacy Note

Wishpost compresses letter data into the URL hash for convenient sharing. Compression is **not** encryption — anyone with the link can read the letter.

---

*Write it. Seal it. Send a little happiness.* © 2027 Wishpost.
